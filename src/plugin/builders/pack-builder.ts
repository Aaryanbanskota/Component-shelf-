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
  outline,
  paint,
  tableNode,
  text,
  toggleRow,
} from '../figma-helpers'
import { buildRichChartCard } from './families'

export function buildPackComponent(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const entry = getEntryById(p.item)
  if (!entry) return false
  const label = p.label
  const v = p.variant

  // 1. DEV & CODE COMPONENTS (including code-box and code-preview-box!)
  switch (p.item) {
    case 'code-box': {
      const card = box(root, 'Code box', { mode: 'VERTICAL', fillWidth: true, gap: 0, fill: t.surface, stroke: t.border, radius: 8, clips: true })
      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 12], fill: t.bg, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const left = box(hdr, 'File', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
      badgeNode(left, t, 'TSX', 'Secondary')
      text(left, { value: label || 'components/code-box.tsx', size: 12, color: t.fg, weight: 'Medium' })
      badgeNode(hdr, t, '⧉ Copy', 'Outline')
      line(card, t.border)
      const body = box(card, 'Code lines', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 4 })
      const lines = [
        'export function CodeBox({ code }: Props) {',
        '  return <pre className="rounded-lg p-4">{code}</pre>',
        '}',
      ]
      lines.forEach((ln, idx) => {
        const r = box(body, `Line ${idx + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
        if (v !== 'Compact') text(r, { value: String(idx + 1), size: 11, color: t.muted })
        text(r, { value: ln, size: 12, color: t.fg, fillWidth: true })
      })
      return true
    }

    case 'code-preview-box': {
      const card = box(root, 'Code preview box', { mode: 'VERTICAL', fillWidth: true, gap: 0, fill: t.bg, stroke: t.border, radius: 10, clips: true })
      const tabBar = box(card, 'Tabs bar', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 12], fill: t.surfaceHover, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const tabs = box(tabBar, 'Tabs', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      const prevActive = v !== 'Code Active'
      const t1 = box(tabs, 'Preview', { mode: 'HORIZONTAL', hugWidth: true, padding: [4, 10], fill: prevActive ? t.bg : undefined, stroke: prevActive ? t.border : undefined, radius: 6 })
      text(t1, { value: 'Preview', size: 12, color: prevActive ? t.fg : t.muted, weight: 'Medium' })
      const t2 = box(tabs, 'Code', { mode: 'HORIZONTAL', hugWidth: true, padding: [4, 10], fill: !prevActive ? t.bg : undefined, stroke: !prevActive ? t.border : undefined, radius: 6 })
      text(t2, { value: 'Code', size: 12, color: !prevActive ? t.fg : t.muted, weight: 'Medium' })
      badgeNode(tabBar, t, '⧉ Copy', 'Outline')
      line(card, t.border)
      const stage = box(card, prevActive ? 'Preview stage' : 'Code stage', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 24,
        gap: 8,
        fill: prevActive ? t.bg : t.surface,
        align: 'CENTER',
        counterAlign: prevActive ? 'CENTER' : 'MIN',
      })
      if (prevActive) {
        buttonNode(stage, t, label || 'Interactive Preview Button', { style: 'primary', hugWidth: true })
      } else {
        text(stage, { value: '<Button variant="default">\n  Interactive Preview Button\n</Button>', size: 12, color: t.fg, fillWidth: true })
      }
      return true
    }

    case 'terminal-window': {
      const term = box(root, 'Terminal window', { mode: 'VERTICAL', fillWidth: true, gap: 0, fill: '#09090b', stroke: '#27272a', radius: 10, clips: true })
      const bar = box(term, 'Titlebar', { mode: 'HORIZONTAL', fillWidth: true, padding: [10, 12], gap: 6, fill: '#18181b', counterAlign: 'CENTER' })
      if (v !== 'Minimal') {
        ;['#ef4444', '#f59e0b', '#22c55e'].forEach((hex) => {
          const d = figma.createEllipse()
          bar.appendChild(d)
          d.name = 'Traffic dot'
          d.resize(10, 10)
          d.fills = [paint(hex)]
        })
      }
      text(bar, { value: label || 'zsh — component-shelf', size: 11, color: '#a1a1aa', fillWidth: true })
      const body = box(term, 'Output', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 6 })
      text(body, { value: '$ npx shadcn@latest add button card', size: 12, color: '#4ade80', weight: 'Medium', fillWidth: true })
      text(body, { value: '✓ Installing dependencies...\n✓ Created 2 responsive components.', size: 12, color: '#e4e4e7', fillWidth: true })
      return true
    }

    case 'api-endpoint-card': {
      const row = box(root, 'API endpoint', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 8, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const method = v || 'GET'
      const mColor = method === 'DELETE' ? t.destructive : method === 'POST' ? t.blue : t.success
      const pill = box(row, method, { mode: 'HORIZONTAL', hugWidth: true, padding: [3, 8], fill: mColor, radius: 5 })
      text(pill, { value: method, size: 11, color: '#ffffff', weight: 'Semi Bold' })
      text(row, { value: label || '/v1/components/export', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      buttonNode(row, t, 'Try it', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'diff-viewer': {
      const card = box(root, 'Diff viewer', { mode: 'VERTICAL', fillWidth: true, gap: 0, fill: t.bg, stroke: t.border, radius: 8, clips: true })
      const hdr = box(card, 'Diff header', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 12], fill: t.surface, align: 'SPACE_BETWEEN' })
      text(hdr, { value: label || 'src/button.tsx', size: 12, color: t.fg, weight: 'Medium' })
      text(hdr, { value: '+2  −1', size: 11, color: t.muted })
      ;[
        { ln: '- const size = "fixed"', bg: t.dark ? '#450a0a' : '#fee2e2', fg: t.destructive },
        { ln: '+ const size = "fill"', bg: t.dark ? '#052e16' : '#dcfce7', fg: t.success },
        { ln: '+ const responsive = true', bg: t.dark ? '#052e16' : '#dcfce7', fg: t.success },
      ].forEach((d) => {
        const r = box(card, d.ln, { mode: 'HORIZONTAL', fillWidth: true, padding: [5, 12], fill: d.bg })
        text(r, { value: d.ln, size: 12, color: d.fg, fillWidth: true })
      })
      return true
    }

    case 'status-page-uptime': {
      const card = box(root, 'Uptime card', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || 'Component Registry API', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      badgeNode(hdr, t, v === 'Degraded' ? '98.4% · Incident' : '99.98% Operational', v === 'Degraded' ? 'Destructive' : 'Secondary')
      const bars = box(card, '24-day bars', { mode: 'HORIZONTAL', fillWidth: true, h: 28, gap: 3 })
      for (let i = 0; i < 20; i++) {
        const b = figma.createRectangle()
        bars.appendChild(b)
        b.name = `Day ${i + 1}`
        b.resize(8, 26)
        b.layoutSizingHorizontal = 'FILL'
        b.cornerRadius = 2
        b.fills = [paint(v === 'Degraded' && i === 15 ? t.destructive : t.success)]
      }
      return true
    }

    case 'snippet-inline': {
      const pill = box(root, 'Inline snippet', { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], gap: 8, fill: t.surface, stroke: t.border, radius: 6, counterAlign: 'CENTER' })
      text(pill, { value: label || 'npm i @shadcn/ui', size: 12, color: t.fg, weight: 'Medium' })
      if (v !== 'Plain') text(pill, { value: '⧉', size: 11, color: t.muted })
      return true
    }

    case 'json-viewer':
    case 'env-vars-card':
    case 'webhook-log-row':
    case 'cli-install-tabs':
    case 'shortcut-cheat-sheet':
    case 'package-card':
    case 'markdown-editor':
    case 'log-stream':
    case 'schema-table':
    case 'release-tag-card':
    case 'integration-tile': {
      return buildStructuredByArchetype(root, entry.id, entry.name, entry.description, p, t)
    }

    default:
      return buildStructuredByArchetype(root, entry.id, entry.name, entry.description, p, t)
  }
}

function buildStructuredByArchetype(
  root: ComponentNode,
  id: string,
  name: string,
  description: string,
  p: InsertParams,
  t: ThemeTokens
): boolean {
  const label = p.label
  const v = p.variant

  // Atomic buttons & micro-pills
  if (id === 'icon-button') {
    const b = box(root, 'Icon button', { mode: 'HORIZONTAL', w: 36, h: 36, fill: v === 'Default' ? t.fg : t.bg, stroke: v === 'Ghost' ? undefined : t.border, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
    text(b, { value: label || '✦', size: 15, color: v === 'Default' ? t.inverse : t.fg })
    return true
  }
  if (id === 'split-button') {
    const grp = box(root, 'Split button', { mode: 'HORIZONTAL', hugWidth: true, gap: 0, fill: v === 'Outline' ? t.bg : t.fg, stroke: v === 'Outline' ? t.border : undefined, radius: 6, clips: true })
    const l = box(grp, 'Action', { mode: 'HORIZONTAL', hugWidth: true, padding: [8, 12] })
    text(l, { value: label || 'Publish', size: 13, color: v === 'Outline' ? t.fg : t.inverse, weight: 'Medium' })
    line(grp, v === 'Outline' ? t.border : t.muted, 34, true)
    const r = box(grp, 'Menu', { mode: 'HORIZONTAL', hugWidth: true, padding: [8, 10] })
    text(r, { value: '⌄', size: 13, color: v === 'Outline' ? t.fg : t.inverse })
    return true
  }
  if (id === 'loading-button' || id === 'download-button' || id === 'hold-to-confirm' || id === 'play-pause-pill' || id === 'back-to-top-button' || id === 'share-pill-button' || id === 'bookmark-button' || id === 'upvote-button' || id === 'fab-button') {
    const textMap: Record<string, string> = {
      'loading-button': v === 'Idle' ? 'Submit' : '◌  Saving…',
      'download-button': '↓  Download .fig (2.4 MB)',
      'hold-to-confirm': v === 'Idle' ? 'Delete workspace' : 'Hold to confirm…',
      'play-pause-pill': v === 'Playing' ? '❚❚  Pause · 01:24' : '▶  Watch demo · 01:24',
      'back-to-top-button': '↑  Back to top',
      'share-pill-button': '↗  Share · 42',
      'bookmark-button': v === 'Unsaved' ? '☆  Save' : '★  Saved',
      'upvote-button': '▲  128',
      'fab-button': v === 'Circle' ? '+' : '+  New design',
    }
    const radius = id === 'fab-button' || id.includes('pill') || id === 'back-to-top-button' ? 99 : 8
    const b = box(root, name, {
      mode: 'HORIZONTAL',
      hugWidth: true,
      padding: id === 'fab-button' && v === 'Circle' ? [12, 16] : [9, 16],
      fill: id === 'hold-to-confirm' ? t.destructive : v === 'Outline' ? t.bg : t.fg,
      stroke: v === 'Outline' ? t.border : undefined,
      radius,
      align: 'CENTER',
      counterAlign: 'CENTER',
    })
    text(b, { value: label || textMap[id] || name, size: 13, color: v === 'Outline' ? t.fg : t.inverse, weight: 'Medium' })
    return true
  }

  if (id === 'pill-cta-bar' || id === 'print-export-bar' || id === 'undo-redo-bar' || id === 'zoom-controls' || id === 'like-reaction-bar' || id === 'segmented-nav' || id === 'tab-pills' || id === 'currency-switcher' || id === 'language-switcher' || id === 'breadcrumbs-dropdown' || id === 'back-forward-bar' || id === 'project-selector' || id === 'ai-model-selector' || id === 'filter-reset-pill' || id === 'number-stepper' || id === 'command-shortcut-toast') {
    const row = box(root, name, { mode: 'HORIZONTAL', hugWidth: true, padding: 4, gap: 6, fill: t.bg, stroke: t.border, radius: 8, wrap: true, counterAlign: 'CENTER' })
    const itemsMap: Record<string, string[]> = {
      'pill-cta-bar': ['Get started →', 'View pricing'],
      'print-export-bar': ['PDF', 'CSV', 'Share'],
      'undo-redo-bar': ['↶ Undo', '↷ Redo'],
      'zoom-controls': ['−', '100%', '+', 'Fit'],
      'like-reaction-bar': ['👍 24', '🔥 12', '🚀 8'],
      'segmented-nav': ['Grid', 'List', 'Board'],
      'tab-pills': ['All (138)', 'Active', 'Draft'],
      'currency-switcher': ['USD', 'EUR', 'GBP'],
      'language-switcher': ['🌐 EN ⌄'],
      'breadcrumbs-dropdown': ['Acme', '›', 'main ⌄', '›', 'Components'],
      'back-forward-bar': ['‹', '›', '↻', 'components/button'],
      'project-selector': ['● component-shelf', 'Production ⌄'],
      'ai-model-selector': ['✦ Pro 2.5', 'Fast ⌄'],
      'filter-reset-pill': ['Status: Paid  ✕'],
      'number-stepper': ['−', '2', '+'],
      'command-shortcut-toast': ['⌘', '+', '⇧', '+', 'P'],
    }
    ;(itemsMap[id] || [label || name]).forEach((item, idx) => {
      const active = idx === 0 && !['number-stepper', 'command-shortcut-toast', 'breadcrumbs-dropdown'].includes(id)
      const seg = box(row, item, { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], fill: active ? t.surface : undefined, radius: 6 })
      text(seg, { value: idx === 0 && label ? label : item, size: 12, color: active ? t.fg : t.muted, weight: active ? 'Semi Bold' : 'Medium' })
    })
    return true
  }

  if (id === 'rail-navigation') {
    const rail = box(root, 'Icon rail', { mode: 'VERTICAL', w: 52, padding: 8, gap: 8, fill: t.surface, stroke: t.border, radius: 10, counterAlign: 'CENTER' })
    ;['❖', '⌂', '⌕', '◫', '⚙'].forEach((ic, idx) => {
      const tile = box(rail, ic, { mode: 'HORIZONTAL', w: 36, h: 36, fill: idx === 0 ? t.fg : undefined, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(tile, { value: ic, size: 15, color: idx === 0 ? t.inverse : t.fg })
    })
    return true
  }

  if (id === 'expandable-fab') {
    const stack = box(root, 'Speed dial', { mode: 'VERTICAL', hugWidth: true, gap: 6, counterAlign: 'MAX' })
    if (v !== 'Closed') {
      ;['New component', 'Import .make'].forEach((a) => badgeNode(stack, t, a, 'Outline'))
    }
    buttonNode(stack, t, '+', { style: 'primary', hugWidth: true })
    return true
  }

  // Specialized Rich Component Builders
  if (id === 'color-picker') {
    const card = box(root, 'Color picker', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
    text(card, { value: label || 'Brand color', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    const swatches = box(card, 'Swatches', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
    ;['#09090b', '#0d99ff', '#9747ff', '#16a34a', '#ef4444', '#f59e0b', '#ec4899'].forEach((hex) => {
      const sw = figma.createRectangle()
      swatches.appendChild(sw)
      sw.name = hex
      sw.resize(26, 26)
      sw.cornerRadius = 6
      sw.fills = [paint(hex)]
    })
    fieldNode(card, t, 'Hex value', '#0D99FF')
    return true
  }

  if (id === 'poll-voting-card') {
    const card = box(root, 'Poll card', { mode: 'VERTICAL', fillWidth: true, padding: 16, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
    headingNode(card, t, label || 'Preferred Figma workflow?', '428 votes · Ends in 2 days', 16)
    ;[
      ['Auto Layout + Variables', 0.62, '62%'],
      ['Component Sets + Variants', 0.28, '28%'],
      ['Dev Mode Inspection', 0.1, '10%'],
    ].forEach(([opt, pct, pctTxt], i) => {
      const row = box(card, String(opt), { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 6, fill: i === 0 ? t.surface : t.bg, stroke: i === 0 ? t.fg : t.border, radius: 8 })
      const top = box(row, 'Label', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(top, { value: String(opt), size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      text(top, { value: String(pctTxt), size: 12, color: t.muted, weight: 'Semi Bold' })
      const bar = figma.createRectangle()
      row.appendChild(bar)
      bar.name = 'Vote bar'
      bar.resize(Math.max(20, Math.round((p.width - 70) * Number(pct))), 5)
      bar.cornerRadius = 99
      bar.fills = [paint(i === 0 ? t.fg : t.muted)]
    })
    return true
  }

  if (id === 'feedback-nps-scale') {
    const card = box(root, 'NPS scale', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
    text(card, { value: label || 'How likely are you to recommend Component shelf?', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    const row = box(card, 'Scores', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
    for (let i = 0; i <= 10; i++) {
      const c = box(row, String(i), { mode: 'HORIZONTAL', fillWidth: true, padding: [6, 0], fill: i === 9 ? t.fg : t.surface, radius: 5, align: 'CENTER' })
      text(c, { value: String(i), size: 11, color: i === 9 ? t.inverse : t.fg, weight: 'Medium', align: 'CENTER', fillWidth: true })
    }
    return true
  }

  if (id === 'countdown-timer-card') {
    const card = box(root, 'Countdown', { mode: 'VERTICAL', fillWidth: true, padding: 16, gap: 12, fill: v === 'Light' ? t.bg : '#09090b', stroke: t.border, radius: 12 })
    const fgCol = v === 'Light' ? t.fg : '#fafafa'
    text(card, { value: label || 'Release v3.0 launches in', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
    const row = box(card, 'Units', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
    ;[
      ['04', 'Days'],
      ['12', 'Hours'],
      ['38', 'Mins'],
      ['52', 'Secs'],
    ].forEach(([num, unit]) => {
      const tile = box(row, unit, { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 2, fill: v === 'Light' ? t.surface : '#18181b', radius: 8, counterAlign: 'CENTER' })
      text(tile, { value: num, size: 20, color: fgCol, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(tile, { value: unit, size: 10, color: t.muted, align: 'CENTER', fillWidth: true })
    })
    return true
  }

  if (id === 'credit-card-input' || id === 'address-form' || id === 'form-section-card' || id === 'modal-invite-team' || id === 'modal-api-key' || id === 'modal-confirm-delete' || id === 'modal-upgrade-plan' || id === 'newsletter-modal') {
    outline(root, t.border)
    headingNode(root, t, label || name, description.split('.')[0], 17)
    if (id === 'credit-card-input') {
      fieldNode(root, t, 'Card number', '4532 •••• •••• 4242')
      const pair = box(root, 'Expiry & CVC', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      fieldNode(pair, t, 'Expiry', '12 / 29')
      fieldNode(pair, t, 'CVC', '842')
      buttonNode(root, t, 'Pay $29.00', { style: 'primary', fillWidth: true })
    } else if (id === 'address-form') {
      fieldNode(root, t, 'Street address', '742 Evergreen Terrace')
      const pair = box(root, 'City & Zip', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      fieldNode(pair, t, 'City', 'San Francisco')
      fieldNode(pair, t, 'Postal code', '94107')
      buttonNode(root, t, 'Save address', { style: 'primary', fillWidth: true })
    } else {
      fieldNode(root, t, id === 'modal-confirm-delete' ? 'Type DELETE to confirm' : 'Email / Name', id === 'modal-confirm-delete' ? 'DELETE' : 'alex@company.com')
      const acts = box(root, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'MAX' })
      buttonNode(acts, t, 'Cancel', { style: 'outline', hugWidth: true })
      buttonNode(acts, t, id === 'modal-confirm-delete' ? 'Delete' : 'Confirm', { style: id === 'modal-confirm-delete' ? 'destructive' : 'primary', hugWidth: true })
    }
    return true
  }

  if (id === 'schema-table' || id === 'activity-audit-log' || id === 'role-permissions-matrix' || id === 'feature-comparison-table') {
    const tables: Record<string, string[][]> = {
      'schema-table': [
        ['Prop', 'Type', 'Default'],
        ['variant', 'string', 'default'],
        ['size', 'sm | md | lg', 'md'],
        ['responsive', 'boolean', 'true'],
      ],
      'activity-audit-log': [
        ['Actor', 'Action', 'Time'],
        ['alex@acme.co', 'Published v2.4', '2m ago'],
        ['samira@acme.co', 'Updated tokens', '1h ago'],
      ],
      'role-permissions-matrix': [
        ['Capability', 'Admin', 'Viewer'],
        ['Insert components', '✓', '✓'],
        ['Edit tokens', '✓', '—'],
      ],
      'feature-comparison-table': [
        ['Feature', 'Free', 'Pro'],
        ['300+ components', '✓', '✓'],
        ['Variant Sets', '—', '✓'],
      ],
    }
    tableNode(root, t, tables[id])
    return true
  }

  if (id === 'empty-search' || id === 'empty-inbox' || id === 'permission-denied-card' || id === 'verification-pending-card') {
    const card = box(root, name, { mode: 'VERTICAL', fillWidth: true, padding: 24, gap: 10, fill: t.bg, stroke: t.border, radius: 10, counterAlign: 'CENTER' })
    badgeNode(card, t, id === 'permission-denied-card' ? '403 Restricted' : id === 'verification-pending-card' ? 'Verify Email' : 'Empty', 'Secondary')
    text(card, { value: label || name, size: 16, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
    text(card, { value: description, size: 12, color: t.muted, align: 'CENTER', fillWidth: true })
    buttonNode(card, t, id === 'empty-search' ? 'Clear search' : id === 'verification-pending-card' ? 'Resend email' : 'Continue', { style: 'outline', hugWidth: true })
    return true
  }

  if (id === 'social-proof-bar') {
    const row = box(root, 'Social proof', { mode: 'HORIZONTAL', hugWidth: true, padding: [6, 10], gap: 10, fill: t.bg, stroke: t.border, radius: 99, counterAlign: 'CENTER' })
    ;['AM', 'SL', 'DK'].forEach((init) => {
      const av = box(row, init, { mode: 'HORIZONTAL', w: 26, h: 26, fill: t.surface, stroke: t.bg, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: init, size: 10, color: t.fg, weight: 'Semi Bold' })
    })
    text(row, { value: label || '★★★★★  Loved by 4,000+ makers', size: 12, color: t.fg, weight: 'Medium' })
    return true
  }

  if (id === 'area-chart-card' || id === 'donut-chart-card') {
    return buildRichChartCard(root, p, t, name)
  }
  if (id === 'sparkline-kpi-row' || id === 'metric-comparison-card' || id === 'summary-stat-banner' || id === 'stats-banner-section') {
    const card = box(root, name, { mode: 'VERTICAL', fillWidth: true, padding: 16, gap: 12, fill: t.bg, stroke: t.border, radius: 10 })
    const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || name, size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, '+18.4%', 'Secondary')
    const cols = box(card, 'Metrics', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
    ;[
      ['$48.2K', 'Revenue'],
      ['2,840', 'Active users'],
      ['99.9%', 'Uptime'],
    ].forEach(([val, sub]) => {
      const c = box(cols, sub, { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 2, fill: t.surface, radius: 8 })
      text(c, { value: val, size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(c, { value: sub, size: 11, color: t.muted, fillWidth: true })
    })
    return true
  }

  // Clean general-purpose Card / Section / List / Form fallback for remaining pack entries
  const card = box(root, name, { mode: 'VERTICAL', fillWidth: true, padding: 16, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
  const top = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
  text(top, { value: label || name, size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  badgeNode(top, t, v || entryBadgeLabel(id), 'Secondary')
  text(card, { value: description, size: 12, color: t.muted, fillWidth: true })

  if (id.includes('switch') || id === 'integration-tile' || id === 'toggle-card' || id === 'schedule-availability') {
    line(card, t.border)
    toggleRow(card, t, id === 'integration-tile' ? 'GitHub Sync' : 'Enabled', v !== 'Disconnected' && v !== 'Unavailable')
  } else if (id.includes('input') || id.includes('search') || id.includes('select') || id.includes('picker') || id.includes('markdown')) {
    fieldNode(card, t, 'Value', id === 'api-key-generator' ? 'sk_live_••••••••4242' : 'Enter value…')
  } else if (id.includes('checkbox') || id.includes('radio') || id.includes('checklist')) {
    checkRow(card, t, 'Responsive Auto Layout enabled', { checked: true })
    checkRow(card, t, 'Light & Dark design tokens', { checked: true })
  } else {
    const foot = box(card, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(foot, { value: 'Editable Figma component', size: 11, color: t.muted, fillWidth: true })
    buttonNode(foot, t, 'Action', { style: 'outline', hugWidth: true, size: 'sm' })
  }
  return true
}

function entryBadgeLabel(id: string): string {
  if (id.startsWith('ai-')) return 'AI'
  if (id.includes('footer')) return 'Footer'
  if (id.includes('modal')) return 'Modal'
  return 'Component'
}
