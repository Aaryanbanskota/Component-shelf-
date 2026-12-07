import { InsertParams } from '../../catalog/types'
import {
  ThemeTokens,
  badgeNode,
  box,
  buttonNode,
  headingNode,
  line,
  outline,
  paint,
  text,
  toggleRow,
} from '../figma-helpers'

export function buildChanhDai(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const v = p.variant

  switch (p.item) {
    case 'bookshelf': {
      outline(root, t.border)
      headingNode(root, t, label || 'Bookshelf', 'Curated design & engineering reading list.', 18)
      const shelf = box(root, 'Shelf row', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 8,
        counterAlign: 'MAX',
        wrap: true,
      })

      const books = [
        { title: 'The Design of Everyday Things', author: 'Don Norman', spine: '#18181b', accent: '#fafafa' },
        { title: 'Refactoring UI', author: 'Adam Wathan', spine: '#0f172a', accent: '#38bdf8' },
        { title: 'Grid Systems', author: 'Josef Müller-Brockmann', spine: '#b91c1c', accent: '#fef2f2' },
        { title: 'Making Software', author: 'Dan Hollick', spine: '#065f46', accent: '#ecfdf5' },
        { title: 'Thinking with Type', author: 'Ellen Lupton', spine: '#374151', accent: '#f9fafb' },
      ]

      books.forEach((b, idx) => {
        if (idx === 0 && v !== 'Spines Row') {
          const cover = box(shelf, `Open cover / ${b.title}`, {
            mode: 'VERTICAL',
            w: 112,
            h: 152,
            padding: 12,
            gap: 6,
            fill: b.spine,
            radius: 6,
            align: 'SPACE_BETWEEN',
          })
          text(cover, { value: b.title, size: 12, color: b.accent, weight: 'Semi Bold', fillWidth: true })
          text(cover, { value: b.author, size: 10, color: b.accent, fillWidth: true })
        } else {
          const spine = box(shelf, `Spine / ${b.title}`, {
            mode: 'VERTICAL',
            w: 32,
            h: 138,
            padding: [10, 4],
            fill: b.spine,
            radius: 4,
            align: 'CENTER',
            counterAlign: 'CENTER',
          })
          text(spine, { value: b.title.slice(0, 12), size: 9, color: b.accent, weight: 'Medium', align: 'CENTER' })
        }
      })

      if (v !== 'Spines Row') {
        const meta = box(root, 'Active book metadata', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: 12,
          gap: 10,
          fill: t.surface,
          radius: 8,
          align: 'SPACE_BETWEEN',
          counterAlign: 'CENTER',
        })
        const info = box(meta, 'Copy', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
        text(info, { value: 'The Design of Everyday Things', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(info, { value: 'Don Norman · Revised Edition', size: 12, color: t.muted, fillWidth: true })
        badgeNode(meta, t, 'Reading', 'Outline')
      }
      return true
    }

    case 'apple-carousel': {
      const isDark = v !== 'Light Feature'
      const cardFill = isDark ? '#18181b' : '#f4f4f5'
      const cardText = isDark ? '#fafafa' : '#09090b'
      const cardMuted = isDark ? '#a1a1aa' : '#52525b'

      const card = box(root, 'Featured card', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 22,
        gap: 10,
        fill: cardFill,
        radius: 20,
      })
      text(card, { value: 'PERFORMANCE', size: 11, color: cardMuted, weight: 'Semi Bold', fillWidth: true })
      text(card, { value: label || 'Blazing fast components built for modern teams.', size: 20, color: cardText, weight: 'Semi Bold', fillWidth: true })
      const previewBox = box(card, 'Visual stage', { mode: 'VERTICAL', fillWidth: true, h: 88, fill: isDark ? '#27272a' : '#e4e4e7', radius: 12, align: 'CENTER', counterAlign: 'CENTER' })
      text(previewBox, { value: '✦  Apple-style showcase slot', size: 12, color: cardMuted })

      const ctrl = box(root, 'Carousel controls', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const dots = box(ctrl, 'Dots', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      ;[true, false, false].forEach((act) => {
        const d = figma.createRectangle()
        dots.appendChild(d)
        d.name = act ? 'Active dot' : 'Dot'
        d.resize(act ? 20 : 6, 6)
        d.cornerRadius = 99
        d.fills = [paint(act ? t.fg : t.border)]
      })
      const arrows = box(ctrl, 'Arrows', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      buttonNode(arrows, t, '‹', { style: 'outline', hugWidth: true, size: 'sm' })
      buttonNode(arrows, t, '›', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'code-block-command': {
      const card = box(root, 'Command block', { mode: 'VERTICAL', fillWidth: true, gap: 0, fill: t.surface, stroke: t.border, radius: 8, clips: true })
      const hdr = box(card, 'Managers', { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 12], fill: t.bg, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const tabs = box(hdr, 'Tabs', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      ;['pnpm', 'npm', 'yarn', 'bun'].forEach((pm) => {
        const active = (v || 'pnpm') === pm
        const pill = box(tabs, pm, { mode: 'HORIZONTAL', hugWidth: true, padding: [3, 8], fill: active ? t.surface : undefined, radius: 5 })
        text(pill, { value: pm, size: 12, color: active ? t.fg : t.muted, weight: active ? 'Medium' : 'Regular' })
      })
      badgeNode(hdr, t, 'Copy', 'Outline')
      line(card, t.border)
      const cmd = box(card, 'Command line', { mode: 'HORIZONTAL', fillWidth: true, padding: 12 })
      const prefix = v === 'npm' ? 'npx' : v === 'bun' ? 'bunx --bun' : 'pnpm dlx'
      text(cmd, { value: label || `${prefix} shadcn@latest add @ncdai/bookshelf`, size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
      return true
    }

    case 'copy-button': {
      const row = box(root, 'Copy button row', { mode: 'HORIZONTAL', fillWidth: true })
      buttonNode(row, t, label || '⧉  Copy snippet', { style: v === 'Ghost' ? 'ghost' : 'outline', hugWidth: true })
      return true
    }

    case 'consent-manager': {
      outline(root, t.border)
      headingNode(root, t, label || 'Cookie preferences', 'Manage your privacy and analytics settings.', 18)
      if (v !== 'Minimal Banner') {
        toggleRow(root, t, 'Essential cookies', true, 'Required for core site navigation.')
        line(root, t.border)
        toggleRow(root, t, 'Analytics', true, 'Anonymous usage insights.')
        line(root, t.border)
        toggleRow(root, t, 'Marketing', false, 'Personalized announcements.')
      }
      const actions = box(root, 'Consent actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      buttonNode(actions, t, 'Reject optional', { style: 'outline', fillWidth: true })
      buttonNode(actions, t, 'Accept all', { style: 'primary', fillWidth: true })
      return true
    }

    case 'github-contributions': {
      outline(root, t.border)
      const hdr = box(root, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || '1,248 contributions in the last year', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      badgeNode(hdr, t, 'Less ■■■■ More', 'Secondary')

      const weeks = v === '24-Week Wide' ? 20 : 14
      const grid = box(root, 'Contribution grid', { mode: 'HORIZONTAL', fillWidth: true, gap: 3 })
      const shades = t.dark ? ['#18181b', '#14532d', '#15803d', '#22c55e', '#4ade80'] : ['#f4f4f5', '#bbf7d0', '#86efac', '#22c55e', '#15803d']
      for (let w = 0; w < weeks; w++) {
        const col = box(grid, `Week ${w + 1}`, { mode: 'VERTICAL', fillWidth: true, gap: 3 })
        for (let d = 0; d < 7; d++) {
          const cell = figma.createRectangle()
          col.appendChild(cell)
          cell.name = `Day ${d}`
          cell.resize(12, 12)
          cell.layoutSizingHorizontal = 'FILL'
          cell.cornerRadius = 2
          const level = (w * 3 + d * 5) % 5
          cell.fills = [paint(shades[level])]
        }
      }
      return true
    }

    case 'github-stars': {
      const row = box(root, 'Stars row', { mode: 'HORIZONTAL', fillWidth: true })
      const pill = box(row, 'GitHub stars', { mode: 'HORIZONTAL', hugWidth: true, padding: [7, 12], gap: 8, fill: t.bg, stroke: t.border, radius: 99 })
      text(pill, { value: '★', size: 13, color: t.fg })
      text(pill, { value: label || (v === 'With Repo Name' ? 'ui / components' : 'Star'), size: 13, color: t.fg, weight: 'Medium' })
      line(pill, t.border, 16, true)
      text(pill, { value: '4.2k', size: 12, color: t.muted, weight: 'Semi Bold' })
      return true
    }

    case 'ipod-classic': {
      const bodyFill = v === 'Graphite' ? '#27272a' : '#e4e4e7'
      const bodyText = v === 'Graphite' ? '#fafafa' : '#18181b'
      const device = box(root, 'iPod Classic', {
        mode: 'VERTICAL',
        w: 220,
        padding: 16,
        gap: 18,
        fill: bodyFill,
        stroke: t.border,
        radius: 20,
        counterAlign: 'CENTER',
      })
      const screen = box(device, 'Screen', { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 6, fill: '#0f172a', radius: 8 })
      text(screen, { value: 'Now Playing', size: 10, color: '#94a3b8', weight: 'Semi Bold', fillWidth: true })
      text(screen, { value: label || 'Midnight City', size: 13, color: '#f8fafc', weight: 'Semi Bold', fillWidth: true })
      text(screen, { value: 'M83 · Hurry Up, We’re Dreaming', size: 10, color: '#94a3b8', fillWidth: true })
      const wheel = box(device, 'Click wheel', { mode: 'VERTICAL', w: 128, h: 128, fill: v === 'Graphite' ? '#18181b' : '#ffffff', stroke: t.border, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      const center = box(wheel, 'Center button', { mode: 'HORIZONTAL', w: 44, h: 44, fill: bodyFill, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(center, { value: '▶❚❚', size: 10, color: bodyText })
      return true
    }

    case 'payment-card': {
      const obsidian = v !== 'Minimal Light'
      const cBg = obsidian ? '#09090b' : '#fafafa'
      const cFg = obsidian ? '#fafafa' : '#09090b'
      const cMuted = obsidian ? '#a1a1aa' : '#71717a'
      const card = box(root, 'Payment card', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 20,
        gap: 24,
        fill: cBg,
        stroke: t.border,
        radius: 14,
      })
      const top = box(card, 'Top', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const chip = figma.createRectangle()
      top.appendChild(chip)
      chip.name = 'EMV Chip'
      chip.resize(34, 24)
      chip.cornerRadius = 5
      chip.fills = [paint('#d4d4d8')]
      text(top, { value: 'VISA', size: 15, color: cFg, weight: 'Semi Bold' })
      text(card, { value: '••••  ••••  ••••  4242', size: 18, color: cFg, weight: 'Medium', fillWidth: true })
      const bot = box(card, 'Holder row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(bot, { value: label || 'ALEX MORGAN', size: 12, color: cMuted, weight: 'Medium' })
      text(bot, { value: '12/29', size: 12, color: cMuted, weight: 'Medium' })
      return true
    }

    case 'pull-quote': {
      const row = box(root, 'Pull quote', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [8, 12],
        gap: 14,
        align: v === 'Centered' ? 'CENTER' : 'MIN',
      })
      if (v !== 'Centered') {
        const bar = figma.createRectangle()
        row.appendChild(bar)
        bar.name = 'Accent line'
        bar.resize(3, 64)
        bar.cornerRadius = 99
        bar.fills = [paint(t.fg)]
      }
      const copy = box(row, 'Quote copy', { mode: 'VERTICAL', fillWidth: true, gap: 6 })
      text(copy, {
        value: label || '“Simplicity is about subtracting the obvious and adding the meaningful.”',
        size: 16,
        color: t.fg,
        weight: 'Medium',
        align: v === 'Centered' ? 'CENTER' : 'LEFT',
        fillWidth: true,
      })
      text(copy, {
        value: '— John Maeda, The Laws of Simplicity',
        size: 12,
        color: t.muted,
        align: v === 'Centered' ? 'CENTER' : 'LEFT',
        fillWidth: true,
      })
      return true
    }

    case 'slide-to-unlock': {
      const unlocked = v === 'Unlocked'
      const track = box(root, 'Slide track', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: 4,
        gap: 12,
        fill: unlocked ? t.successBg : t.surface,
        stroke: unlocked ? t.success : t.border,
        radius: 99,
        align: unlocked ? 'MAX' : 'MIN',
        counterAlign: 'CENTER',
      })
      if (unlocked) {
        text(track, { value: label || 'Unlocked ✓', size: 13, color: t.success, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      }
      const knob = box(track, 'Knob', { mode: 'HORIZONTAL', w: 38, h: 38, fill: t.bg, stroke: t.border, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(knob, { value: unlocked ? '✓' : '→', size: 15, color: unlocked ? t.success : t.fg, weight: 'Semi Bold' })
      if (!unlocked) {
        text(track, { value: label || 'Slide to unlock', size: 13, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
      }
      return true
    }

    case 'status-button': {
      const stateText =
        v === 'Loading'
          ? '◌  Deploying…'
          : v === 'Error'
            ? '✕  Deploy failed'
            : v === 'Idle'
              ? 'Deploy changes'
              : '✓  Deployed'
      const style = v === 'Error' ? 'destructive' : v === 'Idle' ? 'primary' : 'outline'
      buttonNode(root, t, label || stateText, { style, fillWidth: true })
      return true
    }

    case 'testimonial': {
      outline(root, t.border)
      const hdr = box(root, 'Author', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      const av = box(hdr, 'Avatar', { mode: 'HORIZONTAL', w: 38, h: 38, fill: t.surface, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: 'SL', size: 12, color: t.fg, weight: 'Semi Bold' })
      const meta = box(hdr, 'Meta', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
      text(meta, { value: 'Samira Lin  ✓', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(meta, { value: '@samiralin · Staff Designer', size: 12, color: t.muted, fillWidth: true })
      text(root, {
        value: label || '“Having editable Figma components synced with our UI tokens saved our design team hours every week.”',
        size: 14,
        color: t.fg,
        fillWidth: true,
      })
      return true
    }

    case 'testimonials-marquee': {
      const mode = v === 'Stacked' ? 'VERTICAL' : 'HORIZONTAL'
      const wrap = box(root, 'Marquee strip', { mode, fillWidth: true, gap: 10 })
      ;[
        ['Samira L.', '“Clean Auto Layout out of the box.”'],
        ['Devon K.', '“Seamless light and dark tokens.”'],
      ].forEach(([author, quote]) => {
        const card = box(wrap, author, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 10 })
        text(card, { value: quote, size: 13, color: t.fg, fillWidth: true })
        text(card, { value: author, size: 11, color: t.muted, weight: 'Medium', fillWidth: true })
      })
      return true
    }

    case 'theme-switcher': {
      const active = v || 'System'
      const row = box(root, 'Theme switcher', { mode: 'HORIZONTAL', hugWidth: true, padding: 4, gap: 4, fill: t.surface, stroke: t.border, radius: 99 })
      ;[
        ['System', '◐'],
        ['Light', '☀'],
        ['Dark', '☾'],
      ].forEach(([modeName, icon]) => {
        const pill = box(row, modeName, { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], gap: 5, fill: active === modeName ? t.bg : undefined, radius: 99 })
        text(pill, { value: `${icon} ${modeName}`, size: 12, color: active === modeName ? t.fg : t.muted, weight: active === modeName ? 'Medium' : 'Regular' })
      })
      return true
    }

    case 'work-experience': {
      outline(root, t.border)
      const hdr = box(root, 'Role header', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      const titleCol = box(hdr, 'Role', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
      text(titleCol, { value: label || 'Senior Design Engineer', size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(titleCol, { value: 'Studio Craft · Full-time', size: 13, color: t.muted, fillWidth: true })
      badgeNode(hdr, t, '2024 – Present', 'Secondary')
      if (v !== 'Summary') {
        text(root, { value: '• Architected a 90-component design system in Figma and React.', size: 13, color: t.fg, fillWidth: true })
        text(root, { value: '• Improved component resize fidelity with strict Auto Layout tokens.', size: 13, color: t.fg, fillWidth: true })
        const tags = box(root, 'Stack tags', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
        ;['TypeScript', 'Figma API', 'React', 'Tailwind'].forEach((s) => badgeNode(tags, t, s, 'Outline'))
      }
      return true
    }

    case 'share-menu': {
      buttonNode(root, t, label || '↗  Share component', { style: 'outline', hugWidth: true })
      if (v !== 'Button Only') {
        const menu = box(root, 'Share popover', { mode: 'VERTICAL', fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 })
        ;['Copy link', 'Share on X', 'Share on LinkedIn', 'Send via email'].forEach((act) => {
          const r = box(menu, act, { mode: 'HORIZONTAL', fillWidth: true, padding: [7, 10] })
          text(r, { value: act, size: 13, color: t.fg, fillWidth: true })
        })
      }
      return true
    }

    case 'toc-minimap': {
      outline(root, t.border)
      text(root, { value: label || 'On this page', size: 12, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      ;['Overview', 'Installation', 'Responsive tokens', 'Examples', 'API reference'].forEach((sec, i) => {
        const row = box(root, sec, { mode: 'HORIZONTAL', fillWidth: true, padding: [3, 0, 3, i === 2 ? 8 : 0], gap: 8, counterAlign: 'CENTER' })
        const indicator = figma.createRectangle()
        row.appendChild(indicator)
        indicator.name = 'Indicator'
        indicator.resize(i === 1 ? 14 : 8, 2)
        indicator.fills = [paint(i === 1 ? t.fg : t.border)]
        if (v !== 'Minimap Bars') {
          text(row, { value: sec, size: 12, color: i === 1 ? t.fg : t.muted, weight: i === 1 ? 'Medium' : 'Regular', fillWidth: true })
        }
      })
      return true
    }

    case 'swipe-actions': {
      const row = box(root, 'Swipe actions row', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 12],
        gap: 10,
        fill: t.bg,
        stroke: t.border,
        radius: 12,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      const content = box(row, 'Item copy', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
      text(content, { value: label || 'Design review meeting', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      text(content, { value: 'Tomorrow at 10:00 AM', size: 11, color: t.muted, fillWidth: true })
      if (v !== 'Closed') {
        const actions = box(row, 'Action pills', { mode: 'HORIZONTAL', hugWidth: true, gap: 6, counterAlign: 'CENTER' })
        const editPill = box(actions, 'Edit', {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [6, 10],
          fill: t.surface,
          radius: 8,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(editPill, { value: '✎ Edit', size: 11, color: t.fg, weight: 'Medium' })
        const delPill = box(actions, 'Delete', {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [6, 10],
          fill: t.dark ? '#450a0a' : '#fee2e2',
          radius: 8,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(delPill, { value: '✕ Delete', size: 11, color: t.destructive, weight: 'Medium' })
      }
      return true
    }

    case 'react-wheel-picker': {
      outline(root, t.border)
      const opts = v === 'Time / Unit' ? ['08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] : ['React', 'Vue', 'Next.js', 'Svelte', 'Astro']
      opts.forEach((opt, idx) => {
        const active = idx === 2
        const row = box(root, opt, { mode: 'HORIZONTAL', fillWidth: true, padding: [8, 12], fill: active ? t.surface : undefined, radius: 6, align: 'CENTER' })
        text(row, { value: active && label ? label : opt, size: active ? 15 : 13, color: active ? t.fg : t.muted, weight: active ? 'Semi Bold' : 'Regular', align: 'CENTER', fillWidth: true })
      })
      return true
    }

    case 'lightbox': {
      outline(root, t.border)
      const hdr = box(root, 'Topbar', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || 'Preview · 1 / 4', size: 12, color: t.muted, weight: 'Medium', fillWidth: true })
      text(hdr, { value: '✕', size: 13, color: t.muted })
      const stage = box(root, 'Image stage', { mode: 'VERTICAL', fillWidth: true, h: 150, fill: t.surface, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(stage, { value: '◫  High-resolution media slot', size: 13, color: t.muted })
      const foot = box(root, 'Caption', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(foot, { value: 'Component architecture preview', size: 12, color: t.fg, fillWidth: true })
      buttonNode(foot, t, 'Next ›', { style: 'outline', hugWidth: true, size: 'sm' })
      return true
    }

    case 'line-nav': {
      const bar = box(root, 'Line nav', { mode: 'HORIZONTAL', fillWidth: true, gap: 18, wrap: true })
      const items = v === '5 Items' ? ['Overview', 'Components', 'Blocks', 'Themes', 'Docs'] : ['Overview', 'Components', 'Blocks', 'Docs']
      items.forEach((item, idx) => {
        const col = box(bar, item, { mode: 'VERTICAL', hugWidth: true, padding: [4, 0], gap: 6 })
        text(col, { value: item, size: 13, color: idx === 1 ? t.fg : t.muted, weight: idx === 1 ? 'Semi Bold' : 'Medium' })
        if (idx === 1) line(col, t.fg, 60)
      })
      line(root, t.border)
      return true
    }

    case 'glow-card-grid': {
      const cards = [
        ['Responsive', 'Fill & Hug Auto Layout out of the box.'],
        ['Themeable', 'Switch Light and Dark palettes in one click.'],
        ['Modular', 'Designed to scale beyond 300 components.'],
        ['Editable', 'Pure local Figma frames, never flat images.'],
      ]
      if (v === 'Single Column') {
        cards.forEach(([title, desc]) => {
          const c = box(root, title, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 4, fill: t.bg, stroke: t.border, radius: 10 })
          text(c, { value: title, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
          text(c, { value: desc, size: 12, color: t.muted, fillWidth: true })
        })
      } else {
        for (let i = 0; i < cards.length; i += 2) {
          const row = box(root, `Row ${i / 2 + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
          cards.slice(i, i + 2).forEach(([title, desc], j) => {
            const c = box(row, title, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 4, fill: t.bg, stroke: i === 0 && j === 0 ? t.fg : t.border, radius: 10 })
            text(c, { value: title, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
            text(c, { value: desc, size: 12, color: t.muted, fillWidth: true })
          })
        }
      }
      return true
    }

    case 'timescale': {
      outline(root, t.border)
      text(root, { value: label || (v === 'Hours' ? '14:00 UTC' : '2026'), size: 16, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      const ruler = box(root, 'Ruler ticks', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, align: 'SPACE_BETWEEN', counterAlign: 'MAX' })
      const ticks = v === 'Hours' ? ['10:00', '12:00', '14:00', '16:00', '18:00'] : ['2022', '2023', '2024', '2025', '2026']
      ticks.forEach((tk, idx) => {
        const col = box(ruler, tk, { mode: 'VERTICAL', fillWidth: true, gap: 4, counterAlign: 'CENTER' })
        const bar = figma.createRectangle()
        col.appendChild(bar)
        bar.name = 'Tick'
        bar.resize(idx === 2 ? 3 : 1, idx === 2 ? 22 : 12)
        bar.fills = [paint(idx === 2 ? t.fg : t.border)]
        text(col, { value: tk, size: 10, color: idx === 2 ? t.fg : t.muted, weight: idx === 2 ? 'Semi Bold' : 'Regular', align: 'CENTER', fillWidth: true })
      })
      return true
    }

    case 'carbon-ads': {
      const card = box(root, 'Sponsored card', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, gap: 12, fill: t.surfaceHover, stroke: t.border, radius: 8, counterAlign: 'CENTER' })
      const thumb = box(card, 'Thumb', { mode: 'HORIZONTAL', w: 68, h: 52, fill: t.surface, stroke: t.border, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
      text(thumb, { value: 'AD', size: 11, color: t.muted, weight: 'Semi Bold' })
      const copy = box(card, 'Copy', { mode: 'VERTICAL', fillWidth: true, gap: 3 })
      text(copy, { value: label || 'Build faster with modern component primitives.', size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
      text(copy, { value: 'Sponsored placement', size: 10, color: t.muted, fillWidth: true })
      return true
    }

    default:
      return false
  }
}
