import { InsertParams } from '../../catalog/types'
import {
  ThemeTokens,
  badgeNode,
  box,
  buttonNode,
  fieldNode,
  headingNode,
  line,
  outline,
  paint,
  text,
} from '../figma-helpers'

export function buildDesignKits(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const v = p.variant

  switch (p.item) {
    case 'search-bar': {
      const bar = box(root, 'Search bar', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [8, 12],
        gap: 8,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
        counterAlign: 'CENTER',
      })
      text(bar, { value: '⌕', size: 14, color: t.muted })
      text(bar, { value: label || 'Search components, templates, tokens…', size: 13, color: t.muted, fillWidth: true })
      badgeNode(bar, t, v === 'With Filter Pill' ? 'Filter ⌄' : '⌘K', 'Secondary')
      return true
    }

    case 'stepper': {
      const steps = v === '3 Steps' ? ['Details', 'Layout', 'Publish'] : ['Source', 'Customize', 'Preview', 'Insert']
      const row = box(root, 'Stepper', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
      steps.forEach((s, idx) => {
        const done = idx < 2
        const active = idx === 2
        const item = box(row, s, { mode: 'HORIZONTAL', hugWidth: true, gap: 6, counterAlign: 'CENTER' })
        const circle = box(item, `Step ${idx + 1}`, {
          mode: 'HORIZONTAL',
          w: 24,
          h: 24,
          fill: done || active ? t.fg : t.surface,
          stroke: done || active ? undefined : t.border,
          radius: 99,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(circle, { value: done ? '✓' : String(idx + 1), size: 11, color: done || active ? t.inverse : t.muted, weight: 'Semi Bold' })
        text(item, { value: idx === 0 && label ? label : s, size: 12, color: active || done ? t.fg : t.muted, weight: active ? 'Semi Bold' : 'Medium' })
        if (idx < steps.length - 1) line(row, done ? t.fg : t.border)
      })
      return true
    }

    case 'tag-input': {
      text(root, { value: label || 'Tags', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      const wrap = box(root, 'Tag input field', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: 8,
        gap: 6,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
        wrap: true,
        counterAlign: 'CENTER',
      })
      if (v !== 'Empty') {
        ;['Auto Layout ✕', 'shadcn/ui ✕', 'Responsive ✕'].forEach((tg) => badgeNode(wrap, t, tg, 'Secondary'))
      }
      text(wrap, { value: 'Add tag…', size: 13, color: t.muted })
      return true
    }

    case 'stat-card': {
      outline(root, t.border)
      const hdr = box(root, 'KPI header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(hdr, { value: label || 'Monthly recurring revenue', size: 13, color: t.muted, weight: 'Medium', fillWidth: true })
      badgeNode(hdr, t, v === 'Negative Trend' ? '↓ -2.4%' : '↑ +18.2%', 'Secondary')
      text(root, { value: '$84,920', size: 28, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const spark = box(root, 'Sparkline', { mode: 'HORIZONTAL', fillWidth: true, h: 36, gap: 4, counterAlign: 'MAX' })
      ;[14, 20, 16, 26, 22, 32, 28, 36].forEach((hVal) => {
        const bar = figma.createRectangle()
        spark.appendChild(bar)
        bar.name = 'Bar'
        bar.resize(16, v === 'Negative Trend' ? 40 - hVal : hVal)
        bar.layoutSizingHorizontal = 'FILL'
        bar.cornerRadius = 3
        bar.fills = [paint(v === 'Negative Trend' ? t.destructive : t.fg)]
      })
      return true
    }

    case 'rating': {
      const row = box(root, 'Rating row', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, counterAlign: 'CENTER' })
      const stars = box(row, 'Stars', { mode: 'HORIZONTAL', hugWidth: true, gap: 3 })
      ;[true, true, true, true, false].forEach((filled, idx) => {
        text(stars, { value: filled ? '★' : '☆', size: 18, color: filled ? t.fg : t.muted })
        if (idx === 4 && v === 'Compact Badge') {
          text(row, { value: label || '4.8 (128)', size: 12, color: t.muted, weight: 'Medium' })
        }
      })
      if (v !== 'Compact Badge') {
        text(row, { value: label || '4.8 out of 5 · 128 reviews', size: 13, color: t.muted, fillWidth: true })
      }
      return true
    }

    case 'bottom-nav': {
      const nav = box(root, 'Bottom nav bar', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 8],
        gap: 4,
        fill: t.bg,
        stroke: t.border,
        radius: 14,
      })
      const items =
        v === '5 Tabs'
          ? [
              ['⌂', 'Home'],
              ['⌕', 'Explore'],
              ['+', 'Create'],
              ['🔔', 'Alerts'],
              ['☺', 'Profile'],
            ]
          : [
              ['⌂', 'Home'],
              ['⌕', 'Search'],
              ['◫', 'Shelf'],
              ['☺', 'Profile'],
            ]
      items.forEach(([ic, title], i) => {
        const tab = box(nav, title, { mode: 'VERTICAL', fillWidth: true, gap: 2, align: 'CENTER', counterAlign: 'CENTER' })
        text(tab, { value: ic, size: 16, color: i === 0 ? t.fg : t.muted, align: 'CENTER' })
        text(tab, { value: i === 0 && label ? label : title, size: 11, color: i === 0 ? t.fg : t.muted, weight: i === 0 ? 'Semi Bold' : 'Regular', align: 'CENTER', fillWidth: true })
      })
      return true
    }

    case 'mobile-header': {
      const hdr = box(root, 'Mobile header', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 12],
        gap: 8,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(hdr, { value: '‹ Back', size: 13, color: t.fg, weight: 'Medium' })
      text(hdr, { value: label || 'Components', size: 15, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(hdr, { value: '⋯', size: 16, color: t.fg })
      return true
    }

    case 'product-card': {
      outline(root, t.border)
      const media = box(root, 'Product image', {
        mode: 'VERTICAL',
        fillWidth: true,
        h: 140,
        padding: 12,
        fill: t.surface,
        radius: 8,
        align: 'SPACE_BETWEEN',
      })
      if (v !== 'Minimal') badgeNode(media, t, '-20% OFF', 'Default')
      text(media, { value: '◫  Product visual slot', size: 12, color: t.muted, align: 'CENTER', fillWidth: true })
      text(root, { value: label || 'Studio Mechanical Keyboard', size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const priceRow = box(root, 'Price & rating', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(priceRow, { value: '$149.00', size: 16, color: t.fg, weight: 'Semi Bold' })
      text(priceRow, { value: '★ 4.9 (84)', size: 12, color: t.muted })
      buttonNode(root, t, 'Add to cart', { style: 'primary', fillWidth: true })
      return true
    }

    case 'cart-drawer': {
      outline(root, t.border)
      headingNode(root, t, label || 'Shopping cart', '2 items ready for checkout', 18)
      ;[
        ['Mechanical Keyboard', '$149.00', '1'],
        ['Desk Mat — Charcoal', '$38.00', '2'],
      ].forEach(([name, price, qty]) => {
        const row = box(root, name, { mode: 'HORIZONTAL', fillWidth: true, padding: 10, gap: 10, fill: t.surfaceHover, stroke: t.border, radius: 8, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        const copy = box(row, 'Copy', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
        text(copy, { value: name, size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
        text(copy, { value: price, size: 12, color: t.muted, fillWidth: true })
        badgeNode(row, t, `−  ${qty}  +`, 'Outline')
      })
      if (v === 'With Promo Code') fieldNode(root, t, 'Promo code', 'DESIGN20')
      line(root, t.border)
      const total = box(root, 'Subtotal', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(total, { value: 'Subtotal', size: 14, color: t.muted, weight: 'Medium' })
      text(total, { value: '$225.00', size: 16, color: t.fg, weight: 'Semi Bold' })
      buttonNode(root, t, 'Proceed to checkout', { style: 'primary', fillWidth: true })
      return true
    }

    case 'blog-card': {
      outline(root, t.border)
      const media = box(root, 'Cover image', { mode: 'VERTICAL', fillWidth: true, h: 120, fill: t.surface, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(media, { value: '◫  Article cover image', size: 12, color: t.muted })
      badgeNode(root, t, 'Design Systems', 'Secondary')
      text(root, { value: label || 'Scaling Auto Layout libraries to 300+ components', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(root, { value: 'Practical patterns for Hug, Fill, and Tokenized variants in Figma.', size: 13, color: t.muted, fillWidth: true })
      const author = box(root, 'Author', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(author, { value: 'Alex Morgan · 5 min read', size: 12, color: t.muted, fillWidth: true })
      text(author, { value: 'Read →', size: 12, color: t.fg, weight: 'Medium' })
      return true
    }

    case 'timeline': {
      outline(root, t.border)
      text(root, { value: label || 'Recent activity', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      const events = [
        ['Published v2.4 component tokens', '2m ago'],
        ['Imported 23 Tilebit & Figcomponents blocks', '18m ago'],
        ['Updated Apple Accordion Auto Layout', '1h ago'],
      ]
      events.forEach(([title, when], idx) => {
        const row = box(root, title, { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
        const dot = figma.createEllipse()
        row.appendChild(dot)
        dot.name = 'Marker'
        dot.resize(8, 8)
        dot.fills = [paint(idx === 0 ? t.fg : t.muted)]
        text(row, { value: title, size: 13, color: t.fg, weight: idx === 0 ? 'Medium' : 'Regular', fillWidth: true })
        if (v !== 'Compact') text(row, { value: when, size: 11, color: t.muted })
      })
      return true
    }

    case 'service-cards': {
      const cols = box(root, 'Services grid', { mode: v === 'Stacked' ? 'VERTICAL' : 'HORIZONTAL', fillWidth: true, gap: 10 })
      ;[
        ['✦', 'UI Systems', 'Tokenized components for web and mobile.'],
        ['⚡', 'Prototyping', 'Interactive flows ready for user testing.'],
        ['❖', 'Figma Kits', 'Clean Auto Layout libraries at any scale.'],
      ].forEach(([ic, title, desc]) => {
        const c = box(cols, title, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 10 })
        text(c, { value: ic, size: 16, color: t.fg })
        text(c, { value: title, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(c, { value: desc, size: 12, color: t.muted, fillWidth: true })
      })
      return true
    }

    case 'newsletter-box': {
      outline(root, t.border)
      headingNode(root, t, label || 'Stay in the loop', 'Get weekly component drops and design system tips.', 18)
      const row = box(root, 'Subscribe row', { mode: v === 'Centered Card' ? 'VERTICAL' : 'HORIZONTAL', fillWidth: true, gap: 8 })
      const inp = box(row, 'Email input', { mode: 'HORIZONTAL', fillWidth: true, padding: [9, 12], fill: t.bg, stroke: t.border, radius: 6 })
      text(inp, { value: 'you@company.com', size: 13, color: t.muted, fillWidth: true })
      buttonNode(row, t, 'Subscribe', { style: 'primary', fillWidth: v === 'Centered Card', hugWidth: v !== 'Centered Card' })
      return true
    }

    case 'announcement-banner': {
      const darkBar = v !== 'Subtle Surface'
      const bar = box(root, 'Announcement banner', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 14],
        gap: 10,
        fill: darkBar ? t.fg : t.surface,
        stroke: darkBar ? undefined : t.border,
        radius: 8,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(bar, {
        value: label || '✦  Component shelf v2.0 is live with 120+ Figma components  →',
        size: 12,
        color: darkBar ? t.inverse : t.fg,
        weight: 'Medium',
        fillWidth: true,
      })
      text(bar, { value: '✕', size: 12, color: darkBar ? t.inverse : t.muted })
      return true
    }

    case 'navbar-section': {
      const nav = box(root, 'Website navbar', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 14],
        gap: 12,
        fill: t.bg,
        stroke: t.border,
        radius: 10,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
        wrap: true,
      })
      text(nav, { value: label || '❖ Studio', size: 15, color: t.fg, weight: 'Semi Bold' })
      const links = box(nav, 'Links', { mode: 'HORIZONTAL', hugWidth: true, gap: 14 })
      ;['Features', 'Components', 'Pricing', 'Docs'].forEach((l) => text(links, { value: l, size: 12, color: t.muted, weight: 'Medium' }))
      const ctas = box(nav, 'CTAs', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      if (v === 'With Search') badgeNode(ctas, t, 'Search ⌘K', 'Outline')
      buttonNode(ctas, t, 'Get started', { style: 'primary', hugWidth: true, size: 'sm' })
      return true
    }

    case 'hero-section': {
      outline(root, t.border)
      const centered = v !== 'Split Media'
      if (centered) {
        const stack = box(root, 'Hero centered', { mode: 'VERTICAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
        badgeNode(stack, t, 'New release · 120+ components', 'Secondary')
        text(stack, { value: label || 'Ship cohesive Figma interfaces twice as fast', size: 26, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
        text(stack, { value: 'Editable Auto Layout components inspired by shadcn/ui, Chanh Dai, Figcomponents, Figmapaste, and Tilebit.', size: 14, color: t.muted, align: 'CENTER', fillWidth: true })
        const ctas = box(stack, 'CTAs', { mode: 'HORIZONTAL', hugWidth: true, gap: 8 })
        buttonNode(ctas, t, 'Browse library', { style: 'primary', hugWidth: true })
        buttonNode(ctas, t, 'View docs', { style: 'outline', hugWidth: true })
      } else {
        const split = box(root, 'Hero split', { mode: 'HORIZONTAL', fillWidth: true, gap: 16, counterAlign: 'CENTER' })
        const left = box(split, 'Copy', { mode: 'VERTICAL', fillWidth: true, gap: 10 })
        badgeNode(left, t, 'Design System', 'Secondary')
        text(left, { value: label || 'Build better UI in Figma', size: 22, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(left, { value: 'Responsive frames, light/dark tokens, and variants.', size: 13, color: t.muted, fillWidth: true })
        buttonNode(left, t, 'Get started', { style: 'primary', hugWidth: true })
        const media = box(split, 'Hero visual', { mode: 'VERTICAL', fillWidth: true, h: 150, fill: t.surface, stroke: t.border, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
        text(media, { value: '◫  Product preview', size: 12, color: t.muted })
      }
      return true
    }

    case 'cta-section': {
      const darkCard = v !== 'Light Bordered'
      const card = box(root, 'CTA banner', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 24,
        gap: 12,
        fill: darkCard ? t.fg : t.surface,
        stroke: darkCard ? undefined : t.border,
        radius: 12,
        counterAlign: 'CENTER',
      })
      text(card, { value: label || 'Ready to upgrade your Figma workflow?', size: 20, color: darkCard ? t.inverse : t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      text(card, { value: 'Insert responsive components directly into your active page.', size: 13, color: t.muted, align: 'CENTER', fillWidth: true })
      const row = box(card, 'CTA buttons', { mode: 'HORIZONTAL', hugWidth: true, gap: 8 })
      const pBtn = box(row, 'Start free', { mode: 'HORIZONTAL', hugWidth: true, padding: [9, 16], fill: darkCard ? t.inverse : t.fg, radius: 6 })
      text(pBtn, { value: 'Start free', size: 13, color: darkCard ? t.fg : t.inverse, weight: 'Medium' })
      return true
    }

    case 'logo-cloud': {
      text(root, { value: label || 'Trusted by product teams worldwide', size: 12, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
      const row = box(root, 'Logo strip', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'CENTER', wrap: true })
      ;['Acme', 'Vercel', 'Linear', 'Raycast', 'Stripe'].forEach((brand) => {
        const pill = box(row, brand, { mode: 'HORIZONTAL', hugWidth: true, padding: [8, 14], fill: t.surface, stroke: t.border, radius: 6 })
        text(pill, { value: brand, size: 13, color: t.muted, weight: 'Semi Bold' })
      })
      return true
    }

    case 'pricing-grid': {
      const row = box(root, 'Pricing tiers', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      ;[
        { name: 'Starter', price: '$0', desc: 'Personal projects', hl: false },
        { name: label || 'Pro', price: v === 'Monthly / Annual' ? '$24' : '$29', desc: 'Growing teams', hl: true },
        { name: 'Enterprise', price: 'Custom', desc: 'Org-wide systems', hl: false },
      ].forEach((tier) => {
        const card = box(row, tier.name, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 14,
          gap: 8,
          fill: t.bg,
          stroke: tier.hl ? t.fg : t.border,
          radius: 10,
        })
        text(card, { value: tier.name, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(card, { value: tier.price, size: 22, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(card, { value: tier.desc, size: 11, color: t.muted, fillWidth: true })
        buttonNode(card, t, 'Choose', { style: tier.hl ? 'primary' : 'outline', fillWidth: true, size: 'sm' })
      })
      return true
    }

    case 'team-section': {
      headingNode(root, t, label || 'Meet the team', 'Designers and engineers behind the system.', 18)
      const grid = box(root, 'Team grid', { mode: v === 'List' ? 'VERTICAL' : 'HORIZONTAL', fillWidth: true, gap: 10 })
      ;[
        ['AM', 'Alex Morgan', 'Design Lead'],
        ['SL', 'Samira Lin', 'UI Engineer'],
        ['DK', 'Devon Kim', 'Systems'],
      ].forEach(([init, name, role]) => {
        const card = box(grid, name, { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: t.border, radius: 8, counterAlign: 'CENTER' })
        const av = box(card, 'Avatar', { mode: 'HORIZONTAL', w: 40, h: 40, fill: t.surface, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
        text(av, { value: init, size: 12, color: t.fg, weight: 'Semi Bold' })
        text(card, { value: name, size: 13, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
        text(card, { value: role, size: 11, color: t.muted, align: 'CENTER', fillWidth: true })
      })
      return true
    }

    case 'contact-section': {
      outline(root, t.border)
      headingNode(root, t, label || 'Contact us', 'Have a question? Send us a message.', 18)
      fieldNode(root, t, 'Name', 'Jordan Doe')
      fieldNode(root, t, 'Email', 'jordan@company.com')
      fieldNode(root, t, 'Message', 'Tell us about your project…', { multi: true })
      buttonNode(root, t, 'Send message', { style: 'primary', fillWidth: true })
      return true
    }

    case 'gallery-section': {
      const top = box(root, 'Featured image', { mode: 'VERTICAL', fillWidth: true, h: 120, fill: t.surface, stroke: t.border, radius: 10, align: 'CENTER', counterAlign: 'CENTER' })
      text(top, { value: label || '◫  Featured showcase (16:9)', size: 12, color: t.muted })
      const row = box(root, 'Secondary row', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      ;['Tile 01', 'Tile 02', ...(v === '3-Column Grid' ? ['Tile 03'] : [])].forEach((tl) => {
        const c = box(row, tl, { mode: 'VERTICAL', fillWidth: true, h: 76, fill: t.surface, stroke: t.border, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
        text(c, { value: tl, size: 11, color: t.muted })
      })
      return true
    }

    case 'footer-section': {
      outline(root, t.border)
      const cols = box(root, 'Footer columns', { mode: 'HORIZONTAL', fillWidth: true, gap: 12 })
      ;[
        ['Product', 'Components\nTemplates\nChangelog'],
        ['Company', 'About\nBlog\nCareers'],
        ['Legal', 'Privacy\nTerms\nLicense'],
      ].forEach(([hd, links]) => {
        const col = box(cols, hd, { mode: 'VERTICAL', fillWidth: true, gap: 6 })
        text(col, { value: hd, size: 12, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(col, { value: links, size: 12, color: t.muted, fillWidth: true })
      })
      line(root, t.border)
      text(root, { value: label || '© 2026 Component shelf. All rights reserved.', size: 11, color: t.muted, fillWidth: true })
      return true
    }

    default:
      return false
  }
}
