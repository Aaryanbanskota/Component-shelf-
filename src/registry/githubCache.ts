import { CATEGORIES } from '../catalog'
import { CategoryId, ComponentEntry } from '../catalog/types'

export interface GitHubRegistryConfig {
  /** Repository slug in `owner/repo` format (e.g. `Aaryanbanskota/Component-shelf-`). */
  repo: string
  branch: string
  /** Number of components cached per incremental batch (default 30 = 1 chunk). */
  batchSize: number
  /** When true and `repo` is configured, fetches remote chunks from GitHub/jsDelivr CDNs instead of bundled fallback. */
  remoteEnabled: boolean
}

export interface RegistryIndexChunkMeta {
  key: string
  category: CategoryId
  indexInCategory: number
  file: string
  count: number
  hash: string
  sources: string[]
  ids: string[]
}

export interface RegistryCategoryMeta {
  id: CategoryId
  label: string
  total: number
  chunkCount: number
  chunks: RegistryIndexChunkMeta[]
}

export interface RegistryIndex {
  schema: string
  version: number
  totalComponents: number
  chunkSize: number
  chunkCount: number
  etag: string
  categories: Record<string, RegistryCategoryMeta>
  chunks: RegistryIndexChunkMeta[]
}

export interface PersistedRegistryState {
  config: GitHubRegistryConfig
  etag?: string
  cachedChunkKeys: string[]
  chunks: Record<string, ComponentEntry[]>
}

export interface CategoryCacheProgress {
  category: CategoryId
  label: string
  cached: number
  total: number
  cachedChunks: number
  totalChunks: number
}

export interface RegistrySyncStatus {
  cachedCount: number
  totalCount: number
  cachedChunks: number
  totalChunks: number
  sourceLabel: 'GitHub CDN' | 'Local Shards' | 'Cached Offline'
  busy: boolean
  cooldownSeconds: number
  lastMessage: string
}

export const DEFAULT_REGISTRY_CONFIG: GitHubRegistryConfig = {
  repo: 'Aaryanbanskota/Component-shelf-',
  branch: 'main',
  batchSize: 30,
  remoteEnabled: true,
}

const MIN_REQUEST_GAP_MS = 1200

/**
 * Coordinates lazy, category-wise chunked fetching from GitHub (via jsDelivr CDN
 * and raw.githubusercontent.com mirrors) with persistent caching in Figma clientStorage.
 * Users can fetch any specific category incrementally (+30 per batch or full category)
 * instead of downloading random mixed batches or the entire catalog upfront.
 */
export class GitHubLazyRegistry {
  private config: GitHubRegistryConfig = { ...DEFAULT_REGISTRY_CONFIG }
  private remoteIndex: RegistryIndex | null = null
  private cachedChunks = new Map<string, ComponentEntry[]>()
  private mergedEntries: ComponentEntry[] = []
  private mergedMap = new Map<string, ComponentEntry>()
  private totalKnown = 0
  private lastRequestAt = 0
  private cooldownUntil = 0
  private inFlight = false
  private lastSource: RegistrySyncStatus['sourceLabel'] = 'Cached Offline'
  private lastMsg = 'Ready (category-wise cache)'

  constructor(private readonly localCatalog: ComponentEntry[]) {
    this.totalKnown = localCatalog.length
  }

  public getStatus(): RegistrySyncStatus {
    const chunkSize = this.config.batchSize || 30
    const localChunksCount = this.buildLocalCategoryChunks().length
    const totalChunks = this.remoteIndex?.chunkCount || localChunksCount || Math.ceil(this.totalKnown / chunkSize)
    return {
      cachedCount: this.mergedEntries.length,
      totalCount: Math.max(this.totalKnown, this.mergedEntries.length),
      cachedChunks: this.cachedChunks.size,
      totalChunks,
      sourceLabel: this.lastSource,
      busy: this.inFlight,
      cooldownSeconds: Math.max(0, Math.ceil((this.cooldownUntil - Date.now()) / 1000)),
      lastMessage: this.lastMsg,
    }
  }

  public getConfig(): GitHubRegistryConfig {
    return { ...this.config }
  }

  public getEntries(): ComponentEntry[] {
    return this.mergedEntries
  }

