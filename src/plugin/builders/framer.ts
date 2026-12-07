import { InsertParams } from '../../catalog/types'
import {
  ThemeTokens,
  badgeNode,
  box,
  buttonNode,
  checkRow,
  headingNode,
  line,
  outline,
  paint,
  text,
} from '../figma-helpers'

export function buildFramer(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const v = p.variant

  switch (p.item) {
    case 'glass-button': {
      const darkGlass = v === 'Frosted Dark'
      const irid = v === 'Iridescent Pill'
      const stage = box(root, 'Glass backdrop', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: 12,
        fill: darkGlass ? '#0f172a' : irid ? '#312e81' : '#e0e7ff',
        radius: 14,
      })
      const btn = box(stage, 'Glass button', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: [10, 18],
        gap: 8,
        fill: darkGlass ? '#ffffff' : irid ? '#c4b5fd' : '#ffffff',
        fillOpacity: darkGlass ? 0.14 : irid ? 0.28 : 0.62,
        stroke: '#ffffff',
        radius: irid ? 99 : 10,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(btn, {
        value: `✦  ${label || 'Get started'}`,
        size: 13,
        color: darkGlass || irid ? '#ffffff' : '#09090b',
        weight: 'Semi Bold',
      })
      return true
    }

    case 'cartoon-button': {
      const bgHex =
        v === 'Sky Blue' ? '#38bdf8' : v === 'Coral Pink' ? '#fb7185' : '#facc15'
      const holder = box(root, 'Cartoon 3D button', {
        mode: 'VERTICAL',
        hugWidth: true,
        padding: [0, 4, 4, 0],
        gap: 0,
      })
      const face = box(holder, 'Button face', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: [10, 18],
        gap: 8,
        fill: bgHex,
        stroke: '#09090b',
        radius: 10,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      face.strokeWeight = 2
      text(face, { value: `${label || 'Let’s go!'} →`, size: 14, color: '#09090b', weight: 'Semi Bold' })
      const shadowLip = figma.createRectangle()
      holder.appendChild(shadowLip)
      shadowLip.name = '3D offset base'
      shadowLip.resize(120, 4)
      shadowLip.layoutSizingHorizontal = 'FILL'
      shadowLip.cornerRadius = 4
      shadowLip.fills = [paint('#09090b')]
      return true
    }

    case 'gradient-button': {
      const fillHex =
        v === 'Emerald' ? '#059669' : v === 'Mono Pill' ? t.fg : '#4f46e5'
      const txtHex = v === 'Mono Pill' ? t.inverse : '#ffffff'
      const btn = box(root, 'Gradient CTA', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: [10, 20],
        gap: 8,
        fill: fillHex,
        radius: 99,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(btn, { value: `✦  ${label || 'Start free trial'}  →`, size: 13, color: txtHex, weight: 'Semi Bold' })
      return true
    }

    case 'notifications-popover': {
      const card = box(root, 'Notifications popover', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 14,
        gap: 10,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || 'Notifications', size: 14, color: t.fg, weight: 'Semi Bold' })
      text(hdr, { value: 'Mark all read', size: 11, color: t.blue, weight: 'Medium' })
      line(card, t.border)
      ;[
        ['New component added: Bookshelf', '2m ago', v !== 'All Read'],
        ['Design tokens synced to Light/Dark', '1h ago', v !== 'All Read'],
        ['Welcome to Component shelf v2', '1d ago', false],
      ].forEach(([msg, time, unread]) => {
        const row = box(card, String(msg), { mode: 'HORIZONTAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
        const dot = figma.createEllipse()
        row.appendChild(dot)
        dot.name = 'Unread dot'
        dot.resize(7, 7)
        dot.fills = [paint(unread ? t.blue : t.border)]
        text(row, { value: String(msg), size: 12, color: t.fg, weight: unread ? 'Medium' : 'Regular', fillWidth: true })
        text(row, { value: String(time), size: 11, color: t.muted })
      })
      return true
    }

    case 'floating-dock': {
      const dock = box(root, 'Floating dock', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: 8,
        gap: 8,
        fill: v === 'Solid Pill' ? t.bg : t.surface,
        stroke: t.border,
        radius: 16,
        counterAlign: 'CENTER',
      })
      ;['⌂', '⌕', '❖', '◫', '⚙'].forEach((ic, idx) => {
        const tile = box(dock, `App ${idx + 1}`, {
          mode: 'VERTICAL',
          w: 38,
          h: 38,
          gap: 2,
          fill: idx === 2 ? t.fg : t.bg,
          stroke: idx === 2 ? undefined : t.border,
          radius: 10,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(tile, { value: ic, size: 15, color: idx === 2 ? t.inverse : t.fg })
      })
      return true
    }

    case 'user-menu': {
      const card = box(root, 'User menu', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 8,
        gap: 4,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      const trig = box(card, 'User row', { mode: 'HORIZONTAL', fillWidth: true, padding: [6, 8], gap: 10, counterAlign: 'CENTER' })
      const av = box(trig, 'Avatar', { mode: 'HORIZONTAL', w: 32, h: 32, fill: t.surface, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: 'AM', size: 11, color: t.fg, weight: 'Semi Bold' })
      const meta = box(trig, 'Info', { mode: 'VERTICAL', fillWidth: true, gap: 1 })
      text(meta, { value: label || 'Alex Morgan', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(meta, { value: 'alex@studio.dev', size: 11, color: t.muted, fillWidth: true })
      badgeNode(trig, t, 'Pro', 'Secondary')
      if (v !== 'Compact Trigger') {
        line(card, t.border)
        ;['Account settings', 'Team billing', 'Keyboard shortcuts', 'Log out'].forEach((item) => {
          const r = box(card, item, { mode: 'HORIZONTAL', fillWidth: true, padding: [6, 8], radius: 6 })
          text(r, { value: item, size: 12, color: item === 'Log out' ? t.destructive : t.fg, fillWidth: true })
        })
      }
      return true
    }

    case 'kanban-card': {
      const card = box(root, 'Kanban card', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 14,
        gap: 10,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
      })
      const top = box(card, 'Top badges', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      badgeNode(top, t, v === 'Completed' ? 'Done' : 'High priority', v === 'Completed' ? 'Secondary' : 'Destructive')
      text(top, { value: 'DES-142', size: 11, color: t.muted, weight: 'Medium' })
      checkRow(card, t, label || 'Ship responsive Auto Layout variants for all buttons', { checked: v === 'Completed' })
      const foot = box(card, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(foot, { value: '✓ 4/5 subtasks · Dec 8', size: 11, color: t.muted, fillWidth: true })
      const av = box(foot, 'Assignee', { mode: 'HORIZONTAL', w: 24, h: 24, fill: t.surface, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
      text(av, { value: 'SL', size: 10, color: t.fg, weight: 'Semi Bold' })
      return true
    }

    case 'editor-toolbar': {
      const bar = box(root, 'Editor toolbar', {
        mode: 'HORIZONTAL',
        hugWidth: true,
        padding: 6,
        gap: 4,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
        wrap: true,
        counterAlign: 'CENTER',
      })
      const items = v === 'Compact' ? ['B', 'I', 'U', '</>', '🔗'] : ['H1 ⌄', 'B', 'I', 'U', '</>', '• List', '🔗']
      items.forEach((it, i) => {
        const b = box(bar, it, {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [5, 8],
          fill: i === 1 ? t.surface : undefined,
          radius: 5,
        })
        text(b, { value: it, size: 12, color: t.fg, weight: i === 1 ? 'Semi Bold' : 'Medium' })
      })
      return true
    }

    case 'error-404': {
      outline(root, t.border)
      const stack = box(root, '404 Center', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 10, counterAlign: 'CENTER' })
      badgeNode(stack, t, '404 · Page not found', 'Secondary')
      text(stack, { value: label || 'We couldn’t find that page', size: 22, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      if (v !== 'Minimal') {
        text(stack, { value: 'The link may be broken or the page may have moved.', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
      }
      const row = box(stack, 'Actions', { mode: 'HORIZONTAL', hugWidth: true, gap: 8 })
      buttonNode(row, t, 'Go home', { style: 'primary', hugWidth: true })
      buttonNode(row, t, 'Support', { style: 'outline', hugWidth: true })
      return true
    }

    // Free Framer Marketplace Templates
    case 'framer-saas-kit': {
      outline(root, t.border)
      const nav = box(root, 'Top nav', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(nav, { value: '❖ Acme SaaS', size: 14, color: t.fg, weight: 'Semi Bold' })
      buttonNode(nav, t, 'Start free', { style: 'primary', hugWidth: true, size: 'sm' })
      line(root, t.border)
      const hero = box(root, 'Hero', { mode: 'VERTICAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      badgeNode(hero, t, 'Framer Free SaaS Kit', 'Secondary')
      text(hero, { value: label || 'Ship products faster with modular blocks', size: 22, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(hero, { value: 'Clean sections, responsive grids, and dark/light tokens.', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
      const ctas = box(hero, 'CTAs', { mode: 'HORIZONTAL', hugWidth: true, gap: 8 })
      buttonNode(ctas, t, 'Get template', { style: 'primary', hugWidth: true })
      buttonNode(ctas, t, 'Live demo', { style: 'outline', hugWidth: true })
      if (v !== 'Hero + Features') {
        const dashMock = box(root, 'Dashboard frame', { mode: 'VERTICAL', fillWidth: true, h: 96, padding: 14, fill: t.surface, stroke: t.border, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
        text(dashMock, { value: '◫  App Dashboard Preview Slot', size: 12, color: t.muted })
      }
      const grid = box(root, 'Feature trio', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      ;['Fast Setup', 'Auto Layout', 'CMS Ready'].forEach((fTitle) => {
        const c = box(grid, fTitle, { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 4, fill: t.surfaceHover, stroke: t.border, radius: 8 })
        text(c, { value: fTitle, size: 12, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(c, { value: 'Editable block', size: 11, color: t.muted, fillWidth: true })
      })
      return true
    }

    case 'framer-ai-dark': {
      const darkBg = v === 'Midnight Violet' ? '#0f0720' : '#09090b'
      const accent = v === 'Midnight Violet' ? '#a78bfa' : '#38bdf8'
      root.fills = [paint(darkBg)]
      outline(root, '#27272a')
      const stack = box(root, 'AI Hero', { mode: 'VERTICAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
      const pill = box(stack, 'AI Badge', { mode: 'HORIZONTAL', hugWidth: true, padding: [4, 10], fill: '#18181b', stroke: '#3f3f46', radius: 99 })
      text(pill, { value: '✦  Maya AI · Private Beta', size: 11, color: accent, weight: 'Medium' })
      text(stack, { value: label || 'Automate complex design workflows with AI', size: 22, color: '#fafafa', weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(stack, { value: 'Built for product teams shipping high-craft software.', size: 13, color: '#a1a1aa', align: 'CENTER', fillWidth: true })
      const form = box(stack, 'Waitlist row', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      const inp = box(form, 'Email', { mode: 'HORIZONTAL', fillWidth: true, padding: [9, 12], fill: '#18181b', stroke: '#3f3f46', radius: 8 })
      text(inp, { value: 'founder@startup.ai', size: 12, color: '#71717a', fillWidth: true })
      const cta = box(form, 'Join', { mode: 'HORIZONTAL', hugWidth: true, padding: [9, 16], fill: '#fafafa', radius: 8 })
      text(cta, { value: 'Join waitlist', size: 12, color: '#09090b', weight: 'Semi Bold' })
      return true
    }

    case 'framer-b2b-agency': {
      outline(root, t.border)
      headingNode(root, t, label || 'Built for high-velocity B2B teams', 'Measurable conversion gains with modern SaaS architecture.', 20)
      const kpis = box(root, 'KPI strip', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      ;[
        ['99.9%', 'Uptime SLA'],
        ['10x', 'Faster handoff'],
        ['24/7', 'Global edge'],
      ].forEach(([val, sub]) => {
        const c = box(kpis, sub, { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 2, fill: t.surface, radius: 8 })
        text(c, { value: val, size: 18, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(c, { value: sub, size: 11, color: t.muted, fillWidth: true })
      })
      if (v !== 'Compact') {
        const tiers = box(root, '2-tier pricing', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
        ;[
          ['Growth', '$49/mo', false],
          ['Scale', '$149/mo', true],
        ].forEach(([name, price, hl]) => {
          const card = box(tiers, String(name), { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: hl ? t.fg : t.border, radius: 8 })
          text(card, { value: String(name), size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
          text(card, { value: String(price), size: 18, color: t.fg, weight: 'Semi Bold', fillWidth: true })
          buttonNode(card, t, 'Book demo', { style: hl ? 'primary' : 'outline', fillWidth: true, size: 'sm' })
        })
      }
      return true
    }

    case 'framer-mobile-app': {
      outline(root, t.border)
      const split = box(root, 'App showcase', { mode: v === 'Stacked' ? 'VERTICAL' : 'HORIZONTAL', fillWidth: true, gap: 14, counterAlign: 'CENTER' })
      const left = box(split, 'Copy', { mode: 'VERTICAL', fillWidth: true, gap: 10 })
      badgeNode(left, t, 'iOS & Android', 'Secondary')
      text(left, { value: label || 'Your daily workspace in your pocket', size: 20, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(left, { value: 'Instant sync, offline mode, and clean native gestures.', size: 12, color: t.muted, fillWidth: true })
      const btns = box(left, 'Stores', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      buttonNode(btns, t, 'App Store', { style: 'primary', hugWidth: true, size: 'sm' })
      buttonNode(btns, t, 'Play Store', { style: 'outline', hugWidth: true, size: 'sm' })
      const phone = box(split, 'Phone mockup', { mode: 'VERTICAL', w: 140, h: 210, padding: 10, gap: 8, fill: t.surface, stroke: t.fg, radius: 22, counterAlign: 'CENTER' })
      const notch = figma.createRectangle()
      phone.appendChild(notch)
      notch.name = 'Dynamic Island'
      notch.resize(44, 10)
      notch.cornerRadius = 99
      notch.fills = [paint(t.fg)]
      text(phone, { value: 'Active App', size: 12, color: t.fg, weight: 'Semi Bold' })
      const tile = box(phone, 'Card', { mode: 'VERTICAL', fillWidth: true, padding: 8, fill: t.bg, radius: 8 })
      text(tile, { value: 'Today: 8 tasks', size: 11, color: t.muted, fillWidth: true })
      return true
    }

    case 'framer-changelog': {
      outline(root, t.border)
      headingNode(root, t, label || 'Changelog', 'Latest updates, improvements, and fixes.', 18)
      const releases =
        v === 'Compact'
          ? [['v2.4.0', 'Dec 6, 2026', 'New', 'Added 16 Framer-inspired templates & button styles.']]
          : [
              ['v2.4.0', 'Dec 6, 2026', 'New', 'Added Glassmorphism, Cartoon 3D buttons, and Framer SaaS kits.'],
              ['v2.3.0', 'Nov 28, 2026', 'Improved', 'Refined shadcn/ui Auto Layout & dark mode contrast.'],
            ]
      releases.forEach(([ver, dt, tag, summary]) => {
        const card = box(root, ver, { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 6, fill: t.surfaceHover, stroke: t.border, radius: 8 })
        const hdr = box(card, 'Meta', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        text(hdr, { value: `${ver} · ${dt}`, size: 12, color: t.fg, weight: 'Semi Bold' })
        badgeNode(hdr, t, tag, tag === 'New' ? 'Default' : 'Secondary')
        text(card, { value: summary, size: 12, color: t.muted, fillWidth: true })
      })
      return true
    }

    case 'framer-waitlist': {
      outline(root, t.border)
      const card = box(root, 'Waitlist', { mode: 'VERTICAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      badgeNode(card, t, '● Launching Q1 2027', 'Secondary')
      text(card, { value: label || 'Get early access to the design kit', size: 20, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      if (v !== 'Minimal') {
        text(card, { value: 'Join 2,400+ designers & developers on the waitlist.', size: 12, color: t.muted, align: 'CENTER', fillWidth: true })
      }
      const row = box(card, 'Signup', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      const inp = box(row, 'Email', { mode: 'HORIZONTAL', fillWidth: true, padding: [9, 12], fill: t.bg, stroke: t.border, radius: 8 })
      text(inp, { value: 'you@domain.com', size: 12, color: t.muted, fillWidth: true })
      buttonNode(row, t, 'Notify me', { style: 'primary', hugWidth: true })
      return true
    }

    case 'framer-bento-portfolio': {
      outline(root, t.border)
      const row1 = box(root, 'Top bento row', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      const intro = box(row1, 'Studio intro', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 8, fill: t.surface, stroke: t.border, radius: 10 })
      badgeNode(intro, t, '● Available for work', 'Outline')
      text(intro, { value: label || 'Northstar Design Studio', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(intro, { value: 'Crafting SaaS websites & Figma systems.', size: 12, color: t.muted, fillWidth: true })
      const work = box(row1, 'Featured case', { mode: 'VERTICAL', w: 130, padding: 14, gap: 6, fill: t.fg, radius: 10, align: 'SPACE_BETWEEN' })
      text(work, { value: '2026 Case Study', size: 11, color: t.muted, fillWidth: true })
      text(work, { value: 'Fintech App ↗', size: 14, color: t.inverse, weight: 'Semi Bold', fillWidth: true })

      if (v !== 'Compact') {
        const row2 = box(root, 'Bottom bento row', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
        const stack = box(row2, 'Stack', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: t.border, radius: 10, wrap: true })
        ;['Figma', 'Framer', 'React', 'Tokens'].forEach((s) => badgeNode(stack, t, s, 'Secondary'))
        const contact = box(row2, 'Contact tile', { mode: 'VERTICAL', w: 130, padding: 12, gap: 4, fill: t.bg, stroke: t.border, radius: 10 })
        text(contact, { value: 'Say hello', size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(contact, { value: 'hi@studio.co', size: 11, color: t.muted, fillWidth: true })
      }
      return true
    }

    default:
      return false
  }
}
