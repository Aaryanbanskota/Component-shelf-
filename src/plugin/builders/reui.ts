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
import { REUI_SPECS, ReuiTsxSpec } from './reui-specs'

function resolveToneAccent(tone: ReuiTsxSpec['tone'], t: ThemeTokens): { accent: string; softBg: string; stroke: string } {
  switch (tone) {
    case 'destructive':
      return { accent: t.destructive, softBg: t.dark ? '#450a0a' : '#fef2f2', stroke: t.dark ? '#7f1d1d' : '#fecaca' }
    case 'success':
      return { accent: t.success, softBg: t.dark ? '#052e16' : '#f0fdf4', stroke: t.dark ? '#14532d' : '#bbf7d0' }
    case 'warning':
      return { accent: '#d97706', softBg: t.dark ? '#451a03' : '#fffbeb', stroke: t.dark ? '#78350f' : '#fde68a' }
    case 'info':
      return { accent: t.blue, softBg: t.dark ? '#082f49' : '#eff6ff', stroke: t.dark ? '#0c4a6e' : '#bfdbfe' }
    case 'violet':
      return { accent: '#7c3aed', softBg: t.dark ? '#2e1065' : '#f5f3ff', stroke: t.dark ? '#4c1d95' : '#ddd6fe' }
    default:
      return { accent: t.fg, softBg: t.surface, stroke: t.border }
  }
}

function pick(list: string[], idx: number, fallback: string): string {
  return (list && list[idx]) || fallback
}

