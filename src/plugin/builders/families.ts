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

export function buildFamilyComponent(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const entry = getEntryById(p.item)
  if (!entry) return false
  const label = p.label
  const v = p.variant

  // A. AUTHENTICATION & USER IDENTITY
  if (p.item === 'social-auth-card' || p.item === 'passkey-auth' || p.item === 'email-verification' || p.item === 'password-reset') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 18)
    if (p.item === 'social-auth-card') {
      buttonNode(root, t, 'Continue with Google', { style: 'outline', fillWidth: true })
      buttonNode(root, t, 'Continue with GitHub', { style: 'outline', fillWidth: true })
      buttonNode(root, t, 'Continue with Apple', { style: 'outline', fillWidth: true })
      if (v !== 'Buttons Only') {
        line(root, t.border)
        fieldNode(root, t, 'Email', 'alex@company.com')
        buttonNode(root, t, 'Continue with email', { style: 'primary', fillWidth: true })
      }
    } else if (p.item === 'passkey-auth') {
      const boxIc = box(root, 'Passkey badge', { mode: 'VERTICAL', fillWidth: true, padding: 18, gap: 6, fill: t.surface, radius: 10, counterAlign: 'CENTER' })
      text(boxIc, { value: '⌘  Touch ID / Passkey Ready', size: 14, color: t.fg, weight: 'Semi Bold', align: 'CENTER', fillWidth: true })
      buttonNode(root, t, 'Sign in with Passkey', { style: 'primary', fillWidth: true })
    } else if (p.item === 'email-verification') {
      const pill = box(root, 'Target email', { mode: 'HORIZONTAL', fillWidth: true, padding: 10, fill: t.surface, radius: 8, align: 'CENTER' })
      text(pill, { value: 'Sent to alex@company.com', size: 13, color: t.fg, weight: 'Medium', align: 'CENTER', fillWidth: true })
      buttonNode(root, t, 'Open email app', { style: 'primary', fillWidth: true })
      buttonNode(root, t, 'Resend verification link', { style: 'outline', fillWidth: true })
    } else {
      fieldNode(root, t, v === 'Set New Password' ? 'New password' : 'Account email', v === 'Set New Password' ? '••••••••••••' : 'alex@company.com')
      buttonNode(root, t, v === 'Set New Password' ? 'Update password' : 'Send reset link', { style: 'primary', fillWidth: true })
    }
    return true
  }

  if (p.item === 'two-factor-auth') {
    outline(root, t.border)
    headingNode(root, t, label || 'Two-factor authentication', 'Enter the 6-digit code from your authenticator app.', 17)
    const row = box(root, '2FA slots', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, align: 'CENTER' })
    ;['4', '9', '1', '7', '2', '8'].forEach((d) => {
      const c = box(row, 'Digit', { mode: 'HORIZONTAL', w: 38, h: 42, fill: t.bg, stroke: t.border, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
      text(c, { value: d, size: 16, color: t.fg, weight: 'Semi Bold' })
    })
    buttonNode(root, t, 'Verify code', { style: 'primary', fillWidth: true })
    return true
  }

  if (p.item === 'password-strength') {
    fieldNode(root, t, label || 'Create password', '••••••••••••')
    const bars = box(root, 'Strength bars', { mode: 'HORIZONTAL', fillWidth: true, gap: 6 })
    const strong = v !== 'Weak (1/4)'
    ;[0, 1, 2, 3].forEach((i) => {
      const b = figma.createRectangle()
      bars.appendChild(b)
      b.name = `Bar ${i + 1}`
      b.resize(40, 5)
      b.layoutSizingHorizontal = 'FILL'
      b.cornerRadius = 99
      b.fills = [paint(strong ? t.success : i === 0 ? t.destructive : t.surface)]
    })
    text(root, { value: strong ? 'Strong password · 12+ chars & symbol' : 'Weak · Add numbers & symbols', size: 12, color: strong ? t.success : t.destructive, weight: 'Medium', fillWidth: true })
    return true
  }

  if (p.item === 'user-presence') {
    const col = v === 'Busy' ? t.destructive : v === 'Away' ? '#f59e0b' : t.success
    const row = box(root, 'Presence', { mode: 'HORIZONTAL', hugWidth: true, padding: [6, 10], gap: 8, fill: t.bg, stroke: t.border, radius: 99, counterAlign: 'CENTER' })
    const dot = figma.createEllipse(); row.appendChild(dot); dot.name = 'Dot'; dot.resize(9, 9); dot.fills = [paint(col)]
    text(row, { value: label || `${v || 'Online'} · Active now`, size: 12, color: t.fg, weight: 'Medium' })
    return true
  }

  if (p.item === 'profile-card' || p.item === 'public-profile-header' || p.item === 'profile-status-menu' || p.item === 'account-switcher' || p.item === 'team-invitation-card' || p.item === 'profile-completion' || p.item === 'user-directory' || p.item === 'contact-info-card') {
    outline(root, t.border)
    if (p.item === 'public-profile-header') {
      const banner = box(root, 'Cover banner', { mode: 'VERTICAL', fillWidth: true, h: 84, fill: t.surface, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(banner, { value: '◫  Profile cover banner', size: 11, color: t.muted })
    }
    const hdr = box(root, 'User header', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    const av = box(hdr, 'Avatar', { mode: 'HORIZONTAL', w: 40, h: 40, fill: t.fg, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
    text(av, { value: 'AM', size: 13, color: t.inverse, weight: 'Semi Bold' })
    const copy = box(hdr, 'Meta', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
    text(copy, { value: label || 'Alex Morgan', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    text(copy, { value: p.item === 'profile-status-menu' ? '● In a meeting' : '@alexmorgan · Design Lead', size: 12, color: t.muted, fillWidth: true })
    buttonNode(hdr, t, p.item === 'account-switcher' ? 'Switch' : 'Follow', { style: 'outline', hugWidth: true, size: 'sm' })
    if (p.item === 'profile-completion') {
      const pct = v === '100% Done' ? 1 : 0.75
      const trk = box(root, 'Progress', { mode: 'HORIZONTAL', fillWidth: true, h: 7, fill: t.surface, radius: 99 })
      const bar = figma.createRectangle(); trk.appendChild(bar); bar.name = 'Fill'; bar.resize(Math.round((p.width - 48) * pct), 7); bar.cornerRadius = 99; bar.fills = [paint(t.fg)]
      checkRow(root, t, 'Add profile photo & bio', { checked: true })
      checkRow(root, t, 'Enable two-factor auth', { checked: pct === 1 })
    } else if (p.item === 'user-directory' || p.item === 'contact-info-card') {
      line(root, t.border)
      ;['alex@studio.co · San Francisco', 'samira@studio.co · London', 'devon@studio.co · Tokyo'].forEach((r) =>
        text(root, { value: r, size: 12, color: t.fg, fillWidth: true })
      )
    } else if (p.item === 'team-invitation-card') {
      fieldNode(root, t, 'Invite by email', 'teammate@company.com')
      buttonNode(root, t, 'Send invitation', { style: 'primary', fillWidth: true })
    }
    return true
  }

  // B. E-COMMERCE & SHOPPING
  if (p.item === 'product-color-selector' || p.item === 'quantity-selector' || p.item === 'stock-indicator' || p.item === 'product-variants') {
    if (p.item === 'stock-indicator') {
      const col = v === 'Out of Stock' ? t.destructive : v === 'Low Stock' ? '#d97706' : t.success
      const pill = box(root, 'Stock', { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], gap: 6, fill: t.surface, stroke: t.border, radius: 99, counterAlign: 'CENTER' })
      const d = figma.createEllipse(); pill.appendChild(d); d.name = 'Dot'; d.resize(8, 8); d.fills = [paint(col)]
      text(pill, { value: label || (v === 'Out of Stock' ? 'Out of stock' : v === 'Low Stock' ? 'Only 3 left' : 'In stock · Ships today'), size: 12, color: t.fg, weight: 'Medium' })
      return true
    }
    if (p.item === 'quantity-selector') {
      const grp = box(root, 'Quantity', { mode: 'HORIZONTAL', hugWidth: true, padding: 2, gap: 0, fill: t.bg, stroke: t.border, radius: v === 'Pill' ? 99 : 6, counterAlign: 'CENTER' })
      ;['−', '1', '+'].forEach((x) => {
        const c = box(grp, x, { mode: 'HORIZONTAL', w: 32, h: 30, align: 'CENTER', counterAlign: 'CENTER' })
        text(c, { value: x, size: 13, color: t.fg, weight: 'Medium' })
      })
      return true
    }
    if (p.item === 'product-color-selector') {
      const row = box(root, 'Colors', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
      ;['#09090b', '#3b82f6', '#10b981', '#f59e0b'].forEach((hex, idx) => {
        const sw = box(row, hex, { mode: 'HORIZONTAL', w: 24, h: 24, fill: hex, stroke: idx === 0 ? t.fg : t.border, radius: 99 })
        sw.strokeWeight = idx === 0 ? 2 : 1
      })
      text(row, { value: label || 'Obsidian Black', size: 12, color: t.muted, weight: 'Medium' })
      return true
    }
    const row = box(root, 'Size variants', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
    ;['XS', 'S', 'M', 'L', 'XL'].forEach((sz, idx) => {
      const b = box(row, sz, { mode: 'HORIZONTAL', hugWidth: true, padding: [6, 12], fill: idx === 2 ? t.fg : t.bg, stroke: t.border, radius: 6 })
      text(b, { value: sz, size: 12, color: idx === 2 ? t.inverse : t.fg, weight: 'Medium' })
    })
    return true
  }

  if (p.item === 'product-details' || p.item === 'product-gallery' || p.item === 'product-grid' || p.item === 'recently-viewed' || p.item === 'wishlist-card' || p.item === 'cart-item' || p.item === 'mini-cart' || p.item === 'checkout-address' || p.item === 'shipping-selector' || p.item === 'payment-method-selector' || p.item === 'order-summary' || p.item === 'product-image-zoom' || p.item === 'subscription-product' || p.item === 'product-filter-sidebar' || p.item === 'product-sort' || p.item === 'product-comparison') {
    if (p.item === 'product-comparison') {
      tableNode(root, t, [
        ['Feature', 'Studio Pro', 'Lite'],
        ['Price', '$149', '$89'],
        ['Battery', '40 hrs', '24 hrs'],
        ['Warranty', '2 years', '1 year'],
      ])
      return true
    }
    if (p.item === 'product-grid' || p.item === 'recently-viewed') {
      const cols = box(root, 'Product grid', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      ;[
        ['Studio Headphones', '$199'],
        ['Minimalist Desk Lamp', '$79'],
        ...(p.item === 'recently-viewed' ? [['Leather Sleeve', '$45']] : []),
      ].forEach(([title, price]) => {
        const card = box(cols, title, { mode: 'VERTICAL', fillWidth: true, padding: 12, gap: 8, fill: t.bg, stroke: t.border, radius: 10 })
        const img = box(card, 'Media', { mode: 'VERTICAL', fillWidth: true, h: 86, fill: t.surface, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
        text(img, { value: '◫', size: 16, color: t.muted })
        text(card, { value: title, size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(card, { value: price, size: 13, color: t.muted, fillWidth: true })
        buttonNode(card, t, 'Add', { style: 'outline', fillWidth: true, size: 'sm' })
      })
      return true
    }
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (p.item === 'product-gallery' || p.item === 'product-details' || p.item === 'product-image-zoom') {
      const stage = box(root, 'Product photo', { mode: 'VERTICAL', fillWidth: true, h: 140, fill: t.surface, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(stage, { value: p.item === 'product-image-zoom' ? '🔍  2× Zoom Product View' : '◫  Product Showcase Photo', size: 13, color: t.muted })
      const thumbs = box(root, 'Thumbnails', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      ;[1, 2, 3, 4].forEach((n) => {
        const th = box(thumbs, `Thumb ${n}`, { mode: 'HORIZONTAL', fillWidth: true, h: 42, fill: t.surface, stroke: n === 1 ? t.fg : t.border, radius: 6, align: 'CENTER', counterAlign: 'CENTER' })
        text(th, { value: String(n), size: 11, color: t.muted })
      })
    } else if (p.item === 'shipping-selector' || p.item === 'subscription-product' || p.item === 'product-filter-sidebar') {
      checkRow(root, t, p.item === 'shipping-selector' ? 'Standard Free · 3–5 days' : p.item === 'subscription-product' ? 'Subscribe & Save 15% ($24/mo)' : 'Category: Electronics', { checked: true, radio: p.item !== 'product-filter-sidebar' })
      checkRow(root, t, p.item === 'shipping-selector' ? 'Express · Next day ($14)' : p.item === 'subscription-product' ? 'One-time purchase ($29)' : 'In Stock Only', { checked: false, radio: p.item !== 'product-filter-sidebar' })
    } else if (p.item === 'checkout-address' || p.item === 'payment-method-selector') {
      fieldNode(root, t, p.item === 'checkout-address' ? 'Street address' : 'Card number', p.item === 'checkout-address' ? '120 Market St, San Francisco' : '4532 •••• •••• 4242')
    }
    buttonNode(root, t, p.item.includes('cart') || p.item === 'order-summary' ? 'Checkout · $199.00' : 'Continue', { style: 'primary', fillWidth: true })
    return true
  }

  // C. CHAT & MESSAGING
  if (p.item === 'chat-date-separator' || p.item === 'unread-divider' || p.item === 'typing-indicator' || p.item === 'message-status' || p.item === 'message-emoji-bar') {
    if (p.item === 'chat-date-separator' || p.item === 'unread-divider') {
      const col = p.item === 'unread-divider' ? t.destructive : t.border
      const row = box(root, entry.name, { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      line(row, col)
      badgeNode(row, t, label || (p.item === 'unread-divider' ? 'NEW MESSAGES' : 'Today · Dec 6'), p.item === 'unread-divider' ? 'Destructive' : 'Secondary')
      line(row, col)
      return true
    }
    if (p.item === 'message-emoji-bar') {
      const bar = box(root, 'Emoji bar', { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], gap: 8, fill: t.bg, stroke: t.border, radius: 99 })
      ;['👍', '❤️', '😂', '🎉', '🔥', '+'].forEach((em) => text(bar, { value: em, size: 14, color: t.fg }))
      return true
    }
    const pill = box(root, entry.name, { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], gap: 6, fill: t.surface, radius: 99, counterAlign: 'CENTER' })
    text(pill, { value: label || (p.item === 'typing-indicator' ? '•••  Samira is typing…' : '14:32  ✓✓ Read'), size: 12, color: p.item === 'message-status' ? t.blue : t.muted, weight: 'Medium' })
    return true
  }

  if (p.item === 'conversation-list' || p.item === 'message-group' || p.item === 'message-reactions' || p.item === 'message-reply' || p.item === 'message-thread' || p.item === 'online-users' || p.item === 'voice-message' || p.item === 'audio-call' || p.item === 'video-call' || p.item === 'chat-attachment' || p.item === 'pinned-message' || p.item === 'chat-header' || p.item === 'group-chat-info' || p.item === 'conversation-search' || p.item === 'chat-notification') {
    const card = box(root, entry.name, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
    if (p.item === 'audio-call' || p.item === 'video-call') {
      const stage = box(card, 'Call stage', { mode: 'VERTICAL', fillWidth: true, h: p.item === 'video-call' ? 120 : 80, fill: '#18181b', radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(stage, { value: p.item === 'video-call' ? '📹  Alex & Samira · 12:08' : '🎙  Voice Call · 04:12', size: 14, color: '#fafafa', weight: 'Semi Bold' })
      const ctrls = box(card, 'Call controls', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'CENTER' })
      buttonNode(ctrls, t, 'Mute', { style: 'outline', hugWidth: true, size: 'sm' })
      if (p.item === 'video-call') buttonNode(ctrls, t, 'Camera', { style: 'outline', hugWidth: true, size: 'sm' })
      buttonNode(ctrls, t, 'End call', { style: 'destructive', hugWidth: true, size: 'sm' })
      return true
    }
    if (p.item === 'voice-message') {
      const row = box(card, 'Voice note', { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      buttonNode(row, t, '▶', { style: 'primary', hugWidth: true, size: 'sm' })
      const bars = box(row, 'Waveform', { mode: 'HORIZONTAL', fillWidth: true, h: 24, gap: 3, counterAlign: 'CENTER' })
      ;[8, 16, 22, 12, 20, 14, 24, 10, 18, 12].forEach((hv) => {
        const b = figma.createRectangle(); bars.appendChild(b); b.name = 'Wave'; b.resize(4, hv); b.layoutSizingHorizontal = 'FILL'; b.cornerRadius = 2; b.fills = [paint(t.fg)]
      })
      text(row, { value: '0:24', size: 11, color: t.muted, weight: 'Medium' })
      return true
    }
    const hdr = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || entry.name, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, p.item === 'pinned-message' ? '📌 Pinned' : 'Live', 'Secondary')
    text(card, { value: p.item === 'message-reactions' ? 'Shipped the responsive Figma components! 🚀' : 'Alex Morgan: Looking great, let’s review the design tokens.', size: 13, color: t.fg, fillWidth: true })
    if (p.item === 'message-reactions') {
      const rx = box(card, 'Reactions', { mode: 'HORIZONTAL', hugWidth: true, gap: 6 })
      badgeNode(rx, t, '👍 4', 'Outline'); badgeNode(rx, t, '🎉 2', 'Outline'); badgeNode(rx, t, '❤️ 1', 'Outline')
    }
    return true
  }

  // D. FILE MANAGEMENT & UPLOADING
  if (p.item === 'file-breadcrumb') {
    const row = box(root, 'File breadcrumb', { mode: 'HORIZONTAL', hugWidth: true, gap: 6, counterAlign: 'CENTER', wrap: true })
    ;['My Drive', '›', 'Design System', '›', label || 'Components'].forEach((seg, i) =>
      text(row, { value: seg, size: 13, color: i === 4 ? t.fg : t.muted, weight: i === 4 ? 'Semi Bold' : 'Regular' })
    )
    return true
  }

  if (p.item === 'dropzone' || p.item === 'upload-queue' || p.item === 'file-upload-card' || p.item === 'multi-file-upload' || p.item === 'file-preview-modal' || p.item === 'image-file-preview' || p.item === 'video-file-preview' || p.item === 'audio-file-preview' || p.item === 'file-details-sidebar' || p.item === 'file-list-row' || p.item === 'folder-sidebar' || p.item === 'storage-dashboard' || p.item === 'shared-file-card' || p.item === 'file-permissions' || p.item === 'recent-files' || p.item === 'trash-item' || p.item === 'file-version-history' || p.item === 'file-activity' || p.item === 'file-sharing-dialog') {
    const card = box(root, entry.name, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
    if (p.item === 'dropzone' || p.item === 'file-upload-card' || p.item === 'multi-file-upload') {
      const zone = box(card, 'Dropzone', { mode: 'VERTICAL', fillWidth: true, padding: 20, gap: 6, fill: t.surfaceHover, stroke: t.border, radius: 8, align: 'CENTER', counterAlign: 'CENTER' })
      text(zone, { value: '☁  Drag & drop files here or click to browse', size: 13, color: t.fg, weight: 'Medium', align: 'CENTER', fillWidth: true })
      text(zone, { value: 'Supports .fig, .make, PNG, PDF up to 50 MB', size: 11, color: t.muted, align: 'CENTER', fillWidth: true })
    } else {
      headingNode(card, t, label || entry.name, entry.description.split('.')[0], 15)
    }
    if (p.item === 'upload-queue' || p.item === 'storage-dashboard') {
      const trk = box(card, 'Progress bar', { mode: 'HORIZONTAL', fillWidth: true, h: 8, fill: t.surface, radius: 99 })
      const bar = figma.createRectangle(); trk.appendChild(bar); bar.name = 'Progress'; bar.resize(Math.round((p.width - 48) * 0.72), 8); bar.cornerRadius = 99; bar.fills = [paint(t.fg)]
    }
    const row = box(card, 'File item', { mode: 'HORIZONTAL', fillWidth: true, padding: 8, fill: t.surface, radius: 6, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(row, { value: '📄  component-library.fig · 4.2 MB', size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
    badgeNode(row, t, p.item === 'file-permissions' ? 'Can Edit ⌄' : p.item === 'trash-item' ? 'Restore' : 'Ready', 'Outline')
    return true
  }

  // E. ADVANCED TABLES & DATA MANAGEMENT
  if (p.item === 'table-density') {
    const bar = box(root, 'Density', { mode: 'HORIZONTAL', hugWidth: true, padding: 3, gap: 4, fill: t.surface, stroke: t.border, radius: 8 })
    ;['Compact', 'Standard', 'Comfortable'].forEach((d) => {
      const active = (v || 'Standard') === d
      const seg = box(bar, d, { mode: 'HORIZONTAL', hugWidth: true, padding: [5, 10], fill: active ? t.bg : undefined, radius: 5 })
      text(seg, { value: d, size: 12, color: active ? t.fg : t.muted, weight: active ? 'Semi Bold' : 'Regular' })
    })
    return true
  }

  if (p.item === 'spreadsheet' || p.item === 'editable-table' || p.item === 'nested-table' || p.item === 'tree-table' || p.item === 'pivot-table' || p.item === 'comparison-table') {
    tableNode(root, t, [
      ['# / Key', 'Column A', 'Column B', 'Total'],
      ['Row 1', 'Design Tokens', 'Active', '$1,240'],
      ['Row 2', 'Auto Layout', 'Verified', '$2,480'],
      ['Row 3', 'Variants', 'Ready', '$3,120'],
    ])
    return true
  }

  // G. CALENDAR & SCHEDULING
  if (p.item === 'month-calendar' || p.item === 'week-calendar' || p.item === 'day-calendar' || p.item === 'calendar-mini-nav') {
    outline(root, t.border)
    const hdr = box(root, 'Calendar header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(hdr, { value: label || (p.item === 'week-calendar' ? 'Dec 6 – Dec 12, 2026' : 'December 2026'), size: 15, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    badgeNode(hdr, t, 'Today', 'Outline')
    const wk = box(root, 'Weekdays', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
    ;['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d) =>
      text(wk, { value: d, size: 11, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
    )
    const row = box(root, 'Events row', { mode: 'HORIZONTAL', fillWidth: true, gap: 4 })
    ;['Design Sync', 'Sprint Plan', '1:1 Review', 'Free', 'Demo Day', '—', '—'].forEach((ev, idx) => {
      const cell = box(row, ev, { mode: 'VERTICAL', fillWidth: true, padding: 6, gap: 4, fill: idx < 3 ? t.surface : t.bg, stroke: t.border, radius: 6 })
      text(cell, { value: String(idx + 6), size: 11, color: t.fg, weight: 'Semi Bold' })
      if (ev !== '—') text(cell, { value: ev, size: 10, color: idx === 0 ? t.blue : t.muted, fillWidth: true })
    })
    return true
  }

  if (p.item === 'gantt-chart' || p.item === 'resource-scheduler' || p.item === 'gantt-task-bar') {
    const card = box(root, entry.name, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 8, fill: t.bg, stroke: t.border, radius: 10 })
    headingNode(card, t, label || entry.name, 'Timeline & resource allocation', 15)
    ;[
      ['Design System Audit', 0.85, t.fg],
      ['Component Builders', 0.65, t.blue],
      ['QA & Preview Sync', 0.45, t.success],
    ].forEach(([task, pct, col]) => {
      const r = box(card, String(task), { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
      text(r, { value: String(task), size: 12, color: t.fg, weight: 'Medium', width: 130 })
      const trk = box(r, 'Track', { mode: 'HORIZONTAL', fillWidth: true, h: 10, fill: t.surface, radius: 99 })
      const bar = figma.createRectangle(); trk.appendChild(bar); bar.name = 'Bar'; bar.resize(Math.max(24, Math.round(160 * Number(pct))), 10); bar.cornerRadius = 99; bar.fills = [paint(String(col))]
    })
    return true
  }

  // H. MAPS & LOCATION
  if (p.item === 'map-card' || p.item === 'map-location-picker' || p.item === 'delivery-tracking-map' || p.item === 'store-locator') {
    outline(root, t.border)
    const map = box(root, 'Map viewport', { mode: 'VERTICAL', fillWidth: true, h: 130, padding: 12, fill: t.surface, stroke: t.border, radius: 8, align: 'SPACE_BETWEEN' })
    const top = box(map, 'Controls', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
    badgeNode(top, t, p.item === 'delivery-tracking-map' ? '🚚 Arriving in 12 min' : '📍 San Francisco, CA', 'Default')
    badgeNode(top, t, '+ / −', 'Outline')
    text(map, { value: '🗺  Interactive Map Canvas Slot', size: 12, color: t.muted, align: 'CENTER', fillWidth: true })
    const foot = box(root, 'Address bar', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(foot, { value: label || '120 Market St · Suite 400', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
    buttonNode(foot, t, p.item === 'map-location-picker' ? 'Confirm pin' : 'Directions', { style: 'primary', hugWidth: true, size: 'sm' })
    return true
  }

  // J. CHARTS & VISUALIZATION
  if (p.item.includes('chart') || p.item === 'calendar-heatmap' || p.item === 'progress-comparison' || p.item === 'chart-legend') {
    return buildRichChartCard(root, p, t, entry.name)
  }

  // F, I, K — Clean Tailored Builders for Editors, Dashboards, Reviews, Onboarding, Privacy, Audio
  const card = box(root, entry.name, { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 })
  const top = box(card, 'Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
  text(top, { value: label || entry.name, size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  badgeNode(top, t, v || entry.category, 'Secondary')
  text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true })

  if (p.item === 'layers-panel' || p.item === 'task-list' || p.item === 'setup-checklist' || p.item === 'privacy-controls') {
    ;[
      'Primary Container · Auto Layout',
      'Header & Actions Row',
      'Responsive Content Body',
    ].forEach((rowTxt, idx) => {
      if (p.item === 'privacy-controls') toggleRow(card, t, rowTxt, idx < 2)
      else checkRow(card, t, rowTxt, { checked: idx < 2 })
    })
  } else if (p.item === 'rich-text-editor' || p.item === 'block-editor' || p.item === 'code-editor' || p.item === 'split-code-editor' || p.item === 'diff-editor') {
    const bar = box(card, 'Toolbar', { mode: 'HORIZONTAL', fillWidth: true, padding: 6, gap: 6, fill: t.surface, radius: 6 })
    ;['B', 'I', 'U', '</>', 'Preview'].forEach((btnTxt) => badgeNode(bar, t, btnTxt, 'Outline'))
    fieldNode(card, t, 'Content', p.item.includes('code') ? 'export const Component = () => <Card />' : 'Start writing editable content…', { multi: true })
  } else if (p.item === 'device-management' || p.item === 'active-sessions-card' || p.item === 'review-item') {
    const row = box(card, 'Detail row', { mode: 'HORIZONTAL', fillWidth: true, padding: 8, fill: t.surface, radius: 6, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(row, { value: p.item === 'review-item' ? '★★★★★  “Cleanest Figma Auto Layout library!”' : 'Linux Desktop · Chrome · Current session', size: 12, color: t.fg, weight: 'Medium', fillWidth: true })
    badgeNode(row, t, p.item === 'review-item' ? '✓ Verified' : 'Active', 'Outline')
  } else {
  const foot = box(card, 'Footer', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(foot, { value: `Level: ${entry.level || 'composition'}`, size: 11, color: t.muted, fillWidth: true })
    buttonNode(foot, t, 'Action', { style: 'outline', hugWidth: true, size: 'sm' })
  }
  return true
}

export function buildRichChartCard(
  root: ComponentNode,
  p: InsertParams,
  t: ThemeTokens,
  fallbackTitle: string
): boolean {
  const id = p.item
  const label = p.label
  const v = p.variant

  if (id === 'chart-legend') {
    const row = box(root, 'Legend', { mode: 'HORIZONTAL', hugWidth: true, gap: 14, wrap: true })
    ;[
      ['Desktop (64%)', t.fg],
      ['Mobile (24%)', t.blue],
      ['Tablet (12%)', t.success],
    ].forEach(([nameStr, col]) => {
      const item = box(row, nameStr, { mode: 'HORIZONTAL', hugWidth: true, gap: 6, counterAlign: 'CENTER' })
      const d = figma.createEllipse(); item.appendChild(d); d.name = 'Dot'; d.resize(10, 10); d.fills = [paint(col)]
      text(item, { value: nameStr, size: 12, color: t.fg, weight: 'Medium' })
    })
    return true
  }

  const card = box(root, fallbackTitle, {
    mode: 'VERTICAL',
    fillWidth: true,
    padding: 20,
    gap: 14,
    fill: t.bg,
    stroke: t.border,
    radius: t.radiusCard ?? 12,
  })

  // Rich header + KPI metric + delta pill
  const hdr = box(card, 'Chart Header', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', gap: 12 })
  const titleWrap = box(hdr, 'Titles', { mode: 'VERTICAL', fillWidth: true, gap: 3 })
  text(titleWrap, { value: label || fallbackTitle, size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  text(titleWrap, { value: '128,420 total sessions · Last 6 months', size: 12, color: t.muted, fillWidth: true })
  badgeNode(hdr, t, v && v !== 'Full' ? `${v} · +18.4%` : '+18.4%', 'Secondary')

  // Legend row
  const legend = box(card, 'Series Legend', { mode: 'HORIZONTAL', fillWidth: true, gap: 16, wrap: true, counterAlign: 'CENTER' })
  ;[
    ['Primary', t.fg],
    ['Benchmark', t.blue],
    ['Target', t.success],
  ].forEach(([lblTxt, col]) => {
    const item = box(legend, lblTxt, { mode: 'HORIZONTAL', hugWidth: true, gap: 6, counterAlign: 'CENTER' })
    const dot = figma.createEllipse(); item.appendChild(dot); dot.name = 'Dot'; dot.resize(8, 8); dot.fills = [paint(col)]
    text(item, { value: lblTxt, size: 11, color: t.muted, weight: 'Medium' })
  })

  if (id === 'bar-chart-horizontal' || id === 'progress-comparison' || id === 'funnel-chart') {
    const rowsData =
      id === 'funnel-chart'
        ? [
            { name: 'Site Visits', val: '42.4k', pct: 95, col: t.fg },
            { name: 'Sign Ups', val: '26.8k', pct: 68, col: t.blue },
            { name: 'Activated', val: '15.2k', pct: 46, col: t.blue },
            { name: 'Paid Plan', val: '6.9k', pct: 26, col: t.success },
          ]
        : [
            { name: 'Chrome', val: '58.2k', pct: 86, col: t.fg },
            { name: 'Safari', val: '34.1k', pct: 62, col: t.blue },
            { name: 'Firefox', val: '19.8k', pct: 42, col: t.success },
            { name: 'Edge', val: '16.3k', pct: 34, col: t.muted },
          ]
    const plot = box(card, 'Plot Rows', { mode: 'VERTICAL', fillWidth: true, padding: 14, gap: 10, fill: t.surfaceHover, stroke: t.border, radius: 10 })
    rowsData.forEach((r) => {
      const row = box(plot, r.name, { mode: 'VERTICAL', fillWidth: true, gap: 4 })
      const meta = box(row, 'Row Meta', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(meta, { value: r.name, size: 12, color: t.fg, weight: 'Medium' })
      text(meta, { value: `${r.val} (${r.pct}%)`, size: 12, color: t.muted, weight: 'Semi Bold' })
      const track = box(row, 'Track', { mode: 'HORIZONTAL', fillWidth: true, h: 10, fill: t.surface, radius: 99 })
      const bar = figma.createRectangle(); track.appendChild(bar); bar.name = r.name; bar.resize(Math.max(24, Math.round(r.pct * 3.2)), 10); bar.cornerRadius = 99; bar.fills = [paint(r.col)]
    })
    return true
  }

  if (id === 'donut-chart-card' || id === 'gauge-chart' || id === 'radar-chart') {
    const split = box(card, 'Radial Plot', { mode: 'HORIZONTAL', fillWidth: true, padding: 16, gap: 18, fill: t.surfaceHover, stroke: t.border, radius: 10, counterAlign: 'CENTER' })
    const ring = box(split, 'Donut Ring', { mode: 'VERTICAL', w: 112, h: 112, fill: t.bg, stroke: t.blue, radius: 99, align: 'CENTER', counterAlign: 'CENTER' })
    ring.strokeWeight = 10
    text(ring, { value: id === 'gauge-chart' ? '86 / 100' : '78.4%', size: 18, color: t.fg, weight: 'Semi Bold', align: 'CENTER' })
    text(ring, { value: id === 'gauge-chart' ? 'Excellent' : 'Growth', size: 11, color: t.success, weight: 'Medium', align: 'CENTER' })
    const col = box(split, 'Breakdown', { mode: 'VERTICAL', fillWidth: true, gap: 8 })
    ;[
      ['Desktop App', '64% · 82.1k', t.fg],
      ['Mobile Web', '24% · 30.8k', t.blue],
      ['Referral / Direct', '12% · 15.5k', t.success],
    ].forEach(([lblStr, valStr, accent]) => {
      const r = box(col, lblStr, { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(r, { value: `●  ${lblStr}`, size: 12, color: t.fg, weight: 'Medium' })
      text(r, { value: valStr, size: 12, color: accent, weight: 'Semi Bold' })
    })
    return true
  }

  // Spacious responsive vertical column / area / candlestick plot with full-width columns, values & X labels
  const plot = box(card, 'Plot Area', {
    mode: 'HORIZONTAL',
    fillWidth: true,
    h: 176,
    padding: [14, 14, 10, 14],
    gap: 10,
    fill: t.surfaceHover,
    stroke: t.border,
    radius: 10,
    counterAlign: 'MAX',
  })

  const series = [
    { m: 'Jan', v: '18k', h: 58, h2: 30 },
    { m: 'Feb', v: '26k', h: 86, h2: 42 },
    { m: 'Mar', v: '22k', h: 72, h2: 36 },
    { m: 'Apr', v: '34k', h: 110, h2: 50 },
    { m: 'May', v: '29k', h: 94, h2: 44 },
    { m: 'Jun', v: '38k', h: 122, h2: 56 },
  ]

  series.forEach((pt, idx) => {
    const col = box(plot, pt.m, { mode: 'VERTICAL', fillWidth: true, gap: 5, counterAlign: 'CENTER', align: 'MAX' })
    text(col, { value: pt.v, size: 10, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
    const b1 = figma.createRectangle()
    col.appendChild(b1)
    b1.name = `${pt.m} Primary`
    b1.resize(28, pt.h)
    b1.layoutSizingHorizontal = 'FILL'
    b1.cornerRadius = 4
    const fillCol =
      id === 'candlestick-chart'
        ? idx % 2 === 0 ? t.success : t.destructive
        : idx === series.length - 1
          ? t.blue
          : idx % 2 === 1
            ? t.blue
            : t.fg
    b1.fills = [paint(fillCol)]
    if (v?.includes('Stacked') || id === 'stacked-bar-chart') {
      const b2 = figma.createRectangle()
      col.appendChild(b2)
      b2.name = `${pt.m} Base`
      b2.resize(28, pt.h2)
      b2.layoutSizingHorizontal = 'FILL'
      b2.cornerRadius = 4
      b2.fills = [paint(t.surface)]
    }
    text(col, { value: pt.m, size: 11, color: t.muted, weight: 'Medium', align: 'CENTER', fillWidth: true })
  })

  return true
}
