import { ComponentEntry, ComponentLevel } from './types'

const SYNONYM_GROUPS: string[][] = [
  ['login', 'signin', 'sign-in', 'auth', 'authentication', 'oauth', 'social', 'passkey', '2fa', 'two-factor', 'password'],
  ['upload', 'dropzone', 'file', 'attachment', 'attachments', 'queue', 'multi-file', 'picker'],
  ['profile', 'avatar', 'user', 'account', 'presence', 'directory', 'member', 'bio'],
  ['payment', 'pay', 'checkout', 'card', 'credit', 'stripe', 'billing', 'invoice', 'wallet', 'subscription', 'order', 'cart'],
  ['navbar', 'header', 'topbar', 'appbar', 'navigation', 'menu', 'sidebar', 'drawer', 'dock'],
  ['chat', 'message', 'messages', 'messaging', 'dm', 'thread', 'bubble', 'conversation', 'typing', 'voice', 'call'],
  ['table', 'grid', 'spreadsheet', 'excel', 'sheets', 'pivot', 'rows', 'columns', 'filter'],
  ['chart', 'graph', 'plot', 'bar', 'area', 'line', 'donut', 'radar', 'scatter', 'bubble', 'heatmap', 'treemap', 'waterfall', 'funnel', 'gauge', 'candlestick', 'sankey', 'histogram', 'sparkline'],
  ['map', 'maps', 'location', 'address', 'geo', 'route', 'directions', 'store', 'delivery', 'tracking', 'pin', 'marker'],
  ['calendar', 'schedule', 'scheduler', 'appointment', 'booking', 'event', 'events', 'gantt', 'timeline', 'date', 'time'],
  ['editor', 'wysiwyg', 'richtext', 'markdown', 'code', 'layers', 'gradient', 'crop', 'canvas', 'font', 'diff'],
  ['review', 'rating', 'stars', 'feedback', 'nps', 'poll', 'testimonial'],
  ['notification', 'notifications', 'alert', 'toast', 'banner', 'badge', 'bell', 'push'],
  ['audio', 'music', 'waveform', 'podcast', 'player', 'equalizer', 'lyrics', 'playlist'],
  ['mobile', 'ios', 'android', 'dynamic-island', 'live-activity', 'widget', 'biometric', 'faceid', 'keypad', 'pin', 'bottom-sheet', 'bluetooth', 'battery', 'qr'],
  ['design-system', 'tokens', 'palette', 'typography', 'type-scale', 'spacing', 'shadow', 'radius', 'contrast', 'wcag', 'breakpoint', 'variant-matrix', 'documentation'],
  ['healthcare', 'medical', 'patient', 'doctor', 'prescription', 'vital', 'lab', 'clinic', 'health'],
  ['banking', 'fintech', 'bank', 'credit-score', 'transfer', 'savings', 'budget', 'investment', 'portfolio', 'statement', 'finance'],
  ['travel', 'flight', 'hotel', 'boarding-pass', 'itinerary', 'trip', 'hospitality', 'booking', 'destination'],
  ['education', 'learning', 'course', 'lesson', 'quiz', 'exam', 'certificate', 'student', 'grade', 'lms'],
  ['real-estate', 'property', 'mortgage', 'realtor', 'house', 'apartment', 'amenities', 'listing'],
  ['interactive', 'drag', 'drop', 'sortable', 'kanban', 'split-panel', 'wizard', 'spotlight', 'radial', 'undo', 'hotspot', 'carousel', 'comparison'],
  ['mockup', 'browser', 'desktop', 'terminal', 'cli', 'shell', 'device', 'cookie', 'gdpr', 'referral', 'loyalty', 'achievement', 'leaderboard', 'streak'],
  ['style', 'theme', 'preset', 'aesthetic', 'variation', 'variants'],
  ['minimal', 'minimalist', 'clean'],
  ['neumorphism', 'neumorphic', 'soft-ui'],
  ['glassmorphism', 'glass', 'frosted'],
  ['brutalist', 'neobrutalism'],
  ['pixel', '8bit', 'retro'],
  ['claymorphism', 'clay'],
  ['swiss', 'bauhaus', 'editorial'],
  ['material', 'fluent', 'acrylic', 'skeuomorphism'],
  ['cyberpunk', 'y2k', 'aurora', 'bento', 'monochrome'],
  ['website', 'hero', 'marquee', 'ticker', 'showcase', 'bento', 'faq', 'landing', 'announcement'],
  ['social', 'post', 'reel', 'story', 'stories', 'followers', 'follow', 'trending', 'hashtag', 'livestream', 'creator'],
  ['music', 'album', 'playlist', 'track', 'lyrics', 'podcast', 'artist', 'queue', 'bitrate', 'sleep-timer', 'spotify'],
  ['devtools', 'github', 'git', 'branch', 'commit', 'pr', 'pull-request', 'issue', 'ci-cd', 'pipeline', 'api', 'http', 'sql', 'erd', 'deployment'],
  ['illustration', 'blob', 'blobs', 'geometric', 'gradient', 'mesh', 'orb', 'orbs', 'star', 'wave', 'pattern', 'halftone', 'isometric', '3d'],
  ['diagram', 'flowchart', 'decision-tree', 'uml', 'sequence', 'architecture', 'microservices', 'mindmap', 'org-chart', 'swimlane', 'venn', 'pyramid', 'roadmap'],
  ['business', 'invoice', 'payroll', 'timesheet', 'attendance', 'leave', 'meeting', 'crm', 'sales', 'pipeline', 'support', 'sla', 'contract', 'approval'],
  ['element', 'arrow', 'arrows', 'connector', 'ribbon', 'sticker', 'stickers', 'doodle', 'scribble', 'ornament', 'corner', 'frame'],
]

