import { getEntryById } from '../../catalog'
import { InsertParams } from '../../catalog/types'
import {
  ThemeTokens,
  badgeNode,
  box,
  buttonNode,
  checkRow,
  fieldNode,
  headingNode,
  line,
  paint,
  tableNode,
  text,
} from '../figma-helpers'

function cardShell(root: ComponentNode, t: ThemeTokens, name: string, pad = 18, gap = 12): FrameNode {
  return box(root, name, {
    mode: 'VERTICAL',
    fillWidth: true,
    padding: pad,
    gap,
    fill: t.bg,
    stroke: t.border,
    radius: t.radiusCard ?? 12,
  })
}

function statCell(parent: FrameNode, t: ThemeTokens, k: string, v: string, sub?: string): FrameNode {
  const c = box(parent, `Stat / ${k}`, {
    mode: 'VERTICAL',
    fillWidth: true,
    padding: 12,
    gap: 3,
    fill: t.surface,
    stroke: t.border,
    radius: t.radiusSm ?? 8,
  })
  text(c, { value: k, size: 11, color: t.muted, weight: 'Medium', fillWidth: true })
  text(c, { value: v, size: 18, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  if (sub) text(c, { value: sub, size: 11, color: t.success, weight: 'Medium', fillWidth: true })
  return c
}

function nodePill(parent: FrameNode, t: ThemeTokens, labelTxt: string, fillCol?: string, textCol?: string): FrameNode {
  const p = box(parent, labelTxt, {
    mode: 'HORIZONTAL',
    hugWidth: true,
    padding: [8, 12],
    gap: 6,
    fill: fillCol || t.surface,
    stroke: t.border,
    radius: 8,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  text(p, { value: labelTxt, size: 12, color: textCol || t.fg, weight: 'Semi Bold' })
  return p
}

export function buildCreativeDevtoolsAssets(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const id = p.item
  const entry = getEntryById(id)
  if (!entry) return false
  const label = p.label
  const v = p.variant

  // 1. ADVANCED WEBSITE COMPONENTS (20)
  if (id === 'announcement-strip') {
    const strip = box(root, 'Announcement Strip', {
      mode: 'HORIZONTAL',
      fillWidth: true,
      padding: [10, 18],
      gap: 12,
      fill: t.fg,
      radius: t.radiusSm ?? 8,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
    })
    const left = box(strip, 'Copy', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
    badgeNode(left, { ...t, fg: t.blue, inverse: '#ffffff' }, v || 'New')
    text(left, { value: label || 'Component shelf v3.0 — 790+ editable Auto Layout assets now live', size: 13, color: t.inverse, weight: 'Medium', fillWidth: true })
    text(strip, { value: 'Explore →', size: 12, color: t.inverse, weight: 'Semi Bold' })
    return true
  }

  if (
    id === 'split-hero' ||
    id === 'video-hero' ||
    id === 'alternating-features' ||
    id === 'sticky-feature-section' ||
    id === 'screenshot-showcase' ||
    id === 'app-showcase' ||
    id === 'browser-gallery' ||
    id === 'device-showcase' ||
    id === 'before-after-section' ||
    id === 'faq-accordion-section'
  ) {
    const darkHero = id === 'video-hero'
    const bgCol = darkHero ? '#09090b' : t.bg
    const fgCol = darkHero ? '#fafafa' : t.fg
    const mutCol = darkHero ? '#a1a1aa' : t.muted
    const sec = box(root, entry.name, {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: 24,
      gap: 18,
      fill: bgCol,
      stroke: t.border,
      radius: t.radiusCard ?? 12,
    })
    const top = box(sec, 'Hero Header', { mode: 'VERTICAL', fillWidth: true, gap: 8 })
    badgeNode(top, t, v || entry.name, darkHero ? 'Secondary' : 'Outline')
    text(top, { value: label || entry.name, size: 22, color: fgCol, weight: 'Semi Bold', fillWidth: true })
    text(top, { value: entry.description, size: 13, color: mutCol, fillWidth: true })

    if (id === 'faq-accordion-section') {
      ;[
        ['Are these real editable Figma components?', 'Yes — every component uses nested Auto Layout frames, strokes, and editable text nodes.'],
        ['Do they support Light and Dark themes?', 'All 790+ components adapt to Light, Dark, and 21 visual aesthetic presets.'],
      ].forEach(([q, a], idx) => {
        const qa = box(sec, q, { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 4, fill: t.surface, stroke: t.border, radius: 8 })
        text(qa, { value: `${idx === 0 && p.state !== 'Collapsed' ? '▾' : '▸'}  ${q}`, size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        if (idx === 0 && p.state !== 'Collapsed') text(qa, { value: a, size: 12, color: t.muted, fillWidth: true })
      })
      return true
    }

    const row = box(sec, 'Showcase Stage', { mode: 'HORIZONTAL', fillWidth: true, gap: 12 })
    const left = box(row, 'Panel Left', {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: 16,
      gap: 8,
      fill: darkHero ? '#18181b' : t.surface,
      stroke: darkHero ? '#27272a' : t.border,
      radius: 10,
    })
    text(left, { value: id === 'before-after-section' ? '✕ Before: Manual Frames' : 'Workspace View', size: 14, color: fgCol, weight: 'Semi Bold', fillWidth: true })
    text(left, { value: 'Auto Layout Fill & Hug sizing across responsive breakpoints.', size: 12, color: mutCol, fillWidth: true })

    const right = box(row, 'Panel Right', {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: 16,
      gap: 8,
      fill: darkHero ? '#18181b' : t.blueBg,
      stroke: darkHero ? '#27272a' : t.blue,
      radius: 10,
    })
    text(right, { value: id === 'before-after-section' ? '✓ After: 1-Click Shelf' : 'Live Preview Stage', size: 14, color: fgCol, weight: 'Semi Bold', fillWidth: true })
    text(right, { value: 'Synced with tokens, variants, and custom widths.', size: 12, color: darkHero ? '#a1a1aa' : t.blue, fillWidth: true })

    const ctas = box(sec, 'Actions', { mode: 'HORIZONTAL', hugWidth: true, gap: 8 })
    buttonNode(ctas, t, 'Get Started', { style: 'primary', hugWidth: true })
    buttonNode(ctas, t, 'Watch Demo', { style: 'outline', hugWidth: true })
    return true
  }

  if (
    id === 'logo-marquee' ||
    id === 'brand-ticker' ||
    id === 'feature-slider' ||
    id === 'feature-bento' ||
    id === 'client-logo-section' ||
    id === 'counter-section' ||
    id === 'company-timeline' ||
    id === 'team-carousel' ||
    id === 'partner-showcase'
  ) {
    const card = cardShell(root, t, entry.name, 20, 14)
    headingNode(card, t, label || entry.name, entry.description.split('.')[0], 17)
    if (id === 'logo-marquee' || id === 'brand-ticker' || id === 'client-logo-section' || id === 'partner-showcase') {
      const strip = box(card, 'Logo Grid', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, wrap: true })
      ;['Acme Cloud', 'Northstar', 'Vortex AI', 'LinearLabs', 'RayStudio'].forEach((brand) => {
        nodePill(strip, t, `❖  ${brand}`, t.surface, t.fg)
      })
      return true
    }
    const cols = box(card, 'Columns', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
    if (id === 'team-carousel') {
      ;['Maya Chen · Design Lead', 'Liam Park · Staff Eng', 'Nora Diaz · PM'].forEach((member) => statCell(cols, t, 'Team', member.split(' · ')[0], member.split(' · ')[1]))
    } else if (id === 'company-timeline') {
      ;['2023', '2024', '2025', '2026'].forEach((yr, idx) => statCell(cols, t, yr, ['Founded', 'Seed', 'v2.0', 'Global'][idx], 'Milestone ✓'))
    } else {
      statCell(cols, t, 'Metric 01', '99.98%', 'Production SLA')
      statCell(cols, t, 'Metric 02', '790+', 'Editable Assets')
      statCell(cols, t, 'Metric 03', '4.9 ★', 'Designer Rating')
    }
    return true
  }

  // 2. SOCIAL MEDIA COMPONENTS (20)
  if (
    id === 'social-post' ||
    id === 'social-image-grid' ||
    id === 'reel-card' ||
    id === 'story-list' ||
    id === 'story-viewer' ||
    id === 'story-progress' ||
    id === 'story-editor-toolbar' ||
    id === 'social-profile-stats' ||
    id === 'follow-button' ||
    id === 'suggested-users' ||
    id === 'hashtag-card' ||
    id === 'trending-topics' ||
    id === 'social-comment-input' ||
    id === 'post-engagement' ||
    id === 'repost-card' ||
    id === 'saved-collections' ||
    id === 'creator-subscription' ||
    id === 'live-stream-badge' ||
    id === 'livestream-viewers' ||
    id === 'social-analytics-card'
  ) {
    if (id === 'follow-button' || id === 'live-stream-badge') {
      const labelBtn = id === 'live-stream-badge' ? label || '● LIVE · 2.4k watching' : label || (v || 'Follow +')
      buttonNode(root, t, labelBtn, { style: id === 'live-stream-badge' ? 'destructive' : v === 'Following' ? 'outline' : 'primary', hugWidth: true })
      return true
    }
    if (id === 'story-progress') {
      const bar = box(root, 'Story Segments', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, padding: 8, fill: '#18181b', radius: 99 })
      ;[100, 100, 48, 0].forEach((pct) => {
        const seg = box(bar, 'Segment', { mode: 'HORIZONTAL', fillWidth: true, h: 4, fill: pct > 0 ? '#ffffff' : '#52525b', fillOpacity: pct === 0 ? 0.5 : 1, radius: 99 })
      })
      return true
    }
    if (id === 'story-list') {
      const row = cardShell(root, t, 'Stories', 14, 10)
      const strip = box(row, 'Circles', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, wrap: true })
      ;['You +', 'Maya', 'Alex', 'Studio', 'Figma'].forEach((who, idx) => {
        const col = box(strip, who, { mode: 'VERTICAL', hugWidth: true, gap: 4, counterAlign: 'CENTER' })
        const ring = box(col, 'Avatar Ring', { mode: 'HORIZONTAL', w: 46, h: 46, fill: t.surface, stroke: idx < 3 ? t.blue : t.border, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
        ring.strokeWeight = 2
        text(ring, { value: who[0], size: 15, color: t.fg, weight: 'Semi Bold' })
        text(col, { value: who, size: 11, color: t.muted })
      })
      return true
    }
    const card = cardShell(root, t, entry.name, 16, 12)
    const hdr = box(card, 'Social Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || `@designstudio · ${entry.name}`, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, v || 'Verified', 'Secondary')

    if (id === 'social-image-grid' || id === 'saved-collections') {
      const grid = box(card, 'Media Tiles', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
      ;[1, 2, 3].forEach((n) => {
        const tile = box(grid, `Tile ${n}`, { mode: 'VERTICAL', fillWidth: true, h: 72, fill: t.surface, stroke: t.border, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
        text(tile, { value: `Shot ${n}`, size: 11, color: t.muted, weight: 'Medium' })
      })
    } else if (id === 'social-profile-stats' || id === 'social-analytics-card') {
      const cols = box(card, 'Metrics', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      statCell(cols, t, 'Posts', '248')
      statCell(cols, t, 'Followers', '42.8k')
      statCell(cols, t, 'Engagement', '6.4%')
    } else if (id === 'trending-topics' || id === 'suggested-users') {
      tableNode(card, t, [
        ['Topic / Account', 'Category', 'Volume'],
        ['#DesignSystems', 'Design', '24.2k posts'],
        ['@figma_plugins', 'Tools', '18.9k posts'],
      ])
    } else {
      text(card, { value: entry.description, size: 13, color: t.fg, fillWidth: true })
      const bar = box(card, 'Engagement Row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(bar, { value: '♡ 1.4k   💬 84   ↻ 312', size: 12, color: t.muted, weight: 'Medium' })
      buttonNode(bar, t, id === 'creator-subscription' ? 'Subscribe ($9/mo)' : 'Reply', { style: 'outline', size: 'sm', hugWidth: true })
    }
    return true
  }

  // 3. MUSIC & ENTERTAINMENT COMPONENTS (18)
  if (
    id === 'album-cover-card' ||
    id === 'playlist-grid' ||
    id === 'music-track-row' ||
    id === 'playlist-header' ||
    id === 'now-playing-screen' ||
    id === 'mini-music-player' ||
    id === 'lyrics-viewer' ||
    id === 'music-queue' ||
    id === 'artist-header' ||
    id === 'artist-discography' ||
    id === 'album-tracklist' ||
    id === 'podcast-episode' ||
    id === 'podcast-header' ||
    id === 'music-mood-selector' ||
    id === 'audio-quality-selector' ||
    id === 'playback-speed-selector' ||
    id === 'sleep-timer' ||
    id === 'recently-played'
  ) {
    const card = cardShell(root, t, entry.name, 16, 12)
    if (id === 'music-mood-selector' || id === 'playback-speed-selector') {
      headingNode(card, t, label || entry.name, entry.description.split('.')[0], 15)
      const row = box(card, 'Selector Pills', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
      const pills = id === 'playback-speed-selector' ? ['0.75x', '1.0x', '1.25x', '1.5x', '2.0x'] : ['Focus', 'Chill', 'Workout', 'Synthwave', 'Ambient']
      pills.forEach((lblStr, idx) => buttonNode(row, t, lblStr, { style: idx === 1 ? 'primary' : 'outline', size: 'sm', hugWidth: true }))
      return true
    }
    const hdr = box(card, 'Audio Header', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
    const art = box(hdr, 'Cover Art', { mode: 'HORIZONTAL', w: 54, h: 54, fill: t.blue, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
    text(art, { value: '♫', size: 22, color: '#ffffff', weight: 'Semi Bold' })
    const meta = box(hdr, 'Track Meta', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
    text(meta, { value: label || entry.name, size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    text(meta, { value: id.includes('podcast') ? 'Design Systems FM · Episode 48 · 38 min' : 'Midnight Synthesis · Studio Sessions · 03:42', size: 12, color: t.muted, fillWidth: true })
    buttonNode(hdr, t, '▶', { style: 'primary', hugWidth: true, size: 'sm' })

    if (id === 'album-tracklist' || id === 'music-queue' || id === 'playlist-grid') {
      tableNode(card, t, [
        ['#', 'Title', 'Time'],
        ['01', 'Auto Layout Overture', '03:24'],
        ['02', 'Midnight Grid', '04:12'],
        ['03', 'Neon Tokens', '02:58'],
      ])
    } else if (id === 'lyrics-viewer') {
      text(card, { value: 'Designing components at 2AM\nEvery frame snapping right in place', size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(card, { value: 'Responsive widths from mobile out to desktop scale…', size: 13, color: t.muted, fillWidth: true })
    } else {
      const bar = box(card, 'Progress Scrubber', { mode: 'HORIZONTAL', fillWidth: true, h: 6, fill: t.surface, radius: 99 })
      const fill = figma.createRectangle(); bar.appendChild(fill); fill.name = 'Played'; fill.resize(160, 6); fill.cornerRadius = 99; fill.fills = [paint(t.blue)]
    }
    return true
  }

  // 4. DEVELOPER TOOLS & GITHUB-STYLE COMPONENTS (25)
  if (
    id === 'repository-header' ||
    id === 'repository-stats' ||
    id === 'git-branch-selector' ||
    id === 'commit-history-item' ||
    id === 'git-commit-graph' ||
    id === 'pull-request-card' ||
    id === 'pull-request-review' ||
    id === 'code-review-comment' ||
    id === 'issue-detail-panel' ||
    id === 'issue-label-selector' ||
    id === 'contributor-grid' ||
    id === 'repository-file-tree' ||
    id === 'package-version-selector' ||
    id === 'api-request-builder' ||
    id === 'api-response-viewer' ||
    id === 'http-status-badge' ||
    id === 'environment-selector' ||
    id === 'deployment-card' ||
    id === 'build-pipeline' ||
    id === 'workflow-steps' ||
    id === 'server-resource-monitor' ||
    id === 'database-erd' ||
    id === 'sql-result-grid' ||
    id === 'extension-marketplace-card' ||
    id === 'terminal-tabs'
  ) {
    if (id === 'http-status-badge') {
      const row = box(root, 'HTTP Codes', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, wrap: true })
      badgeNode(row, t, '200 OK', 'Default')
      badgeNode(row, t, '404 Not Found', 'Outline')
      badgeNode(row, t, '500 Error', 'Destructive')
      return true
    }
    const card = cardShell(root, t, entry.name, 16, 12)
    const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || entry.name, size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, id.includes('pull-request') ? 'Open #142' : id.includes('api') ? 'POST 200 OK' : v || 'main', 'Secondary')

    if (id === 'sql-result-grid' || id === 'repository-file-tree' || id === 'database-erd') {
      tableNode(card, t, [
        [id === 'database-erd' ? 'Column' : 'Path / Query', 'Type / Status', 'Meta'],
        [id === 'database-erd' ? 'id (PK)' : 'src/components/', 'uuid · indexed', '2m ago'],
        [id === 'database-erd' ? 'workspace_id (FK)' : 'package.json', 'text · not null', 'Verified'],
      ])
    } else if (id === 'build-pipeline' || id === 'git-commit-graph') {
      const chain = box(card, 'Pipeline Stages', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, wrap: true })
      ;['Install ✓', 'Typecheck ✓', 'Build ✓', 'Deploy ✓'].forEach((st) => nodePill(chain, t, st, t.successBg, t.success))
    } else if (id === 'server-resource-monitor' || id === 'repository-stats') {
      const grid = box(card, 'Telemetry', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      statCell(grid, t, id === 'repository-stats' ? 'Stars' : 'CPU Load', id === 'repository-stats' ? '14.2k' : '28%', 'Healthy')
      statCell(grid, t, id === 'repository-stats' ? 'TypeScript' : 'Memory', id === 'repository-stats' ? '88.4%' : '4.2 GB', 'Optimal')
    } else if (id === 'api-request-builder') {
      fieldNode(card, t, 'Endpoint URL', 'https://api.component-shelf.dev/v1/tokens')
      buttonNode(card, t, 'Send Request', { style: 'primary', fillWidth: true })
    } else {
      text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true })
      const foot = box(card, 'Action Row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      badgeNode(foot, t, id === 'commit-history-item' ? 'a4f9c21' : 'Checks Passed ✓', 'Outline')
      buttonNode(foot, t, id === 'pull-request-review' ? 'Approve PR' : 'Inspect', { style: 'primary', size: 'sm', hugWidth: true })
    }
    return true
  }

  // 6. DIAGRAMS & FLOWCHARTS (20)
  if (
    id === 'flowchart' ||
    id === 'decision-tree' ||
    id === 'user-journey-map' ||
    id === 'user-flow-diagram' ||
    id === 'system-architecture' ||
    id === 'microservices-diagram' ||
    id === 'database-schema' ||
    id === 'uml-class-diagram' ||
    id === 'sequence-diagram' ||
    id === 'entity-relationship' ||
    id === 'mind-map' ||
    id === 'organization-chart' ||
    id === 'hierarchy-diagram' ||
    id === 'process-workflow' ||
    id === 'swimlane-diagram' ||
    id === 'venn-diagram' ||
    id === 'pyramid-diagram' ||
    id === 'circular-process' ||
    id === 'roadmap-diagram' ||
    id === 'funnel-diagram'
  ) {
    const card = cardShell(root, t, entry.name, 18, 14)
    headingNode(card, t, label || entry.name, entry.description.split('.')[0], 16)

    if (id === 'pyramid-diagram' || id === 'funnel-diagram') {
      const stages = id === 'pyramid-diagram' ? ['Vision (L4)', 'Architecture (L3)', 'Patterns (L2)', 'Tokens & Primitives (L1)'] : ['100% Impressions', '62% Sign Ups', '34% Activated', '14% Paid Customers']
      const stack = box(card, 'Tier Stack', { mode: 'VERTICAL', fillWidth: true, gap: 6, counterAlign: 'CENTER' })
      stages.forEach((st, idx) => {
        const w = id === 'pyramid-diagram' ? 140 + idx * 65 : 340 - idx * 60
        const bar = box(stack, st, { mode: 'HORIZONTAL', w, padding: [8, 12], fill: idx === 0 ? t.fg : idx === 1 ? t.blue : t.surface, stroke: t.border, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
        text(bar, { value: st, size: 12, color: idx === 0 ? t.inverse : idx === 1 ? '#ffffff' : t.fg, weight: 'Semi Bold' })
      })
      return true
    }

    if (id === 'venn-diagram') {
      const stage = box(card, 'Venn Sets', { mode: 'HORIZONTAL', fillWidth: true, padding: 14, gap: 8, fill: t.surfaceHover, stroke: t.border, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
      nodePill(stage, t, 'User Desirability', t.blueBg, t.blue)
      badgeNode(stage, t, '✦ Sweet Spot', 'Default')
      nodePill(stage, t, 'Tech Viability', t.successBg, t.success)
      return true
    }

    const row = box(card, 'Diagram Nodes', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'CENTER', counterAlign: 'CENTER', wrap: true })
    const stages =
      id === 'system-architecture'
        ? ['CDN Edge', '→', 'API Gateway', '→', 'Postgres']
        : id === 'sequence-diagram'
          ? ['Client', '⇄', 'Auth Server', '⇄', 'Token DB']
          : ['Start Trigger', '→', 'Decision Check', '→', 'Outcome ✓']
    stages.forEach((lblStr, idx) => {
      if (lblStr === '→' || lblStr === '⇄') {
        text(row, { value: lblStr, size: 16, color: t.muted, weight: 'Semi Bold' })
      } else {
        nodePill(row, t, lblStr, idx === 0 ? t.blueBg : idx === stages.length - 1 ? t.successBg : t.surface, idx === 0 ? t.blue : idx === stages.length - 1 ? t.success : t.fg)
      }
    })
    return true
  }

  // 7. PROFESSIONAL BUSINESS COMPONENTS (20)
  if (
    id === 'invoice-line-items' ||
    id === 'invoice-payment-status' ||
    id === 'expense-receipt' ||
    id === 'employee-profile' ||
    id === 'employee-directory-row' ||
    id === 'payroll-summary' ||
    id === 'timesheet-grid' ||
    id === 'attendance-tracker' ||
    id === 'leave-request' ||
    id === 'meeting-minutes' ||
    id === 'meeting-agenda' ||
    id === 'sales-pipeline' ||
    id === 'crm-contact-card' ||
    id === 'lead-score-card' ||
    id === 'support-ticket' ||
    id === 'support-conversation' ||
    id === 'sla-indicator' ||
    id === 'subscription-management' ||
    id === 'contract-card' ||
    id === 'approval-workflow'
  ) {
    const card = cardShell(root, t, entry.name, 16, 12)
    const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || entry.name, size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, id === 'sla-indicator' ? '14m Remaining' : v || 'Active', id === 'sla-indicator' && v?.includes('Risk') ? 'Destructive' : 'Secondary')

    if (id === 'invoice-line-items' || id === 'timesheet-grid' || id === 'employee-directory-row') {
      tableNode(card, t, [
        ['Item / Teammate', 'Detail', 'Amount / Total'],
        [id === 'employee-directory-row' ? 'Maya Chen' : id === 'timesheet-grid' ? 'Component Library' : 'Enterprise Seat (10x)', id === 'employee-directory-row' ? 'Staff Designer' : '32.0 hrs', id === 'timesheet-grid' ? '$4,800' : '$1,200'],
        [id === 'employee-directory-row' ? 'Liam Park' : id === 'timesheet-grid' ? 'Design Tokens Sync' : 'Priority SLA', id === 'employee-directory-row' ? 'Frontend Lead' : '8.0 hrs', id === 'timesheet-grid' ? '$1,200' : '$300'],
      ])
    } else if (id === 'sales-pipeline' || id === 'payroll-summary') {
      const cols = box(card, 'Business Columns', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      statCell(cols, t, id === 'payroll-summary' ? 'Gross Pay' : 'Qualified', id === 'payroll-summary' ? '$84,200' : '$48k', 'On Schedule')
      statCell(cols, t, id === 'payroll-summary' ? 'Net Payout' : 'Closed Won', id === 'payroll-summary' ? '$62,490' : '$112k', '+18% MoM')
    } else if (id === 'meeting-minutes' || id === 'approval-workflow') {
      checkRow(card, t, id === 'approval-workflow' ? 'Legal Review · Approved ✓' : 'Finalized Q3 Auto Layout library targets', { checked: true })
      checkRow(card, t, id === 'approval-workflow' ? 'Finance Sign-off · Pending Review' : 'Publish updated 790+ Figma components', { checked: false })
    } else {
      text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true })
      const row = box(card, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      buttonNode(row, t, id === 'leave-request' ? 'Approve PTO' : 'Primary Action', { style: 'primary', fillWidth: true })
      buttonNode(row, t, 'Details', { style: 'outline', hugWidth: true })
    }
    return true
  }

  // 5 & 8. ILLUSTRATIONS, PATTERNS, DIVIDERS & REUSABLE ELEMENTS (35)
  const assetCard = box(root, entry.name, {
    mode: 'VERTICAL',
    fillWidth: true,
    padding: 16,
    gap: 12,
    fill: t.bg,
    stroke: t.border,
    radius: t.radiusCard ?? 12,
  })
  const topBar = box(assetCard, 'Asset Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
  text(topBar, { value: label || entry.name, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  badgeNode(topBar, t, v || 'Editable Vector', 'Outline')

  if (id === 'wave-divider' || id === 'curved-divider' || id === 'organic-divider') {
    const band1 = box(assetCard, 'Wave Band Top', { mode: 'HORIZONTAL', fillWidth: true, h: 24, fill: t.blue, fillOpacity: 0.85, radius: 99 })
    box(assetCard, 'Wave Band Bottom', { mode: 'HORIZONTAL', fillWidth: true, h: 16, fill: t.surface, radius: 99 })
    void band1
    return true
  }

  if (id === 'dot-pattern' || id === 'grid-pattern' || id === 'halftone-pattern' || id === 'abstract-patterns' || id === 'seamless-patterns' || id === 'noise-background') {
    const matrix = box(assetCard, 'Pattern Matrix', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 8, fill: t.surface, stroke: t.border, radius: 10, counterAlign: 'CENTER' })
    for (let r = 0; r < 3; r++) {
      const row = box(matrix, `Row ${r}`, { mode: 'HORIZONTAL', hugWidth: true, gap: 10, counterAlign: 'CENTER' })
      for (let c = 0; c < 8; c++) {
        const dot = id === 'grid-pattern' || id === 'abstract-patterns' ? figma.createRectangle() : figma.createEllipse()
        row.appendChild(dot)
        dot.name = `Tile ${r}-${c}`
        const sz = id === 'halftone-pattern' ? Math.max(4, 14 - r * 4) : 12
        dot.resize(sz, sz)
        if ('cornerRadius' in dot && id !== 'grid-pattern') dot.cornerRadius = 3
        dot.fills = [paint((r + c) % 2 === 0 ? t.blue : t.fg)]
      }
    }
    return true
  }

  if (
    id === 'ribbon-badges' ||
    id === 'starburst-stickers' ||
    id === 'sale-stickers' ||
    id === 'arrow-curves' ||
    id === 'arrow-handdrawn' ||
    id === 'doodle-arrows' ||
    id === 'arrow-collection' ||
    id === 'annotation-arrows' ||
    id === 'connector-lines'
  ) {
    const tray = box(assetCard, 'Element Tray', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, wrap: true })
    const items =
      id.includes('sticker') || id === 'ribbon-badges'
        ? ['✦ MOST POPULAR', '⚡ 25% OFF', '★ NEW 2026', 'LIMITED EDITION']
        : ['↗ Curve Up', '↳ Branch Flow', '⟶ Connector', '↺ Return Loop']
    items.forEach((chip, idx) => {
      nodePill(tray, t, chip, idx === 0 ? t.fg : idx === 1 ? t.blueBg : t.surface, idx === 0 ? t.inverse : idx === 1 ? t.blue : t.fg)
    })
    return true
  }

  // Blobs, orbs, isometric stack, geometric shapes, corners, doodles
  const canvas = box(assetCard, 'Vector Composition', {
    mode: 'HORIZONTAL',
    fillWidth: true,
    padding: 16,
    gap: 12,
    fill: id === 'gradient-mesh' || id === 'blob-gradient-card' ? t.blueBg : t.surface,
    stroke: t.border,
    radius: 12,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  ;[
    { sz: 44, col: t.blue, rad: 99 },
    { sz: 54, col: t.fg, rad: id.includes('geometric') || id.includes('corner') ? 8 : 99 },
    { sz: 38, col: t.success, rad: 14 },
  ].forEach((s, idx) => {
    const shape = s.rad === 99 ? figma.createEllipse() : figma.createRectangle()
    canvas.appendChild(shape)
    shape.name = `Shape ${idx + 1}`
    shape.resize(s.sz, s.sz)
    if ('cornerRadius' in shape && s.rad !== 99) shape.cornerRadius = s.rad
    shape.fills = [paint(s.col)]
  })
  return true
}