  public getCategoryProgress(): CategoryCacheProgress[] {
    const cats = CATEGORIES.length > 0
      ? CATEGORIES
      : Array.from(new Set(this.localCatalog.map((e) => e.category))).map((id) => ({ id, label: id }))

    return cats.map((c) => {
      const remoteCat = this.remoteIndex?.categories?.[c.id]
      const localItems = this.localCatalog.filter((e) => e.category === c.id)
      const step = this.config.batchSize || 30
      const total = remoteCat?.total ?? localItems.length
      const totalChunks = remoteCat?.chunkCount ?? Math.ceil(localItems.length / step)
      let cached = 0
      let cachedChunks = 0
      for (const [key, items] of this.cachedChunks.entries()) {
        if (key.startsWith(`${c.id}:`)) {
          cachedChunks++
          cached += items.length
        }
      }
      return {
        category: c.id,
        label: c.label,
        cached: Math.min(cached, total || cached),
        total,
        cachedChunks,
        totalChunks,
      }
    })
  }

  public hasRemainingBatches(category: CategoryId | 'all' = 'all'): boolean {
    if (category !== 'all') {
      const p = this.getCategoryProgress().find((x) => x.category === category)
      return p ? p.cachedChunks < p.totalChunks : false
    }
    if (this.remoteIndex) {
      return this.cachedChunks.size < this.remoteIndex.chunkCount
    }
    return this.mergedEntries.length < this.totalKnown
  }

  public hydrateFromPersisted(saved?: Partial<PersistedRegistryState> | null): void {
    if (saved?.config) {
      this.config = {
        repo: sanitizeRepoSlug(saved.config.repo),
        branch: (saved.config.branch || 'main').trim() || 'main',
        batchSize: clampBatchSize(saved.config.batchSize),
        remoteEnabled: saved.config.remoteEnabled !== false,
      }
    }
    this.cachedChunks.clear()
    if (saved?.chunks && typeof saved.chunks === 'object') {
      for (const [k, items] of Object.entries(saved.chunks)) {
        // Accept category-keyed chunks like "actions:0" or legacy numeric keys cleanly
        if ((k.includes(':') || /^\d+$/.test(k)) && Array.isArray(items) && items.length > 0) {
          this.cachedChunks.set(k, items)
        }
      }
    }
    if (this.cachedChunks.size > 0) {
      this.lastSource = 'Cached Offline'
      this.rebuildMerged()
      this.lastMsg = `Loaded ${this.mergedEntries.length} cached components (0 GitHub requests)`
    }
  }

  public updateConfig(next: Partial<GitHubRegistryConfig>): GitHubRegistryConfig {
    const repoChanged = next.repo !== undefined && sanitizeRepoSlug(next.repo) !== this.config.repo
    const branchChanged = next.branch !== undefined && (next.branch.trim() || 'main') !== this.config.branch
    this.config = {
      repo: next.repo !== undefined ? sanitizeRepoSlug(next.repo) : this.config.repo,
      branch: next.branch !== undefined ? next.branch.trim() || 'main' : this.config.branch,
      batchSize: next.batchSize !== undefined ? clampBatchSize(next.batchSize) : this.config.batchSize,
      remoteEnabled: next.remoteEnabled !== undefined ? Boolean(next.remoteEnabled) : this.config.remoteEnabled,
    }
    if (repoChanged || branchChanged) {
      this.remoteIndex = null
    }
    return this.getConfig()
  }

  public clearCache(): void {
    this.cachedChunks.clear()
    this.remoteIndex = null
    this.rebuildMerged()
    this.lastSource = 'Cached Offline'
    this.lastMsg = 'Cache cleared'
  }

  /**
   * Ensures an initial starter batch (actions:0) is loaded without fetching unrelated categories.
   */
  public async ensureInitialBatch(
    persistChunk: (chunkKey: string, items: ComponentEntry[]) => void
  ): Promise<number> {
    if (this.cachedChunks.size > 0) {
      return 0
    }
    const firstCat = this.localCatalog[0]?.category || 'actions'
    return this.fetchNextBatch(persistChunk, firstCat)
  }