function addAvatarCircle(parent: FrameNode | ComponentNode, t: ThemeTokens, initials: string, size = 28, accent?: string): FrameNode {
  const av = box(parent, `Avatar ${initials}`, {
    mode: 'HORIZONTAL',
    w: size,
    h: size,
    fill: accent || t.surface,
    stroke: t.border,
    radius: 99,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  text(av, {
    value: initials.slice(0, 2).toUpperCase(),
    size: Math.max(9, Math.round(size * 0.38)),
    color: accent ? '#ffffff' : t.fg,
    weight: 'Semi Bold',
  })
  return av
}

function addBar(parent: FrameNode | ComponentNode, pct: number, accent: string, trackBg: string, h = 7): void {
  const track = box(parent, 'Track', { mode: 'HORIZONTAL', fillWidth: true, h, fill: trackBg, radius: 99, clips: true })
  const r = figma.createRectangle()
  track.appendChild(r)
  r.name = 'Fill'
  r.resize(Math.max(20, Math.round(pct * 2.1)), h)
  r.cornerRadius = 99
  r.fills = [paint(accent)]
}

/**
 * Builds editable Figma Auto Layout layers for all deduplicated keenthemes/reui components
 * using TSX-extracted labels, primitives, accents, and family archetypes.
 */
export function buildReui(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const spec = REUI_SPECS[p.item]
  if (!spec) return false

  const entry = getEntryById(p.item)
  const family = spec.family
  const compact = p.variant === 'Compact'
  const pad = compact ? 10 : 14
  const gap = compact ? 6 : 10
  const { accent, softBg, stroke } = resolveToneAccent(spec.tone, t)
  const parts = new Set(spec.parts)
  const titleText = p.label || spec.title || entry?.name || 'ReUI Component'
  const b1 = p.label || pick(spec.buttons, 0, spec.title || 'Action')
  const b2 = pick(spec.buttons, 1, 'Options')
  const tag1 = pick(spec.badges, 0, spec.tone !== 'default' ? spec.tone.toUpperCase() : 'New')
  const tag2 = pick(spec.badges, 1, 'v2')
  const lbl1 = pick(spec.labels, 0, titleText)
  const lbl2 = pick(spec.labels, 1, 'Updated just now')
  const lbl3 = pick(spec.labels, 2, 'Active item')
  const lbl4 = pick(spec.labels, 3, 'Secondary detail')

  switch (family) {
    case 'button':
    case 'toggle': {
      const btnStyle =
        spec.tone === 'destructive'
          ? 'destructive'
          : /outline|dashed|border/i.test(titleText) || parts.has('dashed')
            ? 'outline'
            : /ghost|soft|link/i.test(titleText)
              ? 'secondary'
              : 'primary'
      const pill = box(root, titleText, {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: [compact ? 6 : 8, compact ? 12 : 14],
        gap: 8,
        fill: btnStyle === 'primary' ? accent : btnStyle === 'destructive' ? t.destructive : btnStyle === 'secondary' ? softBg : t.bg,
        stroke: btnStyle === 'outline' ? stroke : undefined,
        radius: /pill|rounded/i.test(titleText) ? 99 : 8,
        counterAlign: 'CENTER',
      })
      if (parts.has('avatar')) addAvatarCircle(pill, t, b1, 20, btnStyle === 'outline' ? accent : undefined)
      else if (parts.has('spinner')) {
        const dot = box(pill, 'Spinner', { mode: 'HORIZONTAL', w: 12, h: 12, radius: 99, stroke: btnStyle === 'primary' ? '#ffffff' : t.fg })
        dot.strokeWeight = 1.75
      } else if (parts.has('icon') || parts.has('check')) {
        text(pill, { value: '✦', size: 12, color: btnStyle === 'primary' || btnStyle === 'destructive' ? '#ffffff' : t.fg })
      }
      text(pill, {
        value: b1,
        size: compact ? 12 : 13,
        color: btnStyle === 'primary' || btnStyle === 'destructive' ? '#ffffff' : t.fg,
        weight: 'Medium',
      })
      if (parts.has('badge') || /badge|count|notification/i.test(titleText)) {
        badgeNode(pill, t, tag1 || '12', btnStyle === 'primary' ? 'Secondary' : 'Outline')
      }
      if (parts.has('kbd')) badgeNode(pill, t, '⌘K', 'Outline')
      return true
    }

    case 'button-group':
    case 'toggle-group': {
      const grp = box(root, titleText, {
        mode: 'HORIZONTAL',
        hugWidth: true,
        gap: /split|spaced/i.test(titleText) ? 4 : 0,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
        clips: true,
      })
      const items = spec.buttons.length >= 2 ? spec.buttons : [b1, lbl1 === b1 ? 'Edit' : lbl1, 'More ▾']
      items.slice(0, 3).forEach((lbl, idx) => {
        const active = idx === 0
        const cell = box(grp, lbl, {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [compact ? 6 : 8, 12],
          gap: 6,
          fill: active ? softBg : t.bg,
          counterAlign: 'CENTER',
        })
        text(cell, { value: lbl, size: 12, color: active ? accent : t.fg, weight: active ? 'Semi Bold' : 'Medium' })
        if (idx < Math.min(items.length, 3) - 1) line(grp, t.border, 24, true)
      })
      return true
    }

    case 'badge':
    case 'kbd':
    case 'marker':
    case 'rating':
    case 'spinner':
    case 'icon-tile':
    case 'icon-stack':
    case 'file-type': {
      const row = box(root, titleText, {
        mode: 'HORIZONTAL',
        hugWidth: true,
        gap: 6,
        padding: family === 'badge' || family === 'kbd' ? 0 : [6, 10],
        fill: family === 'badge' || family === 'kbd' ? undefined : softBg,
        stroke: family === 'badge' || family === 'kbd' ? undefined : stroke,
        radius: 10,
        counterAlign: 'CENTER',
      })
      if (family === 'rating') {
        text(row, { value: '★★★★☆', size: 15, color: '#f59e0b' })
        text(row, { value: p.label || '4.8 (124)', size: 12, color: t.fg, weight: 'Medium' })
      } else if (family === 'icon-stack') {
        ;['◆', '●', '▲'].forEach((sym, i) => {
          const tile = box(row, `Layer ${i + 1}`, {
            mode: 'HORIZONTAL',
            w: 28,
            h: 28,
            fill: i === 0 ? accent : t.bg,
            stroke: t.border,
            radius: 8,
            align: 'CENTER',
            counterAlign: 'CENTER',
          })
          text(tile, { value: sym, size: 12, color: i === 0 ? '#ffffff' : t.fg })
        })
        text(row, { value: p.label || spec.title, size: 12, color: t.fg, weight: 'Medium' })
      } else if (family === 'file-type') {
        const ext = box(row, 'Ext', { mode: 'HORIZONTAL', padding: [4, 7], fill: accent, radius: 6, hugWidth: true })
        text(ext, { value: tag1.slice(0, 5) || 'PDF', size: 10, color: '#ffffff', weight: 'Semi Bold' })
        text(row, { value: p.label || lbl1 || 'design-tokens.pdf', size: 12, color: t.fg, weight: 'Medium' })
      } else if (family === 'kbd') {
        ;['⌘', 'Shift', p.label || tag1 || 'K'].forEach((k) => {
          badgeNode(row, t, k, 'Outline')
        })
      } else {
        if (family === 'marker' || parts.has('icon')) {
          const dot = figma.createEllipse()
          row.appendChild(dot)
          dot.resize(8, 8)
          dot.fills = [paint(accent === t.fg ? t.blue : accent)]
        }
        badgeNode(row, t, p.label || tag1 || spec.title, spec.tone === 'destructive' ? 'Destructive' : 'Outline')
        if (spec.badges[1]) badgeNode(row, t, spec.badges[1], 'Secondary')
      }
      return true
    }

    case 'avatar': {
      const wrap = box(root, titleText, { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
      const count = /group|stack|team/i.test(titleText) ? 3 : 1
      for (let i = 0; i < count; i++) addAvatarCircle(wrap, t, ['AB', 'CN', 'KU'][i], compact ? 28 : 34, i === 0 ? accent : undefined)
      if (count === 1 || parts.has('badge') || spec.labels.length > 0) {
        const meta = box(wrap, 'Meta', { mode: 'VERTICAL', hugWidth: true, gap: 2 })
        text(meta, { value: p.label || lbl1, size: 12, color: t.fg, weight: 'Semi Bold' })
        text(meta, { value: lbl2, size: 11, color: t.muted })
      }
      return true
    }

    case 'alert':
    case 'sonner':
    case 'empty':
    case 'skeleton':
    case 'progress': {
      const card = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap,
        fill: family === 'alert' ? softBg : t.bg,
        stroke: family === 'alert' ? stroke : t.border,
        radius: 10,
      })
      if (family === 'skeleton') {
        const row = box(card, 'Row', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
        const cir = figma.createEllipse()
        row.appendChild(cir)
        cir.resize(34, 34)
        cir.fills = [paint(t.surface)]
        const lines = box(row, 'Lines', { mode: 'VERTICAL', fillWidth: true, gap: 6 })
        addBar(lines, 65, t.surface, t.surface, 10)
        addBar(lines, 90, t.surface, t.surface, 8)
        return true
      }
      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: p.label || lbl1, size: 13, color: family === 'alert' ? accent : t.fg, weight: 'Semi Bold', fillWidth: true })
      if (parts.has('badge')) badgeNode(hdr, t, tag1, 'Outline')
      if (family === 'progress') {
        addBar(card, compact ? 45 : 72, accent === t.fg ? t.blue : accent, t.surface, 8)
        text(card, { value: lbl2, size: 11, color: t.muted, fillWidth: true })
      } else {
        text(card, { value: lbl2, size: 12, color: t.muted, fillWidth: true })
        if (parts.has('btn') || family === 'empty' || family === 'sonner') {
          const act = box(card, 'Actions', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
          buttonNode(act, t, b1, { style: spec.tone === 'destructive' ? 'destructive' : 'outline', hugWidth: true, size: 'sm' })
          if (spec.buttons[1]) buttonNode(act, t, b2, { style: 'secondary', hugWidth: true, size: 'sm' })
        }
      }
      return true
    }

    case 'input':
    case 'input-group':
    case 'textarea':
    case 'select':
    case 'native-select':
    case 'combobox':
    case 'autocomplete':
    case 'cascader':
    case 'phone-input':
    case 'number-field':
    case 'date-selector':
    case 'time-picker':
    case 'color-picker':
    case 'file-upload':
    case 'attachment':
    case 'field':
    case 'label':
    case 'input-otp':
    case 'signature-pad':
    case 'slider':
    case 'checkbox':
    case 'radio-group':
    case 'switch': {
      const wrap = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap: 8,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      text(wrap, { value: p.label || lbl1, size: 12, color: t.fg, weight: 'Medium', fillWidth: true })

      if (family === 'checkbox' || family === 'radio-group') {
        ;[lbl1, lbl2, lbl3].slice(0, compact ? 2 : 3).forEach((rowLbl, idx) => {
          checkRow(wrap, t, rowLbl, {
            checked: idx === 0,
            radio: family === 'radio-group',
            subtitle: idx === 0 ? 'Active selection' : undefined,
          })
        })
      } else if (family === 'switch') {
        toggleRow(wrap, t, p.label || lbl1, true, lbl2)
      } else if (family === 'slider') {
        addBar(wrap, 62, accent === t.fg ? t.blue : accent, t.surface, 7)
        const r = box(wrap, 'Range', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
        text(r, { value: '0', size: 11, color: t.muted })
        text(r, { value: '62 / 100', size: 11, color: t.fg, weight: 'Medium' })
      } else if (family === 'input-otp') {
        const otp = box(wrap, 'OTP Digits', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
        ;['4', '8', '2', '9', '1', '•'].forEach((d, idx) => {
          const slot = box(otp, `Digit ${idx + 1}`, {
            mode: 'HORIZONTAL',
            w: 36,
            h: 40,
            fill: t.bg,
            stroke: idx === 5 ? accent : t.border,
            radius: 7,
            align: 'CENTER',
            counterAlign: 'CENTER',
          })
          text(slot, { value: d, size: 14, color: t.fg, weight: 'Semi Bold' })
        })
      } else if (family === 'file-upload' || family === 'signature-pad') {
        const zone = box(wrap, family === 'signature-pad' ? 'Signature Canvas' : 'Dropzone', {
          mode: 'VERTICAL',
          fillWidth: true,
          h: compact ? 74 : 96,
          padding: 12,
          gap: 4,
          fill: t.surface,
          stroke: t.border,
          radius: 8,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(zone, {
          value: family === 'signature-pad' ? 'Sign here (editable canvas)' : 'Drop files or click to browse',
          size: 12,
          color: t.muted,
        })
        const bar = box(wrap, 'Controls', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
        badgeNode(bar, t, tag1 || 'Ready', 'Outline')
        buttonNode(bar, t, b1, { style: 'outline', hugWidth: true, size: 'sm' })
      } else {
        const ph = spec.inputs[0] || lbl2 || 'Enter value…'
        const ctrl = box(wrap, 'Control', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: [9, 11],
          gap: 8,
          fill: t.bg,
          stroke: spec.tone === 'destructive' ? t.destructive : t.border,
          radius: 7,
          align: 'SPACE_BETWEEN',
          counterAlign: 'CENTER',
        })
        if (family === 'phone-input') badgeNode(ctrl, t, '+1 ▾', 'Secondary')
        if (family === 'color-picker') {
          const sw = figma.createRectangle()
          ctrl.appendChild(sw)
          sw.resize(16, 16)
          sw.cornerRadius = 4
          sw.fills = [paint('#0d99ff')]
        }
        text(ctrl, { value: ph, size: 12.5, color: t.muted, fillWidth: true })
        if (family === 'number-field') badgeNode(ctrl, t, '−  1  +', 'Outline')
        else if (parts.has('kbd')) badgeNode(ctrl, t, '⌘K', 'Outline')
        else if (parts.has('btn')) buttonNode(ctrl, t, b1, { style: 'primary', hugWidth: true, size: 'sm' })
        else text(ctrl, { value: '▾', size: 11, color: t.muted })
      }
      return true
    }

    case 'data-grid':
    case 'table':
    case 'filters': {
      const card = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      const top = box(card, 'Toolbar', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(top, { value: p.label || spec.title, size: 13.5, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const badges = box(top, 'Filter Pills', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      badgeNode(badges, t, tag1 || 'Filter', 'Outline')
      badgeNode(badges, t, tag2 || 'Sort', 'Secondary')
      if (family !== 'filters') {
        tableNode(card, t, [
          [lbl1 || 'Item', 'Status', 'Owner', 'Updated'],
          ...[
            [lbl2 || 'Record Alpha', tag1 || 'Active', 'Alex M.', '2m ago'],
            [lbl3 || 'Record Beta', 'Pending', 'Jordan L.', '18m ago'],
            [lbl4 || 'Record Gamma', 'Done', 'Sam K.', '1h ago'],
          ].slice(0, compact ? 2 : 3),
        ])
      } else {
        const bar = box(card, 'Active Rules', { mode: 'HORIZONTAL', fillWidth: true, wrap: true, gap: 6 })
        ;[lbl1, lbl2, lbl3].forEach((r) => badgeNode(bar, t, r, 'Outline'))
      }
      return true
    }

    case 'chart':
    case 'gantt':
    case 'kanban':
    case 'calendar':
    case 'event-calendar': {
      const card = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      headingNode(hdr, t, p.label || spec.title, lbl2 || family.toUpperCase())
      badgeNode(hdr, t, tag1 || 'Live', 'Outline')

      if (family === 'kanban') {
        const cols = box(card, 'Board Columns', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
        ;[
          ['Backlog', lbl1],
          ['In Progress', lbl2],
          ['Done', lbl3],
        ].forEach(([colTitle, taskTitle], idx) => {
          const col = box(cols, colTitle, {
            mode: 'VERTICAL',
            fillWidth: true,
            padding: 8,
            gap: 6,
            fill: t.surface,
            stroke: t.border,
            radius: 8,
          })
          text(col, { value: colTitle, size: 11, color: t.muted, weight: 'Semi Bold', fillWidth: true })
          const item = box(col, 'Task Card', { mode: 'VERTICAL', fillWidth: true, padding: 8, gap: 4, fill: t.bg, stroke: t.border, radius: 6 })
          text(item, { value: taskTitle, size: 11.5, color: t.fg, weight: 'Medium', fillWidth: true })
          badgeNode(item, t, idx === 2 ? 'Shipped' : 'P1', 'Outline')
        })
      } else if (family === 'gantt') {
        const ganttRows: Array<[string, number, number]> = [
          [lbl1, 35, 180],
          [lbl2, 95, 220],
          [lbl3, 185, 160],
        ]
        ganttRows.forEach(([rowTitle, offset, len], idx) => {
          const row = box(card, `Track ${idx + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
          text(row, { value: rowTitle, size: 11, color: t.fg, width: 120 })
          const lane = box(row, 'Lane', { mode: 'HORIZONTAL', fillWidth: true, padding: [3, 4], fill: t.surface, radius: 6 })
          const sp = figma.createRectangle()
          lane.appendChild(sp)
          sp.resize(offset, 4)
          sp.fills = []
          const bar = figma.createRectangle()
          lane.appendChild(bar)
          bar.resize(len, 12)
          bar.cornerRadius = 4
          bar.fills = [paint(idx === 1 ? t.blue : accent)]
        })
      } else if (family === 'chart') {
        const plot = box(card, 'Chart Plot', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          h: 110,
          padding: [10, 12],
          gap: 10,
          fill: t.surface,
          radius: 8,
          align: 'SPACE_BETWEEN',
          counterAlign: 'MAX',
        })
        ;[42, 76, 58, 94, 68, 84, 52].forEach((val, idx) => {
          const col = figma.createRectangle()
          plot.appendChild(col)
          col.name = `Bar ${idx + 1}`
          col.resize(26, val)
          col.cornerRadius = 4
          col.fills = [paint(idx % 2 === 0 ? accent : t.blue)]
        })
      } else {
        // calendar / event-calendar
        const grid = box(card, 'Days Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
        ;['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].forEach((d) => text(grid, { value: d, size: 11, color: t.muted, weight: 'Medium' }))
        const ev = box(card, 'Event Row', { mode: 'HORIZONTAL', fillWidth: true, padding: 8, gap: 8, fill: softBg, stroke: stroke, radius: 7, counterAlign: 'CENTER' })
        badgeNode(ev, t, '10:00', 'Outline')
        text(ev, { value: lbl1 || 'Design Review & Release', size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
      }
      return true
    }

    case 'stepper':
    case 'timeline':
    case 'trace':
    case 'tree': {
      const card = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      headingNode(card, t, p.label || spec.title, lbl4)
      const steps = [lbl1, lbl2, lbl3].slice(0, compact ? 2 : 3)
      steps.forEach((stepTitle, idx) => {
        const row = box(card, `Step ${idx + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
        const node = box(row, 'Node', {
          mode: 'HORIZONTAL',
          w: 22,
          h: 22,
          fill: idx === 0 ? accent : softBg,
          stroke: stroke,
          radius: family === 'trace' ? 6 : 99,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(node, { value: String(idx + 1), size: 10.5, color: idx === 0 ? '#ffffff' : t.fg, weight: 'Semi Bold' })
        text(row, { value: stepTitle, size: 12, color: t.fg, weight: idx === 0 ? 'Semi Bold' : 'Regular', fillWidth: true })
        badgeNode(row, t, idx === 0 ? 'Done' : idx === 1 ? 'Active' : 'Next', 'Outline')
      })
      return true
    }

    case 'tabs':
    case 'breadcrumb':
    case 'pagination':
    case 'menubar':
    case 'navigation-menu':
    case 'scrollspy':
    case 'command':
    case 'sidebar':
    case 'dropdown-menu':
    case 'context-menu':
    case 'popover':
    case 'hover-card':
    case 'tooltip':
    case 'dialog':
    case 'alert-dialog':
    case 'drawer':
    case 'sheet':
    case 'accordion':
    case 'collapsible':
    case 'card':
    case 'frame':
    case 'resizable':
    case 'scroll-area':
    case 'separator':
    case 'aspect-ratio':
    case 'carousel':
    case 'code-block':
    case 'bubble':
    case 'message':
    case 'message-scroller':
    case 'item':
    case 'questionnaire':
    case 'sortable':
    case 'emoji-picker':
    default: {
      const card = box(root, titleText, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: pad,
        gap,
        fill: family === 'code-block' ? '#09090b' : t.bg,
        stroke: family === 'code-block' ? '#27272a' : stroke,
        radius: 10,
      })
      const fg = family === 'code-block' ? '#fafafa' : t.fg
      const mut = family === 'code-block' ? '#a1a1aa' : t.muted

      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', gap: 8 })
      if (parts.has('avatar')) addAvatarCircle(hdr, t, lbl1, 26, accent)
      text(hdr, { value: p.label || spec.title, size: 13.5, color: fg, weight: 'Semi Bold', fillWidth: true })
      badgeNode(hdr, t, tag1 || family, 'Outline')

      line(card, family === 'code-block' ? '#27272a' : t.border)

      if (family === 'code-block') {
        const body = box(card, 'Code', { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 4, fill: '#18181b', radius: 8 })
        text(body, { value: lbl1 || 'export function Pattern() {', size: 11.5, color: '#4ade80', fillWidth: true })
        text(body, { value: `  return <${spec.title.replace(/\s+/g, '')} />`, size: 11.5, color: '#e4e4e7', fillWidth: true })
        text(body, { value: '}', size: 11.5, color: '#a1a1aa', fillWidth: true })
      } else {
        const body = box(card, 'Body', {
          mode: parts.has('horizontal') ? 'HORIZONTAL' : 'VERTICAL',
          fillWidth: true,
          gap: 8,
        })
        ;[lbl1, lbl2, lbl3].slice(0, compact ? 2 : 3).forEach((ln, idx) => {
          const item = box(body, `Row ${idx + 1}`, {
            mode: 'HORIZONTAL',
            fillWidth: true,
            padding: [8, 10],
            gap: 8,
            fill: idx === 0 ? softBg : t.surface,
            stroke: t.border,
            radius: 7,
            align: 'SPACE_BETWEEN',
            counterAlign: 'CENTER',
          })
          text(item, { value: ln, size: 12, color: fg, weight: idx === 0 ? 'Medium' : 'Regular', fillWidth: true })
          if (parts.has('kbd')) badgeNode(item, t, idx === 0 ? '⌘1' : '⌘2', 'Outline')
        })
      }

      if (parts.has('btn') || family === 'dialog' || family === 'alert-dialog' || family === 'sheet' || family === 'drawer' || family === 'questionnaire') {
        const foot = box(card, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        text(foot, { value: lbl4, size: 11, color: mut })
        const btns = box(foot, 'Buttons', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
        buttonNode(btns, t, b2, { style: 'outline', hugWidth: true, size: 'sm' })
        buttonNode(btns, t, b1, { style: spec.tone === 'destructive' ? 'destructive' : 'primary', hugWidth: true, size: 'sm' })
      }
      return true
    }
  }
}
