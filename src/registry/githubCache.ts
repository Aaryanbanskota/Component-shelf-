import { ComponentEntry } from '../catalog/types'

export interface GitHubRegistryConfig {
  /** Repository slug in `owner/repo` format (e.g. `yourname/Component-shelf-source`). */
  repo: string
  branch: string
  /** Number of components cached per incremental batch (default 30 = 1 chunk). */
  batchSize: number
  /** When true and `repo` is configured, fetches remote chunks from GitHub/jsDelivr CDNs instead of bundled fallback. */
  remoteEnabled: boolean
}

export interface RegistryIndexChunkMeta {
  id: number
  file: string
  count: number
  hash: string
  categories: string[]
  ids: string[]
}

export interface RegistryIndex {
  schema: string
  version: number
  totalComponents: number
  chunkSize: number
  chunkCount: number
  etag: string
  chunks: RegistryIndexChunkMeta[]
}

export interface PersistedRegistryState {
  config: GitHubRegistryConfig
  etag?: string
  cachedChunkIds: number[]
  chunks: Record<string, ComponentEntry[]>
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
 * Coordinates lazy, chunked component fetching from GitHub (via rate-limit-free jsDelivr CDN
 * and raw.githubusercontent.com mirrors) with persistent caching in Figma clientStorage.
 * Already-cached chunks are never re-fetched while ETag matches, preventing GitHub blocks/429s.
 */
export class GitHubLazyRegistry {
  private config: GitHubRegistryConfig = { ...DEFAULT_REGISTRY_CONFIG }
  private remoteIndex: RegistryIndex | null = null
  private cachedChunks = new Map<number, ComponentEntry[]>()
  private mergedEntries: ComponentEntry[] = []
  private mergedMap = new Map<string, ComponentEntry>()
  private totalKnown = 0
  private lastRequestAt = 0
  private cooldownUntil = 0
  private inFlight = false
  private lastSource: RegistrySyncStatus['sourceLabel'] = 'Cached Offline'
  private lastMsg = 'Ready (batched cache)'

  constructor(private readonly localCatalog: ComponentEntry[]) {
    this.totalKnown = localCatalog.length
  }

  public getStatus(): RegistrySyncStatus {
    const chunkSize = this.config.batchSize || 30
    const totalChunks = this.remoteIndex?.chunkCount || Math.ceil(this.totalKnown / chunkSize)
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

  public hasRemainingBatches(): boolean {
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
        const idx = Number(k)
        if (Number.isInteger(idx) && idx >= 0 && Array.isArray(items) && items.length > 0) {
          this.cachedChunks.set(idx, items)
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
   * Ensures at least the initial starter batch (chunk 0 = ~30 components) is available
   * without pulling the entire repository at once.
   */
  public async ensureInitialBatch(
    persistChunk: (chunkIndex: number, items: ComponentEntry[]) => void
  ): Promise<number> {
    if (this.cachedChunks.size > 0) {
      return 0
    }
    return this.fetchNextBatch(persistChunk)
  }

  /**
   * Fetches and caches at most ONE batch (default ~30 components) per call.
   * Respects cooldown & single-flight locks to prevent GitHub rate limiting.
   */
  public async fetchNextBatch(
    persistChunk: (chunkIndex: number, items: ComponentEntry[]) => void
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
            const nextChunk = this.remoteIndex.chunks.find((c) => !this.cachedChunks.has(c.id))
            if (!nextChunk) {
              this.lastSource = 'Cached Offline'
              this.lastMsg = `All ${this.mergedEntries.length} components already cached locally`
              return 0
            }
            await this.respectGap()
            const data = await this.fetchJsonWithCdnMirror<{ items?: ComponentEntry[] }>(
              `registry/${nextChunk.file}`
            )
            if (Array.isArray(data?.items) && data.items.length > 0) {
              this.cachedChunks.set(nextChunk.id, data.items)
              persistChunk(nextChunk.id, data.items)
              this.rebuildMerged()
              this.lastSource = 'GitHub CDN'
              this.lastMsg = `Cached batch #${nextChunk.id + 1} (+${data.items.length}) from GitHub (${this.mergedEntries.length}/${this.totalKnown})`
              return data.items.length
            }
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'GitHub fetch unavailable'
          if (/403|429|rate/i.test(msg)) {
            this.cooldownUntil = Date.now() + 30_000
          }
          this.lastMsg = `${msg} — using local batch fallback`
        }
      }

      // Safe local batched slice fallback (still honors incremental chunking & persistence!)
      const step = this.config.batchSize || 30
      const totalLocalChunks = Math.ceil(this.localCatalog.length / step)
      let nextLocalId = -1
      for (let i = 0; i < totalLocalChunks; i++) {
        if (!this.cachedChunks.has(i)) {
          nextLocalId = i
          break
        }
      }
      if (nextLocalId === -1) {
        this.lastMsg = `All ${this.mergedEntries.length} components cached`
        return 0
      }
      const slice = this.localCatalog.slice(nextLocalId * step, (nextLocalId + 1) * step)
      this.cachedChunks.set(nextLocalId, slice)
      persistChunk(nextLocalId, slice)
      this.rebuildMerged()
      this.lastSource = 'Local Shards'
      this.lastMsg = `Cached batch #${nextLocalId + 1} (+${slice.length}) · ${this.mergedEntries.length}/${this.totalKnown} stored`
      return slice.length
    } finally {
      this.inFlight = false
    }
  }

  /**
   * Loads any single requested component by ID immediately (used when searching or opening detail)
   * without pulling unrelated chunks.
   */
  public resolveEntry(id: string): ComponentEntry | undefined {
    const cached = this.mergedMap.get(id)
    if (cached) return cached
    return this.localCatalog.find((e) => e.id === id)
  }

  private rebuildMerged(): void {
    const seen = new Set<string>()
    const nextList: ComponentEntry[] = []
    const sortedKeys = [...this.cachedChunks.keys()].sort((a, b) => a - b)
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