const TOKEN_SYNONYMS = new Map<string, string[]>()
for (const group of SYNONYM_GROUPS) {
  for (const word of group) {
    TOKEN_SYNONYMS.set(word, group)
  }
}

export function getEntryLevel(entry: ComponentEntry): ComponentLevel {
  if (entry.level) return entry.level
  if (entry.isAtom) return 'primitive'
  if (entry.category === 'templates' || (entry.defaultWidth && entry.defaultWidth >= 600)) return 'template'
  if (
    ['input', 'textarea', 'select', 'checkbox', 'switch', 'radio', 'slider', 'progress', 'skeleton', 'separator', 'aspect-ratio', 'native-select'].includes(
      entry.id
    )
  ) {
    return 'primitive'
  }
  return 'composition'
}

export function buildSearchText(entry: ComponentEntry): string {
  const parts = [
    entry.name,
    entry.id,
    entry.description,
    entry.category,
    entry.source,
    getEntryLevel(entry),
    ...entry.tags,
    ...(entry.keywords || []),
    ...entry.variants,
  ]
  return parts.join(' ').toLowerCase()
}

export function scoreEntryMatch(entry: ComponentEntry, haystack: string, rawQuery: string): number {
  const q = rawQuery.toLowerCase().trim()
  if (!q) return 1

  const tokens = q.split(/\s+/).filter(Boolean)
  const nameLower = entry.name.toLowerCase()
  const idLower = entry.id.toLowerCase()
  const kwLower = (entry.keywords || []).join(' ').toLowerCase()
  const tagsLower = entry.tags.join(' ').toLowerCase()

  let totalScore = 0

  for (const rawTk of tokens) {
    const tk = rawTk.length > 3 && rawTk.endsWith('s') ? rawTk.slice(0, -1) : rawTk
    let tokenScore = 0

    if (idLower === rawTk || nameLower === rawTk) tokenScore = 100
    else if (nameLower.includes(rawTk) || nameLower.includes(tk)) tokenScore = 60
    else if (idLower.includes(rawTk) || idLower.includes(tk)) tokenScore = 50
    else if (kwLower.includes(rawTk) || kwLower.includes(tk)) tokenScore = 40
    else if (tagsLower.includes(rawTk) || tagsLower.includes(tk)) tokenScore = 30
    else if (haystack.includes(rawTk) || haystack.includes(tk)) tokenScore = 18
    else {
      // Semantic synonym expansion!
      const syns = TOKEN_SYNONYMS.get(rawTk) || TOKEN_SYNONYMS.get(tk)
      if (syns && syns.some((s) => haystack.includes(s))) {
        tokenScore = 12
      }
    }

    if (tokenScore === 0) return 0
    totalScore += tokenScore
  }

  if (nameLower.startsWith(q)) totalScore += 40
  return totalScore
}