  /**
   * Ensures at least the first batch of a user-selected category is cached immediately
   * when the user filters or selects that category.
   */
  public async ensureCategoryStarted(
    category: CategoryId,
    persistChunk: (chunkKey: string, items: ComponentEntry[]) => void
  ): Promise<number> {
    const p = this.getCategoryProgress().find((x) => x.category === category)
    if (p && p.cachedChunks > 0) return 0
    return this.fetchNextBatch(persistChunk, category)
  }

  /**
   * Smartly picks and fetches the next uncached chunk likely to contain matches
   * for `query` (using catalog/index metadata so a single click surfaces relevant hits),
   * falling back to `fetchNextBatch` when `query` is empty or no direct hit is uncached.
   */
  public async fetchNextForQuery(
    query: string,
    persistChunk: (chunkKey: string, items: ComponentEntry[]) => void,
    category: CategoryId | 'all' = 'all'
  ): Promise<number> {
    const q = query.trim().toLowerCase()
    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean)
      const localChunks = this.buildLocalCategoryChunks(category)
      const matchingLocal = localChunks.find(
        (c) =>
          !this.cachedChunks.has(c.key) &&
          c.items.some((e) => {
            const hay = `${e.name} ${e.id} ${e.category} ${e.description} ${(e.tags || []).join(' ')}`.toLowerCase()
            return tokens.every((t) => hay.includes(t))
          })
      )
      if (matchingLocal) {
        return this.fetchNextBatch(persistChunk, matchingLocal.category)
      }
    }
    return this.fetchNextBatch(persistChunk, category)
  }

  /**
   * Fetches and caches at most ONE category batch (default 30 components) per call.
   * When `category` is specified, strictly fetches from that category's chunks only.
   */
  public async fetchNextBatch(
    persistChunk: (chunkKey: string, items: ComponentEntry[]) => void,
    category: CategoryId | 'all' = 'all'
  ): Promise<number> {
    if (this.inFlight) return 0
    const now = Date.now()
    if (now < this.cooldownUntil) {
      this.lastMsg = `Rate-limit protection active (${Math.ceil((this.cooldownUntil - now) / 1000)}s)`
      return 0
    }

    this.inFlight = true
    try {
      const canUseRemote = Boolean(this.config.remoteEnabled && this.config.repo.includes('/'))
      if (canUseRemote) {
        try {
          if (!this.remoteIndex) {
            await this.respectGap()
            this.remoteIndex = await this.fetchJsonWithCdnMirror<RegistryIndex>('registry/index.json')
            if (this.remoteIndex?.totalComponents) {
              this.totalKnown = this.remoteIndex.totalComponents
            }
          }
          if (this.remoteIndex) {
            const candidateChunks =
              category === 'all'
                ? this.remoteIndex.chunks
                : this.remoteIndex.categories?.[category]?.chunks ||
                  this.remoteIndex.chunks.filter((c) => c.category === category)

            const nextChunk = candidateChunks.find((c) => !this.cachedChunks.has(c.key))
            if (!nextChunk) {
              this.lastSource = 'Cached Offline'
              this.lastMsg =
                category === 'all'
                  ? `All ${this.mergedEntries.length} components already cached locally`
                  : `All "${category}" components already cached locally`
              return 0
            }
            await this.respectGap()
            const data = await this.fetchJsonWithCdnMirror<{ items?: ComponentEntry[] }>(
              `registry/${nextChunk.file}`
            )
            if (Array.isArray(data?.items) && data.items.length > 0) {
              this.cachedChunks.set(nextChunk.key, data.items)
              persistChunk(nextChunk.key, data.items)
              this.rebuildMerged()
              this.lastSource = 'GitHub CDN'
              this.lastMsg = `Cached ${nextChunk.category} #${nextChunk.indexInCategory + 1} (+${data.items.length}) from GitHub (${this.mergedEntries.length}/${this.totalKnown})`
              return data.items.length
            }
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'GitHub fetch unavailable'
          if (/403|429|rate/i.test(msg)) {
            this.cooldownUntil = Date.now() + 30_000
          }
          this.lastMsg = `${msg} — using local ${category === 'all' ? '' : category + ' '}shard`
        }
      }

      // Safe local category-sharded fallback (strictly honors category choice!)
      const localChunks = this.buildLocalCategoryChunks(category)
      const nextLocal = localChunks.find((c) => !this.cachedChunks.has(c.key))
      if (!nextLocal) {
        this.lastMsg =
          category === 'all'
            ? `All ${this.mergedEntries.length} components cached`
            : `All "${category}" components cached`
        return 0
      }

      this.cachedChunks.set(nextLocal.key, nextLocal.items)
      persistChunk(nextLocal.key, nextLocal.items)
      this.rebuildMerged()
      this.lastSource = 'Local Shards'
      this.lastMsg = `Cached ${nextLocal.category} #${nextLocal.indexInCategory + 1} (+${nextLocal.items.length}) · ${this.mergedEntries.length}/${this.totalKnown} stored`
      return nextLocal.items.length
    } finally {
      this.inFlight = false
    }
  }

  /**
   * Incrementally caches all remaining chunks for ONE user-chosen category,
   * pacing requests safely to prevent GitHub blocks.
   */
  public async fetchAllInCategory(
    category: CategoryId,
    persistChunk: (chunkKey: string, items: ComponentEntry[]) => void,
    onBatchDone?: () => void
  ): Promise<number> {
    let added = 0
    while (this.hasRemainingBatches(category)) {
      const n = await this.fetchNextBatch(persistChunk, category)
      if (n <= 0) break
      added += n
      onBatchDone?.()
    }
    return added
  }

  public resolveEntry(id: string): ComponentEntry | undefined {
    const cached = this.mergedMap.get(id)
    if (cached) return cached
    return this.localCatalog.find((e) => e.id === id)
  }

  private buildLocalCategoryChunks(
    filterCategory: CategoryId | 'all' = 'all'
  ): Array<{ key: string; category: CategoryId; indexInCategory: number; items: ComponentEntry[] }> {
    const step = this.config.batchSize || 30
    const targetCats =
      filterCategory === 'all'
        ? Array.from(new Set(this.localCatalog.map((e) => e.category)))
        : [filterCategory]

    const result: Array<{ key: string; category: CategoryId; indexInCategory: number; items: ComponentEntry[] }> = []
    for (const cat of targetCats) {
      const items = this.localCatalog.filter((e) => e.category === cat)
      for (let i = 0; i < items.length; i += step) {
        const idx = Math.floor(i / step)
        result.push({
          key: `${cat}:${idx}`,
          category: cat,
          indexInCategory: idx,
          items: items.slice(i, i + step),
        })
      }
    }
    return result
  }

  private rebuildMerged(): void {
    const seen = new Set<string>()
    const nextList: ComponentEntry[] = []
    const sortedKeys = [...this.cachedChunks.keys()].sort((a, b) => a.localeCompare(b))
    for (const k of sortedKeys) {
      const items = this.cachedChunks.get(k) || []
      for (const entry of items) {
        if (!entry || seen.has(entry.id)) continue
        seen.add(entry.id)
        nextList.push(entry)
      }
    }
    this.mergedEntries = nextList
    this.mergedMap = new Map(nextList.map((e) => [e.id, e]))
  }

  private async respectGap(): Promise<void> {
    const wait = this.lastRequestAt + MIN_REQUEST_GAP_MS - Date.now()
    if (wait > 0) {
      await new Promise((r) => setTimeout(r, wait))
    }
    this.lastRequestAt = Date.now()
  }

  private async fetchJsonWithCdnMirror<T>(relPath: string): Promise<T> {
    const { repo, branch } = this.config
    const urls = [
      `https://cdn.jsdelivr.net/gh/${repo}@${encodeURIComponent(branch)}/${relPath}`,
      `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${relPath}`,
    ]
    let lastErr: Error = new Error('Fetch failed')
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'default' })
        if (res.status === 403 || res.status === 429) {
          throw new Error(`HTTP ${res.status} rate limit`)
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return (await res.json()) as T
      } catch (err) {
        lastErr = err instanceof Error ? err : new Error(String(err))
      }
    }
    throw lastErr
  }
}

export function sanitizeRepoSlug(raw?: string | null): string {
  if (!raw) return ''
  let s = raw.trim()
  s = s.replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '')
  const parts = s.split('/').filter(Boolean)
  return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : ''
}

function clampBatchSize(n?: number): number {
  if (typeof n !== 'number' || !Number.isFinite(n)) return 30
  return Math.max(10, Math.min(100, Math.round(n)))
}
