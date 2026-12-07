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
} from '../figma-helpers'
import { buildRichChartCard } from './families'

export function buildShadcn(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const v = p.variant

  switch (p.item) {
    case 'alert-dialog-button': {
      const trigRow = box(root, 'Trigger row', { mode: 'HORIZONTAL', fillWidth: true })
      buttonNode(trigRow, t, label || 'Delete account', { style: 'destructive', hugWidth: true })
      if (v !== 'Trigger Only') {
        const dlg = box(root, 'Alert dialog surface', {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 18,
          gap: 12,
          fill: t.bg,
          stroke: t.border,
          radius: 10,
        })
        headingNode(
          dlg,
          t,
          'Are you absolutely sure?',
          'This action cannot be undone. This will permanently delete your account.',
          16
        )
        const acts = box(dlg, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'MAX' })
        buttonNode(acts, t, 'Cancel', { style: 'outline', hugWidth: true })
        buttonNode(acts, t, 'Confirm delete', { style: 'destructive', hugWidth: true })
      }
      return true
    }

    case 'attachment': {
      if (v !== 'File Chips Only') {
        const drop = box(root, 'Attachment dropzone', {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 18,
          gap: 6,
          fill: t.surfaceHover,
          stroke: t.border,
          radius: 8,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(drop, { value: '📎  Drop files here or click to attach', size: 13, color: t.fg, weight: 'Medium', align: 'CENTER', fillWidth: true })
        if (v !== 'Compact Upload') {
          text(drop, { value: 'PNG, PDF, FIG up to 10 MB', size: 11, color: t.muted, align: 'CENTER', fillWidth: true })
        }
      }
      if (v !== 'Compact Upload') {
        const files = ['design-tokens.json · 24 KB', 'component-spec.pdf · 1.4 MB']
        files.forEach((fName, idx) => {
          const chip = box(root, `Attachment ${idx + 1}`, {
            mode: 'HORIZONTAL',
            fillWidth: true,
            padding: [8, 12],
            gap: 8,
            fill: t.bg,
            stroke: t.border,
            radius: 8,
            align: 'SPACE_BETWEEN',
            counterAlign: 'CENTER',
          })
          text(chip, { value: `📄  ${idx === 0 && label ? label : fName}`, size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
          text(chip, { value: '✕', size: 12, color: t.muted })
        })
      }
      return true
    }

    case 'bubble': {
      const assistant = box(root, 'Assistant bubble', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 10,
        counterAlign: 'MIN',
      })
      const av = box(assistant, 'AI Avatar', { mode: 'HORIZONTAL', w: 30, h: 30, fill: t.fg, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: '✦', size: 12, color: t.inverse })
      const msg = box(assistant, 'Message card', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 12,
        gap: 6,
        fill: t.surface,
        radius: 10,
      })
      text(msg, {
        value: label || 'Here is your responsive Auto Layout component ready to insert into Figma.',
        size: 13,
        color: t.fg,
        fillWidth: true,
      })
      text(msg, { value: '⧉ Copy   👍   👎', size: 11, color: t.muted, fillWidth: true })

      if (v !== 'Assistant Only') {
        const userRow = box(root, 'User bubble row', { mode: 'HORIZONTAL', fillWidth: true, align: 'MAX' })
        const userMsg = box(userRow, 'User bubble', {
          mode: 'VERTICAL',
          hugWidth: true,
          padding: [10, 14],
          fill: t.fg,
          radius: 10,
        })
        text(userMsg, { value: 'Can I switch this to Dark theme?', size: 13, color: t.inverse })
      }
      return true
    }

    case 'marker': {
      const statuses = [
        { name: label || 'Systems operational', color: t.success },
        { name: 'Syncing library tokens', color: t.blue },
        { name: 'Disconnected', color: t.destructive },
      ]
      const list = v === 'Inline Dot' ? statuses.slice(0, 1) : statuses
      list.forEach((st) => {
        const row = box(root, st.name, { mode: 'HORIZONTAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
        const dot = figma.createEllipse()
        row.appendChild(dot)
        dot.name = 'Marker dot'
        dot.resize(9, 9)
        dot.fills = [paint(st.color)]
        text(row, { value: st.name, size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      })
      return true
    }

    case 'message': {
      const boxComp = box(root, 'Message composer', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 12,
        gap: 10,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      text(boxComp, {
        value: label || 'Ask anything or describe a component to generate…',
        size: 13,
        color: t.muted,
        fillWidth: true,
      })
      const bar = box(boxComp, 'Toolbar', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const left = box(bar, 'Tools', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      badgeNode(left, t, '📎 Attach', 'Outline')
      if (v !== 'Compact') badgeNode(left, t, 'Model: Pro', 'Secondary')
      buttonNode(bar, t, 'Send ↑', { style: 'primary', hugWidth: true, size: 'sm' })
      return true
    }

    case 'native-select': {
      fieldNode(root, t, label || 'Country', 'United States  ▾', {
        helper: v === 'With Helper' ? 'Uses native OS picker behavior on mobile & desktop.' : undefined,
      })
      return true
    }

    case 'questionnaire': {
      outline(root, t.border)
      const top = box(root, 'Progress', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(top, { value: v === 'Multi Step' ? 'Question 1 of 3' : 'Quick survey', size: 12, color: t.muted, weight: 'Medium', fillWidth: true })
      badgeNode(top, t, 'Required', 'Secondary')
      headingNode(root, t, label || 'How do you organize your Figma components?', 'Choose the workflow that best fits your team.', 17)
      ;['Design tokens + Auto Layout', 'Shared team library file', 'Local component shelf'].forEach((opt, i) => {
        const card = box(root, opt, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 10,
          fill: i === 0 ? t.surface : t.bg,
          stroke: i === 0 ? t.fg : t.border,
          radius: 8,
        })
        checkRow(card, t, opt, { checked: i === 0, radio: true })
      })
      const foot = box(root, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      buttonNode(foot, t, 'Back', { style: 'outline', hugWidth: true })
      buttonNode(foot, t, v === 'Multi Step' ? 'Next →' : 'Submit', { style: 'primary', hugWidth: true })
      return true
    }

    case 'trace': {
      outline(root, t.border)
      text(root, { value: label || 'Execution trace', size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const steps = [
        { title: 'Parse component schema', time: '12ms', color: t.success },
        { title: 'Resolve light & dark tokens', time: '18ms', color: t.success },
        {
          title: v === 'With Error Step' ? 'Missing font fallback' : 'Build Auto Layout frames',
          time: v === 'With Error Step' ? 'Failed' : '34ms',
          color: v === 'With Error Step' ? t.destructive : t.blue,
        },
      ]
      steps.forEach((st) => {
        const row = box(root, st.title, { mode: 'HORIZONTAL', fillWidth: true, gap: 10, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        const dot = figma.createEllipse()
        row.appendChild(dot)
        dot.name = 'Step dot'
        dot.resize(10, 10)
        dot.fills = [paint(st.color)]
        text(row, { value: st.title, size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
        text(row, { value: st.time, size: 11, color: t.muted })
      })
      return true
    }

    case 'alert-dialog': {
      outline(root, t.border)
      headingNode(
        root,
        t,
        label || 'Are you absolutely sure?',
        'This action cannot be undone. This will permanently delete your account and remove your data.',
        18
      )
      const row = box(root, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'MAX' })
      buttonNode(row, t, 'Cancel', { style: 'outline', hugWidth: true })
      buttonNode(row, t, v === 'Default' ? 'Continue' : 'Delete account', {
        style: v === 'Default' ? 'primary' : 'destructive',
        hugWidth: true,
      })
      return true
    }

    case 'aspect-ratio': {
      const ratioMap: Record<string, number> = { '16:9': 0.5625, '4:3': 0.75, '1:1': 1 }
      const ratio = ratioMap[v] || 0.5625
      const w = Math.max(200, p.width - 48)
      const frame = box(root, `Ratio / ${v || '16:9'}`, {
        mode: 'VERTICAL',
        w,
        h: Math.round(w * ratio),
        fillWidth: true,
        padding: 16,
        fill: t.surface,
        stroke: t.border,
        radius: 10,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(frame, { value: label || `${v || '16:9'} Media Frame`, size: 14, color: t.muted, weight: 'Medium' })
      return true
    }

    case 'breadcrumb': {
      const row = box(root, 'Breadcrumb', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true, counterAlign: 'CENTER' })
      const parts = v === 'With Ellipsis' ? ['Home', '…', 'Components', label || 'Breadcrumb'] : ['Home', 'Components', label || 'Breadcrumb']
      parts.forEach((seg, idx) => {
        const last = idx === parts.length - 1
        text(row, { value: seg, size: 13, color: last ? t.fg : t.muted, weight: last ? 'Medium' : 'Regular' })
        if (!last) text(row, { value: '›', size: 13, color: t.muted })
      })
      return true
    }

    case 'button-group': {
      const grp = box(root, 'Button group', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        gap: 0,
        stroke: t.border,
        radius: 6,
        clips: true,
      })
      const items = v === 'Split Action' ? [label || 'Deploy', '⌄'] : ['Archive', 'Report', 'Delete']
      items.forEach((item, idx) => {
        const seg = box(grp, item, {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [8, 12],
          fill: idx === 0 && v === 'Split Action' ? t.fg : t.bg,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(seg, {
          value: item,
          size: 13,
          color: idx === 0 && v === 'Split Action' ? t.inverse : t.fg,
          weight: 'Medium',
        })
        if (idx < items.length - 1) line(grp, t.border, 32, true)
      })
      return true
    }

    case 'calendar': {
      outline(root, t.border)
      const head = box(root, 'Month header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      buttonNode(head, t, '‹', { style: 'outline', hugWidth: true, size: 'sm' })
      text(head, { value: label || 'December 2026', size: 14, color: t.fg, weight: 'Semi Bold' })
      buttonNode(head, t, '›', { style: 'outline', hugWidth: true, size: 'sm' })

      const week = box(root, 'Weekdays', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
      ;['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach((d) =>
        text(week, { value: d, size: 11, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
      )

      const rows = [
        ['29', '30', '1', '2', '3', '4', '5'],
        ['6', '7', '8', '9', '10', '11', '12'],
        ['13', '14', '15', '16', '17', '18', '19'],
        ['20', '21', '22', '23', '24', '25', '26'],
      ]
      rows.forEach((r, rIdx) => {
        const row = box(root, `Week ${rIdx + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
        r.forEach((day, cIdx) => {
          const active = rIdx === 1 && cIdx === 0
          const inRange = v === 'Range Selection' && rIdx === 1 && cIdx <= 3
          const cell = box(row, `Day ${day}`, {
            mode: 'HORIZONTAL',
            fillWidth: true,
            padding: [6, 0],
            fill: active ? t.fg : inRange ? t.surface : undefined,
            radius: 6,
            align: 'CENTER',
            counterAlign: 'CENTER',
          })
          text(cell, {
            value: day,
            size: 12,
            color: active ? t.inverse : rIdx === 0 && cIdx < 2 ? t.muted : t.fg,
            weight: active ? 'Semi Bold' : 'Regular',
            align: 'CENTER',
            fillWidth: true,
          })
        })
      })
      return true
    }

    case 'carousel': {
      const row = box(root, 'Carousel stage', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      buttonNode(row, t, '‹', { style: 'outline', hugWidth: true, size: 'sm' })
      const slide = box(row, 'Slide 1', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 28,
        gap: 6,
        fill: t.surface,
        stroke: t.border,
        radius: 10,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(slide, { value: label || 'Slide 01', size: 22, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(slide, { value: v === 'Multi Slide' ? '1 of 5 featured items' : 'Swipe or click arrows to browse', size: 12, color: t.muted, align: 'CENTER', fillWidth: true })
      buttonNode(row, t, '›', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'chart': {
      return buildRichChartCard(root, p, t, 'Visitors overview')
    }

    case 'code-block': {
      const card = box(root, 'Code block', {
        mode: 'VERTICAL',
        fillWidth: true,
        gap: 0,
        fill: t.surface,
        stroke: t.border,
        radius: 8,
        clips: true,
      })
      if (v !== 'Minimal') {
        const hdr = box(card, 'Header', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: [8, 12],
          fill: t.bg,
          align: 'SPACE_BETWEEN',
          counterAlign: 'CENTER',
        })
        text(hdr, { value: label || 'components/button.tsx', size: 12, color: t.muted, weight: 'Medium', fillWidth: true })
        badgeNode(hdr, t, 'Copy', 'Outline')
        line(card, t.border)
      }
      const code = box(card, 'Code', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 4 })
      text(code, {
        value: 'export function Button({ children }) {\n  return <button className="btn">{children}</button>\n}',
        size: 12,
        color: t.fg,
        fillWidth: true,
      })
      return true
    }

    case 'collapsible': {
      const open = v !== 'Collapsed' && p.state === 'Expanded'
      const hdr = box(root, 'Trigger row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || '@radix-ui/primitives starred 3 repositories', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      badgeNode(hdr, t, open ? '▲ Hide' : '▼ Show', 'Outline')
      const first = box(root, 'Pinned item', { mode: 'VERTICAL', fillWidth: true, padding: [10, 12], fill: t.bg, stroke: t.border, radius: 6 })
      text(first, { value: '@radix-ui/primitives', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      if (open) {
        ;['@radix-ui/colors', '@stitches/react'].forEach((repo) => {
          const item = box(root, repo, { mode: 'VERTICAL', fillWidth: true, padding: [10, 12], fill: t.bg, stroke: t.border, radius: 6 })
          text(item, { value: repo, size: 13, color: t.fg, fillWidth: true })
        })
      }
      return true
    }

    case 'combobox': {
      const trigger = box(root, 'Combobox trigger', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 12],
        fill: t.bg,
        stroke: t.border,
        radius: 6,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(trigger, { value: label || 'Next.js', size: 14, color: t.fg, fillWidth: true })
      text(trigger, { value: '⇅', size: 13, color: t.muted })

      if (v !== 'Closed') {
        const pop = box(root, 'Combobox popover', { mode: 'VERTICAL', fillWidth: true, padding: 6, gap: 4, fill: t.bg, stroke: t.border, radius: 8 })
        const search = box(pop, 'Search input', { mode: 'HORIZONTAL', fillWidth: true, padding: [6, 8], fill: t.surface, radius: 5 })
        text(search, { value: 'Search framework…', size: 12, color: t.muted, fillWidth: true })
        line(pop, t.border)
        ;['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix'].forEach((fw, i) => {
          const row = box(pop, fw, { mode: 'HORIZONTAL', fillWidth: true, padding: [7, 8], fill: i === 0 ? t.surface : undefined, radius: 5, align: 'SPACE_BETWEEN' })
          text(row, { value: fw, size: 13, color: t.fg, weight: i === 0 ? 'Medium' : 'Regular', fillWidth: true })
          if (i === 0) text(row, { value: '✓', size: 12, color: t.fg })
        })
      }
      return true
    }

    case 'command': {
      outline(root, t.border)
      const search = box(root, 'Search row', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 10], gap: 8, fill: t.surface, radius: 6, counterAlign: 'CENTER' })
      text(search, { value: '⌕', size: 14, color: t.muted })
      text(search, { value: label || 'Type a command or search…', size: 13, color: t.muted, fillWidth: true })
      text(search, { value: '⌘K', size: 11, color: t.muted, weight: 'Medium' })

      text(root, { value: 'Suggestions', size: 11, color: t.muted, weight: 'Medium', fillWidth: true })
      const cmds = [
        { name: 'Calendar', kbd: '⌘C' },
        { name: 'Search Emoji', kbd: '⌘E' },
        { name: 'Settings', kbd: '⌘S' },
      ]
      cmds.forEach((c, idx) => {
        const row = box(root, c.name, {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: [8, 10],
          fill: idx === 0 ? t.surface : undefined,
          radius: 6,
          align: 'SPACE_BETWEEN',
          counterAlign: 'CENTER',
        })
        text(row, { value: c.name, size: 13, color: t.fg, weight: idx === 0 ? 'Medium' : 'Regular', fillWidth: true })
        text(row, { value: c.kbd, size: 11, color: t.muted })
      })
      return true
    }

    case 'context-menu': {
      const target = box(root, 'Right-click target', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 24,
        fill: t.surfaceHover,
        stroke: t.border,
        radius: 8,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(target, { value: label || 'Right click here', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
      if (v !== 'Target Only') {
        const menu = box(root, 'Context menu', { mode: 'VERTICAL', fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 })
        ;[
          ['Back', '⌘['],
          ['Forward', '⌘]'],
          ['Reload', '⌘R'],
          ['Save Page As…', '⇧⌘S'],
        ].forEach(([act, sc]) => {
          const row = box(menu, act, { mode: 'HORIZONTAL', fillWidth: true, padding: [7, 10], align: 'SPACE_BETWEEN' })
          text(row, { value: act, size: 13, color: t.fg, fillWidth: true })
          text(row, { value: sc, size: 11, color: t.muted })
        })
      }
      return true
    }

    case 'data-table': {
      const bar = box(root, 'Table toolbar', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const filter = box(bar, 'Filter input', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 10], fill: t.bg, stroke: t.border, radius: 6 })
      text(filter, { value: label || 'Filter emails…', size: 13, color: t.muted, fillWidth: true })
      buttonNode(bar, t, 'Columns ⌄', { style: 'outline', hugWidth: true, size: 'sm' })
      tableNode(root, t, [
        ['Status', 'Email', 'Amount'],
        ['Success', 'ken99@example.com', '$316.00'],
        ['Processing', 'abe45@example.com', '$242.00'],
        ['Failed', 'carmella@example.com', '$837.00'],
      ])
      const foot = box(root, 'Table footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(foot, { value: '0 of 3 row(s) selected', size: 12, color: t.muted, fillWidth: true })
      const pager = box(foot, 'Pager', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      buttonNode(pager, t, 'Previous', { style: 'outline', hugWidth: true, size: 'sm' })
      buttonNode(pager, t, 'Next', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'date-picker': {
      const trig = box(root, 'Date trigger', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 12],
        gap: 8,
        fill: t.bg,
        stroke: t.border,
        radius: 6,
        counterAlign: 'CENTER',
      })
      text(trig, { value: '📅', size: 13, color: t.muted })
      text(trig, { value: label || 'Dec 6, 2026', size: 14, color: t.fg, fillWidth: true })
      if (v !== 'Trigger Only') {
        const pop = box(root, 'Calendar popover', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 8, fill: t.bg, stroke: t.border, radius: 8 })
        text(pop, { value: 'December 2026', size: 13, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
        const wk = box(pop, 'Week', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
        ;['1', '2', '3', '4', '5', '6', '7'].forEach((d, idx) => {
          const cell = box(wk, d, { mode: 'HORIZONTAL', fillWidth: true, padding: [5, 0], fill: idx === 5 ? t.fg : undefined, radius: 5, align: 'CENTER' })
          text(cell, { value: d, size: 12, color: idx === 5 ? t.inverse : t.fg, align: 'CENTER', fillWidth: true })
        })
      }
      return true
    }

    case 'drawer': {
      outline(root, t.border)
      const handleWrap = box(root, 'Handle', { mode: 'HORIZONTAL', fillWidth: true, align: 'CENTER' })
      const handle = figma.createRectangle()
      handleWrap.appendChild(handle)
      handle.name = 'Drag handle'
      handle.resize(64, 5)
      handle.cornerRadius = 99
      handle.fills = [paint(t.border)]

      headingNode(root, t, label || 'Move goal', 'Set your daily activity target.', 18)
      if (v !== 'Simple') {
        const meter = box(root, 'Goal stepper', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        buttonNode(meter, t, '−', { style: 'outline', hugWidth: true })
        text(meter, { value: '350 CAL/DAY', size: 22, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
        buttonNode(meter, t, '+', { style: 'outline', hugWidth: true })
      }
      buttonNode(root, t, 'Submit', { style: 'primary', fillWidth: true })
      buttonNode(root, t, 'Cancel', { style: 'outline', fillWidth: true })
      return true
    }

    case 'empty': {
      const card = box(root, 'Empty state', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 28,
        gap: 12,
        fill: v === 'Card' ? t.surface : t.bg,
        stroke: t.border,
        radius: 10,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      const iconBox = box(card, 'Icon', { mode: 'HORIZONTAL', w: 44, h: 44, fill: t.surface, stroke: t.border, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
      text(iconBox, { value: '◫', size: 18, color: t.muted })
      text(card, { value: label || 'No projects yet', size: 16, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(card, { value: 'Get started by creating your first component library project.', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
      buttonNode(card, t, 'Create project', { style: 'primary', hugWidth: true })
      return true
    }

    case 'field': {
      fieldNode(root, t, label || 'Username', 'aaryan', {
        helper: v === 'Error' ? undefined : 'This is your public display name.',
        error: v === 'Error' ? 'Username must be at least 3 characters.' : undefined,
      })
      return true
    }

    case 'hover-card': {
      text(root, { value: label || '@shadcn', size: 14, color: t.fg, weight: 'Medium', fillWidth: true })
      if (v !== 'Trigger Only') {
        const pop = box(root, 'Hover card', { mode: 'HORIZONTAL', fillWidth: true, padding: 14, gap: 12, fill: t.bg, stroke: t.border, radius: 8, counterAlign: 'MIN' })
        const av = box(pop, 'Avatar', { mode: 'HORIZONTAL', w: 40, h: 40, fill: t.surface, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
        text(av, { value: 'SC', size: 13, color: t.fg, weight: 'Semi Bold' })
        const info = box(pop, 'Bio', { mode: 'VERTICAL', fillWidth: true, gap: 4 })
        text(info, { value: '@shadcn', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(info, { value: 'The React component library – designed for copy & paste.', size: 12, color: t.muted, fillWidth: true })
        text(info, { value: 'Joined December 2021', size: 11, color: t.muted, fillWidth: true })
      }
      return true
    }

    case 'input-group': {
      const grp = box(root, 'Input group', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 0,
        fill: t.bg,
        stroke: t.border,
        radius: 6,
        counterAlign: 'CENTER',
        clips: true,
      })
      const prefix = box(grp, 'Prefix', { mode: 'HORIZONTAL', hugWidth: true, padding: [9, 10], fill: t.surface })
      text(prefix, { value: v === 'Search + Kbd' ? '⌕' : 'https://', size: 13, color: t.muted })
      line(grp, t.border, 36, true)
      const mid = box(grp, 'Input value', { mode: 'HORIZONTAL', fillWidth: true, padding: [9, 10] })
      text(mid, { value: label || (v === 'Search + Kbd' ? 'Search docs…' : 'example.com'), size: 13, color: t.fg, fillWidth: true })
      const end = box(grp, 'Trailing action', { mode: 'HORIZONTAL', hugWidth: true, padding: [9, 12], fill: v === 'Search + Kbd' ? t.surface : t.fg })
      text(end, { value: v === 'Search + Kbd' ? '⌘K' : 'Check', size: 12, color: v === 'Search + Kbd' ? t.muted : t.inverse, weight: 'Medium' })
      return true
    }

    case 'input-otp': {
      text(root, { value: label || 'One-time password', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      const row = box(root, 'OTP slots', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, align: 'CENTER', counterAlign: 'CENTER' })
      const digits = v === 'Empty' ? ['', '', '', '', '', ''] : ['4', '8', '2', '9', '1', '0']
      const makeGroup = (slice: string[]) => {
        const g = box(row, 'Group', { mode: 'HORIZONTAL', hugWidth: true, gap: 0, stroke: t.border, radius: 6, clips: true })
        slice.forEach((d, idx) => {
          const cell = box(g, `Slot ${idx + 1}`, { mode: 'HORIZONTAL', w: 38, h: 42, fill: t.bg, align: 'CENTER', counterAlign: 'CENTER' })
          text(cell, { value: d || '•', size: 16, color: d ? t.fg : t.muted, weight: 'Semi Bold' })
          if (idx < slice.length - 1) line(g, t.border, 42, true)
        })
      }
      makeGroup(digits.slice(0, 3))
      text(row, { value: '–', size: 16, color: t.muted })
      makeGroup(digits.slice(3, 6))
      return true
    }

    case 'item': {
      const row = box(root, 'List item', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: 12,
        gap: 12,
        fill: v === 'Muted' ? t.surface : t.bg,
        stroke: t.border,
        radius: 8,
        counterAlign: 'CENTER',
      })
      const av = box(row, 'Icon', { mode: 'HORIZONTAL', w: 36, h: 36, fill: t.surface, stroke: t.border, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: '✦', size: 14, color: t.fg })
      const body = box(row, 'Content', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
      text(body, { value: label || 'Design system tokens', size: 14, color: t.fg, weight: 'Medium', fillWidth: true })
      text(body, { value: 'Updated 2 minutes ago · Editable Figma node', size: 12, color: t.muted, fillWidth: true })
      buttonNode(row, t, 'Open', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'kbd': {
      const row = box(root, 'Kbd row', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true, counterAlign: 'CENTER' })
      const keys = v === 'Keycaps' ? ['⌘', '⇧', 'K'] : ['Press', '⌘', '+', 'K', 'to open palette']
      keys.forEach((k) => {
        if (k.length > 3 && v !== 'Keycaps') {
          text(row, { value: label && k === 'to open palette' ? label : k, size: 13, color: t.muted })
        } else if (k === '+') {
          text(row, { value: '+', size: 12, color: t.muted })
        } else {
          const cap = box(row, `Key / ${k}`, { mode: 'HORIZONTAL', hugWidth: true, padding: [4, 8], fill: t.surface, stroke: t.border, radius: 5 })
          text(cap, { value: k, size: 12, color: t.fg, weight: 'Medium' })
        }
      })
      return true
    }

    case 'label': {
      if (v === 'Inline Checkbox') {
        checkRow(root, t, label || 'Accept terms and conditions', { checked: true })
      } else {
        const row = box(root, 'Label row', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
        text(row, { value: label || 'Email address', size: 13, color: t.fg, weight: 'Medium' })
        text(row, { value: '*', size: 13, color: t.destructive, weight: 'Medium' })
      }
      return true
    }

    case 'menubar': {
      const bar = box(root, 'Menubar', { mode: 'HORIZONTAL', fillWidth: true, padding: 4, gap: 4, fill: t.bg, stroke: t.border, radius: 6 })
      ;['File', 'Edit', 'View', 'Profiles'].forEach((m, i) => {
        const item = box(bar, m, { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], fill: i === 0 && v !== 'Bar Only' ? t.surface : undefined, radius: 4 })
        text(item, { value: m, size: 13, color: t.fg, weight: 'Medium' })
      })
      if (v !== 'Bar Only') {
        const menu = box(root, 'File menu', { mode: 'VERTICAL', fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 })
        ;[
          ['New Tab', '⌘T'],
          ['New Window', '⌘N'],
          ['Share', ''],
          ['Print…', '⌘P'],
        ].forEach(([act, sc]) => {
          const r = box(menu, act, { mode: 'HORIZONTAL', fillWidth: true, padding: [6, 8], align: 'SPACE_BETWEEN' })
          text(r, { value: act, size: 13, color: t.fg, fillWidth: true })
          if (sc) text(r, { value: sc, size: 11, color: t.muted })
        })
      }
      return true
    }

    case 'navigation-menu': {
      const nav = box(root, 'Navbar', { mode: 'HORIZONTAL', fillWidth: true, gap: 14, wrap: true, counterAlign: 'CENTER' })
      ;['Getting started ⌄', 'Components ⌄', 'Documentation'].forEach((item, i) => {
        const pill = box(nav, item, { mode: 'HORIZONTAL', hugWidth: true, padding: [6, 10], fill: i === 0 && v !== 'Links Bar' ? t.surface : undefined, radius: 6 })
        text(pill, { value: item, size: 13, color: t.fg, weight: 'Medium' })
      })
      if (v !== 'Links Bar') {
        const mega = box(root, 'Mega menu panel', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 8 })
        text(mega, { value: label || 'shadcn/ui', size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(mega, { value: 'Beautifully designed components built for modern design systems.', size: 12, color: t.muted, fillWidth: true })
      }
      return true
    }

    case 'popover': {
      buttonNode(root, t, label || 'Open popover', { style: 'outline', hugWidth: true })
      if (v !== 'Closed') {
        const pop = box(root, 'Popover surface', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 8 })
        headingNode(pop, t, 'Dimensions', 'Set the dimensions for the layer.', 15)
        ;[
          ['Width', '100%'],
          ['Max. width', '300px'],
          ['Height', '25px'],
        ].forEach(([k, val]) => {
          const r = box(pop, k, { mode: 'HORIZONTAL', fillWidth: true, gap: 12, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
          text(r, { value: k, size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
          const boxVal = box(r, 'Value', { mode: 'HORIZONTAL', w: 110, padding: [5, 8], fill: t.bg, stroke: t.border, radius: 5 })
          text(boxVal, { value: val, size: 12, color: t.fg, fillWidth: true })
        })
      }
      return true
    }

    case 'resizable': {
      const outer = box(root, 'Resizable container', {
        mode: v === 'Vertical Split' ? 'VERTICAL' : 'HORIZONTAL',
        fillWidth: true,
        h: 160,
        gap: 0,
        stroke: t.border,
        radius: 8,
        clips: true,
      })
      const paneA = box(outer, 'Pane A', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 16,
        fill: t.bg,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(paneA, { value: label || 'One', size: 14, color: t.fg, weight: 'Semi Bold' })
      line(outer, t.border, v === 'Vertical Split' ? 200 : 160, v !== 'Vertical Split')
      const paneB = box(outer, 'Pane B', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 16,
        fill: t.surfaceHover,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(paneB, { value: 'Two', size: 14, color: t.fg, weight: 'Semi Bold' })
      return true
    }

    case 'scroll-area': {
      const card = box(root, 'Scroll area', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 8 })
      const list = box(card, 'Items', { mode: 'VERTICAL', fillWidth: true, gap: 8 })
      text(list, { value: label || 'Tags', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      ;['v1.2.0-beta.50', 'v1.2.0-beta.49', 'v1.2.0-beta.48', 'v1.2.0-beta.47'].forEach((tag, idx) => {
        text(list, { value: tag, size: 13, color: t.fg, fillWidth: true })
        if (idx < 3) line(list, t.border)
      })
      const track = box(card, 'Scrollbar', { mode: 'VERTICAL', w: 6, h: 120, fill: t.surface, radius: 99 })
      const thumb = figma.createRectangle()
      track.appendChild(thumb)
      thumb.name = 'Thumb'
      thumb.resize(6, 48)
      thumb.cornerRadius = 99
      thumb.fills = [paint(t.border)]
      return true
    }

    case 'separator': {
      text(root, { value: label || 'Radix Primitives', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(root, { value: 'An open-source UI component library.', size: 13, color: t.muted, fillWidth: true })
      line(root, t.border)
      if (v !== 'Horizontal Only') {
        const row = box(root, 'Inline links', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
        text(row, { value: 'Blog', size: 13, color: t.fg })
        line(row, t.border, 16, true)
        text(row, { value: 'Docs', size: 13, color: t.fg })
        line(row, t.border, 16, true)
        text(row, { value: 'Source', size: 13, color: t.fg })
      }
      return true
    }

    case 'sheet': {
      outline(root, t.border)
      headingNode(root, t, label || 'Edit profile', 'Make changes to your profile here. Click save when done.', 18)
      fieldNode(root, t, 'Name', 'Pedro Duarte')
      fieldNode(root, t, 'Username', '@peduarte')
      buttonNode(root, t, 'Save changes', { style: 'primary', fillWidth: true })
      return true
    }

    case 'sidebar': {
      const sb = box(root, 'Sidebar', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 12, fill: t.surfaceHover, stroke: t.border, radius: 8 })
      const ws = box(sb, 'Workspace', { mode: 'HORIZONTAL', fillWidth: true, padding: 8, gap: 8, fill: t.bg, stroke: t.border, radius: 6, counterAlign: 'CENTER' })
      const logo = box(ws, 'Logo', { mode: 'HORIZONTAL', w: 24, h: 24, fill: t.fg, radius: 5, align: 'CENTER', counterAlign: 'CENTER' })
      text(logo, { value: '⌘', size: 12, color: t.inverse })
      text(ws, { value: label || 'Acme Inc', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(sb, { value: 'Platform', size: 11, color: t.muted, weight: 'Medium', fillWidth: true })
      ;['Overview', 'Components', 'Settings', 'Billing'].forEach((item, idx) => {
        const navItem = box(sb, item, { mode: 'HORIZONTAL', fillWidth: true, padding: [7, 10], fill: idx === 1 ? t.surface : undefined, radius: 6 })
        text(navItem, { value: item, size: 13, color: idx === 1 ? t.fg : t.muted, weight: idx === 1 ? 'Medium' : 'Regular', fillWidth: true })
      })
      return true
    }

    case 'skeleton': {
      if (v === 'Card Skeleton') {
        const rect = figma.createRectangle()
        root.appendChild(rect)
        rect.name = 'Media skeleton'
        rect.resize(200, 110)
        rect.layoutSizingHorizontal = 'FILL'
        rect.cornerRadius = 8
        rect.fills = [paint(t.surface)]
      }
      const row = box(root, 'Skeleton row', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
      const circ = figma.createEllipse()
      row.appendChild(circ)
      circ.name = 'Avatar skeleton'
      circ.resize(44, 44)
      circ.fills = [paint(t.surface)]
      const lines = box(row, 'Text skeletons', { mode: 'VERTICAL', fillWidth: true, gap: 8 })
      const l1 = figma.createRectangle()
      lines.appendChild(l1)
      l1.name = 'Line 1'
      l1.resize(180, 14)
      l1.layoutSizingHorizontal = 'FILL'
      l1.cornerRadius = 4
      l1.fills = [paint(t.surface)]
      const l2 = figma.createRectangle()
      lines.appendChild(l2)
      l2.name = 'Line 2'
      l2.resize(130, 14)
      l2.cornerRadius = 4
      l2.fills = [paint(t.surface)]
      return true
    }

    case 'slider': {
      if (v !== 'Default') {
        const hdr = box(root, 'Slider label', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
        text(hdr, { value: label || 'Volume', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
        text(hdr, { value: '60%', size: 13, color: t.muted })
      }
      const track = box(root, 'Slider track', { mode: 'HORIZONTAL', fillWidth: true, h: 8, gap: 0, fill: t.surface, radius: 99, counterAlign: 'CENTER' })
      const fill = figma.createRectangle()
      track.appendChild(fill)
      fill.name = 'Active fill'
      fill.resize(Math.round((p.width - 48) * 0.6), 8)
      fill.cornerRadius = 99
      fill.fills = [paint(t.fg)]
      const thumb = figma.createEllipse()
      track.appendChild(thumb)
      thumb.name = 'Thumb'
      thumb.resize(18, 18)
      thumb.fills = [paint(t.bg)]
      outline(thumb, t.fg, 2)
      return true
    }

    case 'spinner': {
      const row = box(root, 'Spinner row', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: v === 'Inside Button' ? [10, 16] : [8, 0],
        gap: 10,
        fill: v === 'Inside Button' ? t.fg : undefined,
        radius: 6,
        align: v === 'Inside Button' ? 'CENTER' : 'MIN',
        counterAlign: 'CENTER',
      })
      text(row, { value: '◌', size: 16, color: v === 'Inside Button' ? t.inverse : t.fg, weight: 'Semi Bold' })
      text(row, {
        value: label || (v === 'Inside Button' ? 'Saving changes…' : 'Loading components…'),
        size: 14,
        color: v === 'Inside Button' ? t.inverse : t.muted,
        weight: 'Medium',
      })
      return true
    }

    case 'toast': {
      const toast = box(root, 'Toast', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: 14,
        gap: 12,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      const copy = box(toast, 'Message', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
      text(copy, { value: label || 'Event has been created', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(copy, { value: 'Sunday, December 06, 2026 at 2:45 PM', size: 12, color: t.muted, fillWidth: true })
      if (v !== 'Success') buttonNode(toast, t, 'Undo', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'toggle': {
      const pressed = v !== 'Default'
      const row = box(root, 'Toggle row', { mode: 'HORIZONTAL', fillWidth: true })
      const btn = box(row, 'Toggle', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: [8, 12],
        gap: 6,
        fill: pressed ? t.surface : t.bg,
        stroke: t.border,
        radius: 6,
      })
      text(btn, { value: 'B', size: 14, color: t.fg, weight: 'Semi Bold' })
      if (label) text(btn, { value: label, size: 13, color: t.fg, weight: 'Medium' })
      return true
    }

    case 'toggle-group': {
      const grp = box(root, 'Toggle group', { mode: 'HORIZONTAL', hugWidth: true, gap: 4 })
      const labels = v === 'View Mode' ? ['Grid', 'List', 'Kanban'] : ['B', 'I', 'U', 'S']
      labels.forEach((l, i) => {
        const item = box(grp, l, {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [8, 12],
          fill: i === 0 ? t.surface : t.bg,
          stroke: t.border,
          radius: 6,
        })
        text(item, { value: l, size: 13, color: t.fg, weight: i === 0 ? 'Semi Bold' : 'Medium' })
      })
      return true
    }

    case 'tooltip': {
      const stack = box(root, 'Tooltip stack', { mode: 'VERTICAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
      if (v !== 'Hover Trigger') {
        const bubble = box(stack, 'Tooltip bubble', { mode: 'HORIZONTAL', hugWidth: true, padding: [6, 10], fill: t.fg, radius: 6 })
        text(bubble, { value: label || 'Add to library', size: 12, color: t.inverse, weight: 'Medium' })
      }
      buttonNode(stack, t, 'Hover me', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'typography': {
      text(root, { value: label || 'Taxing Laughter: The Joke Tax Chronicles', size: 24, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(root, { value: 'Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne.', size: 15, color: t.muted, fillWidth: true })
      if (v !== 'Compact') {
        const quote = box(root, 'Blockquote', { mode: 'HORIZONTAL', fillWidth: true, padding: [4, 0, 4, 12], gap: 12 })
        const bar = figma.createRectangle()
        quote.appendChild(bar)
        bar.name = 'Accent rule'
        bar.resize(2, 36)
        bar.fills = [paint(t.border)]
        text(quote, { value: '“After all,” he said, “everyone enjoys a good joke, so it’s only fair that they should pay for the privilege.”', size: 13, color: t.fg, fillWidth: true })
      }
      return true
    }

    case 'signup-block': {
      outline(root, t.border)
      headingNode(root, t, label || 'Create an account', 'Enter your information to create an account.')
      const names = box(root, 'Name row', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      fieldNode(names, t, 'First name', 'Max')
      fieldNode(names, t, 'Last name', 'Robinson')
      fieldNode(root, t, 'Email', 'm@example.com')
      fieldNode(root, t, 'Password', '••••••••')
      buttonNode(root, t, 'Create an account', { style: 'primary', fillWidth: true })
      if (v !== 'Compact') buttonNode(root, t, 'Sign up with GitHub', { style: 'outline', fillWidth: true })
      return true
    }

    case 'sidebar-layout': {
      outline(root, t.border)
      const shell = box(root, 'App shell', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, counterAlign: 'MIN' })
      const nav = box(shell, 'Sidebar', { mode: 'VERTICAL', w: 132, padding: 10, gap: 6, fill: t.surface, radius: 8 })
      text(nav, { value: 'Workspace', size: 12, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      ;['Home', 'Components', 'Tokens', 'Settings'].forEach((s, idx) => {
        const item = box(nav, s, { mode: 'HORIZONTAL', fillWidth: true, padding: [5, 8], fill: idx === 1 ? t.bg : undefined, radius: 5 })
        text(item, { value: s, size: 12, color: idx === 1 ? t.fg : t.muted, fillWidth: true })
      })
      const main = box(shell, 'Main content', { mode: 'VERTICAL', fillWidth: true, gap: 10 })
      text(main, { value: label || 'Components', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const card = box(main, 'Content card', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 8 })
      text(card, { value: '89 editable components', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      text(card, { value: 'Resize this shell frame to watch the main pane adapt fluidly.', size: 12, color: t.muted, fillWidth: true })
      return true
    }

    default:
      return false
  }
}
