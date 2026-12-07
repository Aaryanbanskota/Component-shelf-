import { InsertParams } from '../../catalog/types'
import {
  ThemeTokens,
  badgeNode,
  box,
  buttonNode,
  checkRow,
  line,
  outline,
  paint,
  text,
} from '../figma-helpers'

export interface ImportedSiteSection {
  kind: 'nav' | 'hero' | 'grid' | 'pricing' | 'footer' | 'section'
  title: string
  subtitle?: string
  items: string[]
  accentHex?: string
}

export interface ImportedSiteSpec {
  id: string
  name: string
  bgHex: string
  fgHex: string
  mutedHex: string
  accentHex: string
  sections: ImportedSiteSection[]
}

export function buildFullSites(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const v = p.variant

  if (p.item === 'site-websitetodesign') {
    const dark = t.dark
    const pageBg = dark ? '#09090b' : '#ffffff'
    const heroTint = dark ? '#1c1917' : '#fff6f4'
    const fg = dark ? '#fafafa' : '#1c1e21'
    const muted = dark ? '#a1a1aa' : '#696969'
    const borderCol = dark ? '#27272a' : '#d1d0d6'
    const coral = '#ff6846'

    root.fills = [paint(pageBg)]
    outline(root, borderCol)

    // 1. Hero + Navbar warm blush section
    const heroBand = box(root, 'Hero & Navbar', {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: [24, 28, 32, 28],
      gap: 24,
      fill: heroTint,
      radius: 10,
    })

    const nav = box(heroBand, 'Navbar', {
      mode: 'HORIZONTAL',
      fillWidth: true,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      wrap: true,
    })
    const brand = box(nav, 'Brand', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
    const logoDot = box(brand, 'Logo', { mode: 'HORIZONTAL', w: 22, h: 22, fill: coral, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
    text(logoDot, { value: 'W', size: 11, color: '#ffffff', weight: 'Semi Bold' })
    text(brand, { value: 'Website to Design', size: 15, color: fg, weight: 'Semi Bold' })
    const navLinks = box(nav, 'Links', { mode: 'HORIZONTAL', hugWidth: true, gap: 20 })
    ;['Login', 'Blog', 'Contact Us'].forEach((l) => text(navLinks, { value: l, size: 13, color: muted }))

    const heroCenter = box(heroBand, 'Hero content', {
      mode: 'VERTICAL',
      fillWidth: true,
      gap: 14,
      counterAlign: 'CENTER',
    })
    const headlineRow = box(heroCenter, 'Highlighted Headline', {
      mode: 'HORIZONTAL',
      fillWidth: true,
      gap: 8,
      align: 'CENTER',
      counterAlign: 'CENTER',
      wrap: true,
    })
    const hlConvert = box(headlineRow, 'Highlight / Convert', {
      mode: 'HORIZONTAL',
      hugWidth: true,
      padding: [4, 10],
      fill: '#c2eed8',
      radius: 6,
    })
    text(hlConvert, { value: 'Convert', size: 28, color: '#1c1e21', weight: 'Semi Bold' })
    text(headlineRow, { value: label || 'any website into editable', size: 28, color: fg, weight: 'Semi Bold' })
    const hlFigma = box(headlineRow, 'Highlight / Figma design', {
      mode: 'HORIZONTAL',
      hugWidth: true,
      padding: [4, 10],
      fill: '#ffdea7',
      radius: 6,
    })
    text(hlFigma, { value: 'Figma design', size: 28, color: '#1c1e21', weight: 'Semi Bold' })

    text(heroCenter, {
      value: 'Import websites into Figma to iterate, redesign and benchmark without building from scratch.',
      size: 15,
      color: muted,
      align: 'CENTER',
      fillWidth: true,
    })

    const ctaBtn = box(heroCenter, 'Install CTA', {
      mode: 'HORIZONTAL',
      hugWidth: true,
      padding: [12, 24],
      fill: coral,
      radius: 8,
      align: 'CENTER',
      counterAlign: 'CENTER',
    })
    text(ctaBtn, { value: 'Install the plugin', size: 15, color: '#ffffff', weight: 'Semi Bold' })

    const showcase = box(heroBand, 'Plugin showcase', {
      mode: 'VERTICAL',
      fillWidth: true,
      h: 130,
      padding: 16,
      gap: 6,
      fill: pageBg,
      stroke: borderCol,
      radius: 10,
      align: 'CENTER',
      counterAlign: 'CENTER',
    })
    text(showcase, { value: '◫  Website → Editable Auto Layout Figma Frames Preview', size: 13, color: muted })

    if (v !== 'Hero + Pricing') {
      // 2. Testimonials Section
      const testSec = box(root, 'Testimonials', { mode: 'VERTICAL', fillWidth: true, padding: [12, 0], gap: 16 })
      text(testSec, { value: 'Loved by designers around the world', size: 24, color: fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      const testRow = box(testSec, 'Testimonial cards', { mode: 'HORIZONTAL', fillWidth: true, gap: 16 })
      ;[
        ['"Incredible plugin! It saved me hours of work by converting entire websites into editable Figma designs."', 'David Fan', 'Product Developer'],
        ['"This plugin makes converting websites to Figma designs incredibly easy—saved me hours of manual work!"', 'Stephen Alvin', 'Freelance Product Designer'],
        ['"Takes the hassle out of website redesigns by bringing everything straight into Figma seamlessly."', 'Philip Andrew Wee', 'Startup Founder'],
      ].forEach(([quote, author, role]) => {
        const card = box(testRow, author, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 16,
          gap: 12,
          fill: dark ? '#18181b' : '#fafafa',
          stroke: borderCol,
          radius: 10,
          align: 'SPACE_BETWEEN',
        })
        text(card, { value: quote, size: 13, color: fg, fillWidth: true })
        const auth = box(card, 'Author', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
        text(auth, { value: author, size: 13, color: fg, weight: 'Semi Bold', fillWidth: true })
        text(auth, { value: role, size: 11, color: muted, fillWidth: true })
      })

      // 3. Why Section
      const whySec = box(root, 'Why Website to Design', { mode: 'VERTICAL', fillWidth: true, padding: [8, 0], gap: 12 })
      text(whySec, { value: 'Why you should use Website To Design', size: 22, color: fg, weight: 'Semi Bold', fillWidth: true })
      const whyGrid = box(whySec, 'Reasons', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, wrap: true })
      ;[
        'Redesign existing websites',
        'Reference websites for new designs',
        'Collaborate on existing webpages',
        'Sync back your live websites to Figma',
        'Import design assets for current projects',
      ].forEach((reason) => {
        const pill = box(whyGrid, reason, {
          mode: 'HORIZONTAL',
          hugWidth: true,
          padding: [8, 12],
          fill: dark ? '#18181b' : '#f4f4f5',
          stroke: borderCol,
          radius: 8,
        })
        text(pill, { value: `✓  ${reason}`, size: 12, color: fg, weight: 'Medium' })
      })
    }

    // 4. Pricing Section
    const priceSec = box(root, 'Pricing', { mode: 'VERTICAL', fillWidth: true, padding: [8, 0], gap: 14 })
    text(priceSec, { value: 'Choose Your Plan', size: 24, color: fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
    text(priceSec, { value: 'Upgrade to Pro for unlimited usage & advanced features', size: 13, color: muted, align: 'CENTER', fillWidth: true })
    const plans = box(priceSec, 'Plans row', { mode: 'HORIZONTAL', fillWidth: true, gap: 16 })
    ;[
      {
        name: 'Free',
        price: '$0',
        sub: 'Try it out',
        feats: ['Up to 5 conversions', 'Convert at different breakpoints', 'Convert in light or dark mode'],
        hl: false,
      },
      {
        name: 'Pro',
        price: '$10 / month',
        sub: 'Unlimited conversions',
        feats: ['Everything in Free', 'Unlimited conversions', 'Chrome extension & batch import'],
        hl: true,
      },
    ].forEach((pl) => {
      const card = box(plans, pl.name, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 18,
        gap: 10,
        fill: pageBg,
        stroke: pl.hl ? coral : borderCol,
        radius: 12,
      })
      text(card, { value: pl.name, size: 16, color: fg, weight: 'Semi Bold', fillWidth: true })
      text(card, { value: pl.price, size: 24, color: fg, weight: 'Semi Bold', fillWidth: true })
      pl.feats.forEach((f) => checkRow(card, t, f, { checked: true }))
      const btnWrap = box(card, 'Get Started', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 14],
        fill: pl.hl ? coral : t.surface,
        radius: 8,
        align: 'CENTER',
      })
      text(btnWrap, { value: 'Get Started', size: 13, color: pl.hl ? '#ffffff' : fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
    })

    // 5. Footer
    line(root, borderCol)
    const foot = box(root, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', wrap: true })
    text(foot, { value: 'Convert a website into Figma today', size: 14, color: fg, weight: 'Semi Bold' })
    text(foot, { value: '© Website to Design · Imported from .make', size: 12, color: muted })
    return true
  }

  if (p.item === 'site-kaimarlow') {
    const obsidian = v === 'Obsidian Dark' || t.dark
    const bg = obsidian ? '#0f0f0f' : '#fcfaf8'
    const fg = obsidian ? '#fcfaf8' : '#0f0f0f'
    const muted = obsidian ? '#a1a1aa' : '#52525b'
    const cardBg = obsidian ? '#18181b' : '#f3efe9'
    const borderCol = obsidian ? '#27272a' : '#e7e2da'

    root.fills = [paint(bg)]
    outline(root, borderCol)

    // 1. Editorial Header
    const hdr = box(root, 'Header', {
      mode: 'HORIZONTAL',
      fillWidth: true,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      wrap: true,
    })
    text(hdr, { value: 'Kai Marlow', size: 16, color: fg, weight: 'Semi Bold' })
    const meta = box(hdr, 'Meta', { mode: 'HORIZONTAL', hugWidth: true, gap: 16 })
    ;['Brand designer', 'GMT−4', 'Selected projects', 'Menu'].forEach((m) =>
      text(meta, { value: m, size: 12, color: muted })
    )
    line(root, borderCol)

    // 2. Editorial Hero
    const hero = box(root, 'Hero', { mode: 'VERTICAL', fillWidth: true, padding: [16, 0], gap: 16 })
    text(hero, {
      value:
        label ||
        'I design strategic brand identities that help ambitious businesses earn instant trust and attract the clients they actually want.',
      size: 26,
      color: fg,
      weight: 'Medium',
      fillWidth: true,
    })
    const talkBtn = box(hero, "Let's talk", {
      mode: 'HORIZONTAL',
      hugWidth: true,
      padding: [10, 20],
      fill: fg,
      radius: 99,
    })
    text(talkBtn, { value: "Let's talk →", size: 13, color: bg, weight: 'Medium' })

    // 3. Selected Projects Grid (6 projects in 2-column rows)
    text(root, { value: 'Selected projects', size: 13, color: muted, weight: 'Medium', fillWidth: true })
    const projects = [
      ['Ostro Coffee', ['Visual Identity', 'Packaging']],
      ['Ovenbird Bakery', ['Art Direction', 'Packaging']],
      ['Contrada', ['Brand Strategy', 'Visual Identity']],
      ['Solene', ['Brand Strategy', 'Digital']],
      ['Plump Soda', ['Packaging', 'Visual Identity']],
      ['Dusk Chocolate', ['Art Direction', 'Packaging']],
    ] as Array<[string, string[]]>

    for (let i = 0; i < projects.length; i += 2) {
      const row = box(root, `Projects row ${i / 2 + 1}`, { mode: 'HORIZONTAL', fillWidth: true, gap: 14 })
      projects.slice(i, i + 2).forEach(([title, tags]) => {
        const card = box(row, title, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 12,
          gap: 10,
          fill: bg,
          stroke: borderCol,
          radius: 10,
        })
        const media = box(card, 'Project visual', {
          mode: 'VERTICAL',
          fillWidth: true,
          h: 110,
          fill: cardBg,
          radius: 6,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(media, { value: title.toUpperCase(), size: 12, color: muted, weight: 'Semi Bold' })
        const bottom = box(card, 'Meta', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', wrap: true })
        text(bottom, { value: title, size: 14, color: fg, weight: 'Semi Bold' })
        const tagWrap = box(bottom, 'Tags', { mode: 'HORIZONTAL', hugWidth: true, gap: 4 })
        tags.forEach((tg) => badgeNode(tagWrap, t, tg, 'Outline'))
      })
    }

    // 4. Footer
    line(root, borderCol)
    const foot = box(root, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', wrap: true })
    text(foot, { value: 'Let’s talk · hello@kaimarlow.com', size: 14, color: fg, weight: 'Medium' })
    text(foot, { value: 'Instagram · LinkedIn · Framer Template', size: 12, color: muted })
    return true
  }

  return false
}

export function buildImportedMakeSite(root: ComponentNode, spec: ImportedSiteSpec, p: InsertParams, t: ThemeTokens): void {
  const bg = t.dark ? '#09090b' : spec.bgHex || t.bg
  const fg = t.dark ? '#fafafa' : spec.fgHex || t.fg
  const muted = t.dark ? '#a1a1aa' : spec.mutedHex || t.muted
  const borderCol = t.dark ? '#27272a' : '#e4e4e7'
  const accent = spec.accentHex || t.fg

  root.fills = [paint(bg)]
  outline(root, borderCol)

  for (const sec of spec.sections) {
    if (sec.kind === 'nav') {
      const nav = box(root, 'Navbar', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', wrap: true })
      text(nav, { value: sec.title || spec.name, size: 15, color: fg, weight: 'Semi Bold' })
      const links = box(nav, 'Links', { mode: 'HORIZONTAL', hugWidth: true, gap: 14, wrap: true })
      sec.items.slice(0, 6).forEach((l) => text(links, { value: l, size: 12, color: muted }))
      line(root, borderCol)
    } else if (sec.kind === 'hero') {
      const hero = box(root, 'Hero', { mode: 'VERTICAL', fillWidth: true, padding: [18, 12], gap: 12, fill: sec.accentHex || undefined, radius: 10, counterAlign: 'CENTER' })
      text(hero, { value: p.label || sec.title, size: 24, color: fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      if (sec.subtitle) text(hero, { value: sec.subtitle, size: 14, color: muted, align: 'CENTER', fillWidth: true })
      if (sec.items.length) {
        const ctas = box(hero, 'Actions', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, wrap: true })
        sec.items.slice(0, 2).forEach((cta, i) => {
          if (i === 0) {
            const b = box(ctas, cta, { mode: 'HORIZONTAL', hugWidth: true, padding: [10, 18], fill: accent, radius: 8 })
            text(b, { value: cta, size: 13, color: '#ffffff', weight: 'Semi Bold' })
          } else {
            buttonNode(ctas, t, cta, { style: 'outline', hugWidth: true })
          }
        })
      }
    } else if (sec.kind === 'grid' || sec.kind === 'pricing') {
      const wrap = box(root, sec.title || 'Section', { mode: 'VERTICAL', fillWidth: true, gap: 10 })
      if (sec.title) text(wrap, { value: sec.title, size: 18, color: fg, weight: 'Semi Bold', fillWidth: true })
      const row = box(wrap, 'Cards', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, wrap: true })
      sec.items.slice(0, 6).forEach((item) => {
        const c = box(row, item.slice(0, 30), { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 4, fill: t.surfaceHover, stroke: borderCol, radius: 8 })
        text(c, { value: item, size: 13, color: fg, weight: 'Medium', fillWidth: true })
      })
    } else if (sec.kind === 'footer') {
      line(root, borderCol)
      const foot = box(root, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', wrap: true })
      text(foot, { value: sec.title || spec.name, size: 12, color: fg, weight: 'Medium' })
      text(foot, { value: sec.items.slice(0, 4).join(' · ') || 'Imported from .make', size: 11, color: muted })
    } else {
      const block = box(root, sec.title || 'Section', { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 6, stroke: borderCol, radius: 8 })
      if (sec.title) text(block, { value: sec.title, size: 16, color: fg, weight: 'Semi Bold', fillWidth: true })
      if (sec.subtitle) text(block, { value: sec.subtitle, size: 13, color: muted, fillWidth: true })
      sec.items.slice(0, 6).forEach((it) => text(block, { value: `• ${it}`, size: 12, color: fg, fillWidth: true }))
    }
  }
}
