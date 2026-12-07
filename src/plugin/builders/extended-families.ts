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

function metricTile(
  parent: FrameNode | ComponentNode,
  t: ThemeTokens,
  title: string,
  val: string,
  delta: string,
  accent?: string
): FrameNode {
  const f = box(parent, `KPI / ${title}`, {
    mode: 'VERTICAL',
    fillWidth: true,
    padding: 12,
    gap: 4,
    fill: t.bg,
    stroke: t.border,
    radius: t.radiusCard ?? 10,
  })
  text(f, { value: title, size: 11, color: t.muted, weight: 'Medium', fillWidth: true })
  text(f, { value: val, size: 18, color: t.fg, weight: 'Semi Bold', fillWidth: true })
  text(f, { value: delta, size: 11, color: accent || t.success, weight: 'Medium', fillWidth: true })
  return f
}

function progressBar(parent: FrameNode | ComponentNode, t: ThemeTokens, pct: number, accent?: string): void {
  const track = box(parent, 'Progress Track', {
    mode: 'HORIZONTAL',
    fillWidth: true,
    h: 7,
    fill: t.surface,
    radius: 99,
  })
  const fillW = Math.max(18, Math.round((240 * pct) / 100))
  const bar = figma.createRectangle()
  track.appendChild(bar)
  bar.name = 'Fill'
  bar.resize(fillW, 7)
  bar.cornerRadius = 99
  bar.fills = [paint(accent || t.fg)]
}

function qrMatrix(parent: FrameNode | ComponentNode, t: ThemeTokens, sizePx = 128): FrameNode {
  const frame = box(parent, 'QR Matrix', {
    mode: 'VERTICAL',
    w: sizePx,
    h: sizePx,
    padding: 10,
    gap: 4,
    fill: '#ffffff',
    stroke: t.border,
    radius: 10,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  const pattern = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
    [0, 1, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
  ]
  const cell = Math.floor((sizePx - 20 - 24) / 7)
  for (let r = 0; r < pattern.length; r++) {
    const row = box(frame, `QR Row ${r}`, { mode: 'HORIZONTAL', hugWidth: true, gap: 4 })
    for (let c = 0; c < pattern[r].length; c++) {
      const sq = figma.createRectangle()
      row.appendChild(sq)
      sq.name = `Module ${r}-${c}`
      sq.resize(cell, cell)
      sq.cornerRadius = 2
      sq.fills = [paint(pattern[r][c] ? '#09090b' : '#f4f4f5')]
    }
  }
  return frame
}

export function buildExtendedFamilies(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const id = p.item
  const entry = getEntryById(id)
  if (!entry) return false
  const label = p.label
  const v = p.variant

  // 1. ADVANCED MOBILE APP COMPONENTS (20)
  if (id === 'dynamic-island') {
    const darkIsland = box(root, 'Dynamic Island', {
      mode: 'HORIZONTAL',
      w: v === 'Expanded' ? 320 : 190,
      padding: [10, 16],
      gap: 12,
      fill: '#09090b',
      radius: 99,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
    })
    const left = box(darkIsland, 'Media', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
    const dot = figma.createEllipse(); left.appendChild(dot); dot.name = 'Cover'; dot.resize(20, 20); dot.fills = [paint('#0d99ff')]
    text(left, { value: label || (v === 'Expanded' ? '02:14  Design Sync' : '2:14'), size: 12, color: '#fafafa', weight: 'Semi Bold' })
    badgeNode(darkIsland, { ...t, surface: '#27272a', fg: '#22c55e', border: '#27272a' }, v === 'Minimal' ? '●' : 'Live')
    return true
  }

  if (id === 'live-activity' || id === 'lock-screen-widget' || id === 'battery-widget') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 15)
    if (id === 'live-activity') {
      const row = box(root, 'ETA Row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
      text(row, { value: v === 'Sports Score' ? 'LAL 108 — GSW 104' : 'Courier · 4 mins away', size: 13, color: t.fg, weight: 'Semi Bold' })
      badgeNode(row, t, v === 'Sports Score' ? 'Q4 · 1:42' : 'Arriving', 'Secondary')
      progressBar(root, t, 76, t.success)
      return true
    }
    if (id === 'battery-widget') {
      const grid = box(root, 'Devices', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      ;[
        ['Phone', '86%'],
        ['Watch', '64%'],
        ['Buds', '92%'],
      ].forEach(([dev, pct]) => metricTile(grid, t, dev, pct, 'Charging', t.success))
      return true
    }
    const row = box(root, 'Widgets', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
    metricTile(row, t, 'Weather', '72°F', 'Sunny Clear', t.blue)
    metricTile(row, t, 'Activity', '84%', 'Move Ring', t.success)
    return true
  }

  if (id === 'app-icon-grid') {
    outline(root, t.border)
    headingNode(root, t, label || 'Home Launcher', '4-column iOS/Android squircle grid', 14)
    const apps = ['Mail', 'Notes', 'Files', 'Music', 'Maps', 'Camera', 'Wallet', 'Clock']
    const colors = ['#0284c7', '#eab308', '#3b82f6', '#ec4899', '#16a34a', '#52525b', '#09090b', '#7c3aed']
    const grid = box(root, 'Icon Grid', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, wrap: true })
    apps.forEach((appName, idx) => {
      const tile = box(grid, `App / ${appName}`, { mode: 'VERTICAL', hugWidth: true, gap: 4, counterAlign: 'CENTER' })
      const ico = box(tile, 'Squircle', {
        mode: 'HORIZONTAL',
        w: 52,
        h: 52,
        fill: colors[idx],
        radius: 14,
        align: 'CENTER',
        counterAlign: 'CENTER',
      })
      text(ico, { value: appName.slice(0, 2).toUpperCase(), size: 15, color: '#ffffff', weight: 'Semi Bold' })
      text(tile, { value: appName, size: 11, color: t.fg, weight: 'Medium' })
    })
    return true
  }

  if (id === 'mobile-notification' || id === 'network-status' || id === 'pull-refresh' || id === 'gesture-hint') {
    const pill = box(root, entry.name, {
      mode: 'HORIZONTAL',
      fillWidth: true,
      padding: [10, 12],
      gap: 10,
      fill: id === 'network-status' ? t.destructive : t.bg,
      stroke: id === 'network-status' ? t.destructive : t.border,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
    })
    const left = box(pill, 'Info', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
    text(left, {
      value: label || entry.name,
      size: 13,
      color: id === 'network-status' ? t.destructiveFg : t.fg,
      weight: 'Semi Bold',
      fillWidth: true,
    })
    text(left, {
      value:
        id === 'network-status'
          ? 'Offline mode · Reconnecting to sync workspace'
          : id === 'pull-refresh'
            ? 'Refreshing latest feed updates…'
            : id === 'gesture-hint'
              ? 'Swipe up or left to switch cards'
              : 'Component shelf · v2.4 release ready to test',
      size: 11,
      color: id === 'network-status' ? t.destructiveFg : t.muted,
      fillWidth: true,
    })
    badgeNode(pill, t, id === 'network-status' ? 'Retry' : 'Now')
    return true
  }

  if (id === 'permission-request' || id === 'biometric-auth' || id === 'device-pairing' || id === 'app-update-prompt') {
    outline(root, t.border)
    const iconWell = box(root, 'Icon Emblem', {
      mode: 'HORIZONTAL',
      w: 52,
      h: 52,
      fill: t.blueBg,
      radius: 99,
      align: 'CENTER',
      counterAlign: 'CENTER',
    })
    text(iconWell, {
      value: id === 'biometric-auth' ? '⌘' : id === 'device-pairing' ? 'ᛒ' : id === 'app-update-prompt' ? '↑' : '◎',
      size: 20,
      color: t.blue,
      weight: 'Semi Bold',
    })
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 17)
    if (id === 'device-pairing') {
      const stats = box(root, 'Hardware Info', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      metricTile(stats, t, 'Left Earbud', '94%', 'Ready')
      metricTile(stats, t, 'Case', '82%', 'USB-C')
    }
    const acts = box(root, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
    buttonNode(acts, t, id === 'biometric-auth' ? 'Unlock with Face ID' : id === 'app-update-prompt' ? 'Update Now' : id === 'device-pairing' ? 'Connect' : 'Allow Access', { style: 'primary', fillWidth: true })
    buttonNode(acts, t, 'Later', { style: 'outline', hugWidth: true })
    return true
  }

  if (id === 'pin-keypad') {
    outline(root, t.border)
    headingNode(root, t, label || 'Enter Passcode', `${v || '4-Digit'} mobile security keypad`, 16)
    const dots = box(root, 'PIN Dots', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, align: 'CENTER' })
    const count = v === '6-Digit' ? 6 : 4
    for (let i = 0; i < count; i++) {
      const d = figma.createEllipse()
      dots.appendChild(d)
      d.name = `Dot ${i + 1}`
      d.resize(12, 12)
      d.fills = [paint(i < 2 ? t.fg : t.border)]
    }
    const grid = box(root, 'Keypad Rows', { mode: 'VERTICAL', fillWidth: true, gap: 8, counterAlign: 'CENTER' })
    ;[
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['*', '0', '⌫'],
    ].forEach((rowKeys, rIdx) => {
      const r = box(grid, `Row ${rIdx}`, { mode: 'HORIZONTAL', hugWidth: true, gap: 12 })
      rowKeys.forEach((k) => {
        const keyBtn = box(r, `Key ${k}`, {
          mode: 'HORIZONTAL',
          w: 58,
          h: 44,
          fill: t.surface,
          stroke: t.border,
          radius: 99,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(keyBtn, { value: k, size: 16, color: t.fg, weight: 'Semi Bold' })
      })
    })
    return true
  }

  if (id === 'swipe-card-stack' || id === 'snap-bottom-sheet' || id === 'onboarding-slider') {
    outline(root, t.border)
    if (id === 'snap-bottom-sheet') {
      const handle = box(root, 'Handle', { mode: 'HORIZONTAL', fillWidth: true, align: 'CENTER' })
      const bar = figma.createRectangle(); handle.appendChild(bar); bar.name = 'Grabber'; bar.resize(40, 4); bar.cornerRadius = 99; bar.fills = [paint(t.border)]
    }
    const previewWell = box(root, 'Stage Block', {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: 18,
      gap: 6,
      fill: t.surface,
      stroke: t.border,
      radius: 12,
    })
    badgeNode(previewWell, t, v || entry.defaultVariant, 'Outline')
    text(previewWell, { value: label || entry.name, size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    text(previewWell, { value: entry.description.split('.')[0], size: 12, color: t.muted, fillWidth: true })
    const row = box(root, 'Footer Row', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER', gap: 8 })
    buttonNode(row, t, id === 'swipe-card-stack' ? 'Pass' : 'Skip', { style: 'outline', hugWidth: true })
    buttonNode(row, t, id === 'swipe-card-stack' ? 'Save Match' : 'Continue', { style: 'primary', fillWidth: true })
    return true
  }

  if (id === 'qr-scanner' || id === 'qr-code-card' || id === 'qr-share-panel' || id === 'qr-payment-card') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    const center = box(root, 'QR Wrapper', { mode: 'VERTICAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
    qrMatrix(center, t, 124)
    if (id === 'qr-payment-card') {
      badgeNode(center, t, 'Total Due: $48.00', 'Secondary')
    }
    const acts = box(root, 'QR Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
    buttonNode(acts, t, id === 'qr-scanner' ? 'Flashlight On' : 'Copy Link', { style: 'outline', fillWidth: true })
    buttonNode(acts, t, id === 'qr-payment-card' ? 'Confirm Paid' : 'Share QR', { style: 'primary', fillWidth: true })
    return true
  }

  if (id === 'bluetooth-device-picker') {
    outline(root, t.border)
    headingNode(root, t, label || 'Bluetooth Devices', 'Nearby wireless peripherals', 16)
    toggleRow(root, t, 'Studio Headphones Pro', true, 'Connected · 88% Battery')
    toggleRow(root, t, 'Desk Mechanical Keyboard', false, 'Paired · 95% Battery')
    toggleRow(root, t, 'Living Room Display', false, 'Available nearby')
    return true
  }

  // 2. ADVANCED DESIGN-SYSTEM COMPONENTS (15)
  if (id === 'design-token-viewer' || id === 'token-export-panel') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    tableNode(root, t, [
      ['Token', 'Light', 'Dark'],
      ['--bg-primary', '#FFFFFF', '#09090B'],
      ['--fg-default', '#09090B', '#FAFAFA'],
      ['--radius-md', '8px', '8px'],
    ])
    if (id === 'token-export-panel') {
      const code = box(root, 'Code Export', { mode: 'VERTICAL', fillWidth: true, padding: 10, gap: 4, fill: t.surface, stroke: t.border, radius: 8 })
      text(code, { value: `:root { --radius: 0.5rem; --primary: ${t.fg}; }`, size: 11, color: t.fg, fillWidth: true })
      buttonNode(root, t, `Copy ${v || 'CSS'}`, { style: 'primary', fillWidth: true })
    }
    return true
  }

  if (id === 'color-token-palette' || id === 'theme-token-editor' || id === 'contrast-checker') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    const swatches = box(root, 'Swatch Strip', { mode: 'HORIZONTAL', fillWidth: true, gap: 6 })
    ;['#09090b', '#0284c7', '#16a34a', '#7c3aed', '#f59e0b', '#dc2626'].forEach((hex, idx) => {
      const sw = box(swatches, `Swatch ${idx + 1}`, { mode: 'VERTICAL', fillWidth: true, h: 42, fill: hex, radius: 8, padding: 6, align: 'MAX' })
      text(sw, { value: `${(idx + 1) * 100}`, size: 10, color: '#ffffff', weight: 'Semi Bold' })
    })
    if (id === 'contrast-checker') {
      const score = box(root, 'WCAG Score', { mode: 'HORIZONTAL', fillWidth: true, padding: 10, fill: t.successBg, radius: 8, align: 'SPACE_BETWEEN' })
      text(score, { value: 'Contrast Ratio 14.8 : 1', size: 13, color: t.success, weight: 'Semi Bold' })
      badgeNode(score, t, 'WCAG AAA', 'Default')
    } else if (id === 'theme-token-editor') {
      toggleRow(root, t, 'Dark Surface Palette', t.dark, 'Sync Figma local variables')
      buttonNode(root, t, 'Apply Theme Tokens', { style: 'primary', fillWidth: true })
    }
    return true
  }

  if (id === 'type-scale-preview' || id === 'spacing-scale' || id === 'shadow-token-gallery' || id === 'radius-selector') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'type-scale-preview') {
      ;[
        ['H1 / Display', '30px Semi Bold', 22],
        ['H2 / Heading', '20px Semi Bold', 17],
        ['Body / Copy', '14px Regular', 14],
        ['Caption', '11px Medium', 11],
      ].forEach(([lblTxt, meta, sz]) => {
        const r = box(root, String(lblTxt), { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
        text(r, { value: String(lblTxt), size: Number(sz), color: t.fg, weight: 'Semi Bold' })
        text(r, { value: String(meta), size: 11, color: t.muted })
      })
      return true
    }
    if (id === 'spacing-scale') {
      ;[4, 8, 16, 24, 32, 48].forEach((sp) => {
        const r = box(root, `${sp}px`, { mode: 'HORIZONTAL', fillWidth: true, gap: 10, counterAlign: 'CENTER' })
        text(r, { value: `${sp}px`, size: 11, color: t.muted, width: 38 })
        const bar = figma.createRectangle(); r.appendChild(bar); bar.name = `Bar ${sp}`; bar.resize(sp * 3.5, 10); bar.cornerRadius = 4; bar.fills = [paint(t.blue)]
      })
      return true
    }
    const row = box(root, 'Specimens', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, wrap: true })
    ;[0, 6, 12, 24].forEach((rad) => {
      const tile = box(row, `Token ${rad}`, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 12,
        fill: t.surface,
        stroke: t.border,
        radius: id === 'radius-selector' ? rad : 10,
        counterAlign: 'CENTER',
      })
      text(tile, { value: id === 'radius-selector' ? `${rad}px` : `elev-${rad || 'xs'}`, size: 12, color: t.fg, weight: 'Semi Bold' })
    })
    return true
  }

  if (id === 'variant-matrix' || id === 'component-properties' || id === 'design-doc-card' || id === 'breakpoint-preview' || id === 'component-comparison' || id === 'design-system-changelog') {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'variant-matrix') {
      const r1 = box(root, 'Primary Row', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      buttonNode(r1, t, 'SM', { style: 'primary', size: 'sm', hugWidth: true })
      buttonNode(r1, t, 'Default', { style: 'primary', size: 'md', hugWidth: true })
      buttonNode(r1, t, 'Outline', { style: 'outline', size: 'md', hugWidth: true })
      return true
    }
    if (id === 'component-properties') {
      fieldNode(root, t, 'Variant', 'Primary')
      toggleRow(root, t, 'Has Leading Icon', true, 'Boolean property')
      toggleRow(root, t, 'Disabled State', false, 'Boolean property')
      return true
    }
    if (id === 'design-doc-card' || id === 'component-comparison' || id === 'breakpoint-preview') {
      const cols = box(root, 'Split Columns', { mode: 'HORIZONTAL', fillWidth: true, gap: 10 })
      metricTile(cols, t, id === 'breakpoint-preview' ? 'Mobile' : id === 'component-comparison' ? 'Version 1.0' : 'Do ✓', id === 'breakpoint-preview' ? '375px' : 'Primary CTA', 'Auto Layout Hug', t.success)
      metricTile(cols, t, id === 'breakpoint-preview' ? 'Desktop' : id === 'component-comparison' ? 'Version 2.0' : 'Don’t ✕', id === 'breakpoint-preview' ? '1280px' : 'High Contrast', 'Fixed vs Responsive', t.blue)
      return true
    }
    tableNode(root, t, [
      ['Version', 'Type', 'Summary'],
      ['v2.4.0', 'Added', 'New mobile & style tokens'],
      ['v2.3.1', 'Fixed', 'Responsive button wrapping'],
    ])
    return true
  }

  // 3. SPECIALIZED INDUSTRY VERTICALS (40)
  // Healthcare (8)
  if (
    id === 'patient-summary-card' ||
    id === 'appointment-calendar' ||
    id === 'prescription-card' ||
    id === 'medical-history-timeline' ||
    id === 'health-metric-card' ||
    id === 'doctor-profile-card' ||
    id === 'lab-result-card' ||
    id === 'vital-signs-panel'
  ) {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'vital-signs-panel' || id === 'health-metric-card') {
      const grid = box(root, 'Vitals Grid', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      metricTile(grid, t, 'Heart Rate', '72 bpm', 'Normal Range', t.success)
      metricTile(grid, t, 'Blood Pressure', '118/76', 'Optimal mmHg', t.success)
      if (id === 'vital-signs-panel') metricTile(grid, t, 'SpO2', '99%', 'Room Air', t.blue)
      return true
    }
    if (id === 'lab-result-card' || id === 'medical-history-timeline') {
      tableNode(root, t, [
        ['Marker', 'Value', 'Status'],
        ['Hemoglobin A1c', '5.3%', 'Normal'],
        ['Vitamin D', '42 ng/mL', 'Optimal'],
      ])
      return true
    }
    const metaRow = box(root, 'Clinical Summary', { mode: 'HORIZONTAL', fillWidth: true, padding: 10, fill: t.surface, radius: 8, align: 'SPACE_BETWEEN' })
    text(metaRow, { value: id === 'prescription-card' ? 'Amoxicillin 500mg · 2x Daily' : id === 'doctor-profile-card' ? 'Dr. Elena Lin · Cardiology (4.9★)' : 'Next Visit · Thu 10:30 AM', size: 12, color: t.fg, weight: 'Semi Bold' })
    badgeNode(metaRow, t, id === 'prescription-card' ? '2 Refills' : 'Verified', 'Secondary')
    buttonNode(root, t, id === 'prescription-card' ? 'Request Refill' : id === 'appointment-calendar' ? 'Confirm Slot' : 'Open Chart', { style: 'primary', fillWidth: true })
    return true
  }

  // Banking & Fintech (8)
  if (
    id === 'bank-account-card' ||
    id === 'credit-score-meter' ||
    id === 'bank-transfer-form' ||
    id === 'savings-goal-card' ||
    id === 'budget-category-card' ||
    id === 'investment-portfolio' ||
    id === 'payment-activity-feed' ||
    id === 'financial-statement'
  ) {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'credit-score-meter' || id === 'savings-goal-card' || id === 'budget-category-card') {
      const kpi = box(root, 'Score / Goal', { mode: 'HORIZONTAL', fillWidth: true, align: 'SPACE_BETWEEN' })
      text(kpi, { value: id === 'credit-score-meter' ? '792 / 850' : id === 'savings-goal-card' ? '$8,400 / $10,000' : '$1,240 / $1,800', size: 20, color: t.fg, weight: 'Semi Bold' })
      badgeNode(kpi, t, id === 'credit-score-meter' ? 'Excellent +12' : 'On Track', 'Secondary')
      progressBar(root, t, id === 'credit-score-meter' ? 88 : 74, t.success)
      return true
    }
    if (id === 'payment-activity-feed' || id === 'financial-statement' || id === 'investment-portfolio') {
      tableNode(root, t, [
        ['Item', 'Category', 'Amount'],
        [id === 'investment-portfolio' ? 'AAPL · 12 sh' : 'Stripe Payout', id === 'investment-portfolio' ? '+2.4%' : 'Income', '+$2,480.00'],
        [id === 'investment-portfolio' ? 'VOO · 18 sh' : 'Cloud Hosting', id === 'investment-portfolio' ? '+1.1%' : 'Infra', '-$149.00'],
      ])
      return true
    }
    if (id === 'bank-transfer-form') {
      fieldNode(root, t, 'Recipient', '@alex.morgan')
      fieldNode(root, t, 'Amount (USD)', '$450.00')
      buttonNode(root, t, 'Send Instant Transfer', { style: 'primary', fillWidth: true })
      return true
    }
    metricTile(root, t, 'Checking •••• 4829', '$24,890.50', '+$3,200 this month', t.success)
    buttonNode(root, t, 'Transfer Funds', { style: 'primary', fillWidth: true })
    return true
  }

  // Travel & Hospitality (8)
  if (
    id === 'flight-booking-card' ||
    id === 'hotel-booking-card' ||
    id === 'travel-itinerary' ||
    id === 'boarding-pass' ||
    id === 'hotel-room-selector' ||
    id === 'trip-expense-card' ||
    id === 'travel-destination-card' ||
    id === 'booking-confirmation'
  ) {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    const strip = box(root, 'Travel Strip', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, fill: t.surface, radius: 8, align: 'SPACE_BETWEEN', counterAlign: 'CENTER' })
    text(strip, {
      value:
        id === 'flight-booking-card' || id === 'boarding-pass'
          ? 'SFO  ────────►  NRT   (Nonstop 11h 15m)'
          : id === 'trip-expense-card'
            ? 'Total Trip Spend: $1,840'
            : 'Tokyo Grand · Oct 14 – Oct 19 · 4.9 ★',
      size: 13,
      color: t.fg,
      weight: 'Semi Bold',
    })
    badgeNode(strip, t, id === 'boarding-pass' ? 'Gate B14' : id === 'booking-confirmation' ? 'PNR #8K92' : '$640', 'Secondary')
    if (id === 'boarding-pass') qrMatrix(root, t, 88)
    else buttonNode(root, t, id === 'hotel-room-selector' ? 'Select King Suite ($240/nt)' : 'Manage Reservation', { style: 'primary', fillWidth: true })
    return true
  }

  // Education & E-learning (8)
  if (
    id === 'course-card' ||
    id === 'course-progress' ||
    id === 'lesson-sidebar' ||
    id === 'video-lesson-player' ||
    id === 'quiz-question-card' ||
    id === 'exam-timer' ||
    id === 'certificate-card' ||
    id === 'student-grade-table'
  ) {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'student-grade-table') {
      tableNode(root, t, [
        ['Module', 'Score', 'Grade'],
        ['Design Tokens', '96 / 100', 'A'],
        ['Auto Layout Pro', '92 / 100', 'A-'],
      ])
      return true
    }
    if (id === 'quiz-question-card') {
      checkRow(root, t, 'Option A: Fixed container width', { checked: false, radio: true })
      checkRow(root, t, 'Option B: Horizontal FILL + Vertical HUG', { checked: true, radio: true })
      buttonNode(root, t, 'Check Answer', { style: 'primary', fillWidth: true })
      return true
    }
    if (id === 'exam-timer') {
      const row = box(root, 'Clock Pill', { mode: 'HORIZONTAL', fillWidth: true, padding: 12, fill: t.surface, radius: 8, align: 'SPACE_BETWEEN' })
      text(row, { value: 'Time Remaining', size: 12, color: t.muted, weight: 'Medium' })
      badgeNode(row, t, v?.includes('Warning') ? '01:58 Left' : '44:12 Left', v?.includes('Warning') ? 'Destructive' : 'Secondary')
      return true
    }
    progressBar(root, t, 68, t.blue)
    buttonNode(root, t, id === 'certificate-card' ? 'Download Verified Credential' : 'Continue Module 4', { style: 'primary', fillWidth: true })
    return true
  }

  // Real Estate (8)
  if (
    id === 'property-listing-card' ||
    id === 'property-gallery' ||
    id === 'property-details' ||
    id === 'mortgage-calculator' ||
    id === 'property-comparison' ||
    id === 'agent-contact-card' ||
    id === 'property-map-card' ||
    id === 'property-amenities'
  ) {
    outline(root, t.border)
    const banner = box(root, 'Property Media', { mode: 'VERTICAL', fillWidth: true, h: 72, padding: 12, fill: t.surface, radius: 8, align: 'MAX' })
    badgeNode(banner, t, id === 'mortgage-calculator' ? 'Est. $4,280 / mo' : '$1,280,000 · 3 Bd · 2.5 Ba', 'Secondary')
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 15)
    if (id === 'property-comparison') {
      tableNode(root, t, [
        ['Listing', 'SqFt', 'Price'],
        ['742 Evergreen Ave', '2,140', '$1.28M'],
        ['88 Oak Terrace', '1,860', '$1.09M'],
      ])
      return true
    }
    if (id === 'property-amenities') {
      const tagsRow = box(root, 'Amenities', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
      ;['EV Charger', 'Central AC', 'Solar Roof', 'Hardwood', 'Fiber 2Gbps'].forEach((am) => badgeNode(tagsRow, t, am))
      return true
    }
    buttonNode(root, t, id === 'agent-contact-card' ? 'Message Listing Agent' : 'Schedule Private Tour', { style: 'primary', fillWidth: true })
    return true
  }

  // 4. ADVANCED INTERACTION COMPONENTS (18)
  if (
    id === 'sortable-list' ||
    id === 'sortable-kanban' ||
    id === 'nested-sortable-tree' ||
    id === 'split-panel' ||
    id === 'multi-step-wizard' ||
    id === 'command-palette-advanced' ||
    id === 'spotlight-preview' ||
    id === 'infinite-feed' ||
    id === 'swipeable-carousel' ||
    id === 'multi-select-list' ||
    id === 'comparison-slider' ||
    id === 'radial-menu' ||
    id === 'long-press-menu' ||
    id === 'selection-toolbar' ||
    id === 'undo-history' ||
    id === 'image-hotspots' ||
    id === 'step-progress-tracker' ||
    id === 'floating-window'
  ) {
    outline(root, t.border)
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 15)
    if (id === 'selection-toolbar' || id === 'radial-menu' || id === 'step-progress-tracker') {
      const bar = box(root, 'Toolbar Strip', { mode: 'HORIZONTAL', fillWidth: true, gap: 6, wrap: true })
      const btns =
        id === 'selection-toolbar'
          ? ['Bold', 'Italic', 'Highlight', 'Comment', 'AI ✨']
          : id === 'radial-menu'
            ? ['New', 'Search', 'Share', 'Pin', 'Export']
            : ['1. Account ✓', '2. Workspace ●', '3. Invite']
      btns.forEach((bTxt, idx) => buttonNode(bar, t, bTxt, { style: idx === 1 ? 'primary' : 'outline', size: 'sm', hugWidth: true }))
      return true
    }
    if (id === 'sortable-kanban' || id === 'split-panel' || id === 'spotlight-preview') {
      const split = box(root, 'Multi-Pane', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
      metricTile(split, t, id === 'sortable-kanban' ? 'To Do (4)' : 'Sidebar / Input', id === 'spotlight-preview' ? '⌘ Button.tsx' : 'Drag Slot 1', 'Active pane')
      metricTile(split, t, id === 'sortable-kanban' ? 'In Review (2)' : 'Preview Pane', id === 'spotlight-preview' ? 'Auto Layout Preview' : 'Drop Zone 2', 'Editable panel', t.blue)
      return true
    }
    if (id === 'multi-select-list' || id === 'nested-sortable-tree' || id === 'sortable-list' || id === 'undo-history') {
      checkRow(root, t, id === 'undo-history' ? '● Updated corner radius to 12px' : '⋮⋮  Hero Section Component', { checked: true })
      checkRow(root, t, id === 'undo-history' ? '○ Renamed Frame → Button / Primary' : '⋮⋮  Pricing Grid Container', { checked: id === 'multi-select-list' })
      checkRow(root, t, id === 'undo-history' ? '○ Synced Light / Dark tokens' : '⋮⋮  Footer Navigation Links', { checked: false })
      return true
    }
    buttonNode(root, t, id === 'multi-step-wizard' ? 'Continue to Step 2 →' : 'Trigger Interaction', { style: 'primary', fillWidth: true })
    return true
  }

  // 5. UNIQUE & NICHE UI COMPONENTS (20 — excluding qr-* already built)
  if (
    id === 'browser-mockup' ||
    id === 'desktop-window' ||
    id === 'terminal-prompt' ||
    id === 'device-frame' ||
    id === 'website-preview' ||
    id === 'keyboard-shortcut-overlay' ||
    id === 'changelog-timeline' ||
    id === 'version-history-panel' ||
    id === 'feedback-widget' ||
    id === 'cookie-preferences' ||
    id === 'maintenance-countdown' ||
    id === 'referral-card' ||
    id === 'loyalty-points' ||
    id === 'achievement-popup' ||
    id === 'gamification-leaderboard' ||
    id === 'streak-tracker' ||
    id === 'map-legend' ||
    id === 'pricing-calculator'
  ) {
    outline(root, t.border)
    if (id === 'browser-mockup' || id === 'desktop-window' || id === 'terminal-prompt') {
      const chrome = box(root, 'Window Chrome', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [8, 12],
        gap: 8,
        fill: id === 'terminal-prompt' ? '#18181b' : t.surface,
        stroke: t.border,
        radius: 8,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      const dots = box(chrome, 'Traffic Lights', { mode: 'HORIZONTAL', hugWidth: true, gap: 5 })
      ;['#ef4444', '#f59e0b', '#22c55e'].forEach((c) => {
        const dot = figma.createEllipse(); dots.appendChild(dot); dot.name = 'Dot'; dot.resize(9, 9); dot.fills = [paint(c)]
      })
      text(chrome, {
        value: label || (id === 'terminal-prompt' ? 'zsh — component-shelf' : 'https://app.component-shelf.dev'),
        size: 11,
        color: id === 'terminal-prompt' ? '#a1a1aa' : t.muted,
      })
      const body = box(root, 'Viewport Body', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 14,
        gap: 6,
        fill: id === 'terminal-prompt' ? '#09090b' : t.bg,
        stroke: t.border,
        radius: 8,
      })
      text(body, {
        value: id === 'terminal-prompt' ? '$ npx component-shelf add auth-card\n✓ Inserted responsive Auto Layout nodes' : 'Responsive workspace viewport · Ready to customize',
        size: 12,
        color: id === 'terminal-prompt' ? '#22c55e' : t.fg,
        fillWidth: true,
      })
      return true
    }

    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    if (id === 'streak-tracker') {
      const days = box(root, '7-Day Streak', { mode: 'HORIZONTAL', fillWidth: true, gap: 6 })
      ;['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, idx) => {
        const pill = box(days, d, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: [6, 4],
          fill: idx < 5 ? t.fg : t.surface,
          radius: 8,
          counterAlign: 'CENTER',
        })
        text(pill, { value: d, size: 11, color: idx < 5 ? t.inverse : t.muted, weight: 'Semi Bold' })
      })
      return true
    }
    if (id === 'gamification-leaderboard' || id === 'keyboard-shortcut-overlay' || id === 'changelog-timeline') {
      tableNode(root, t, [
        ['Entry', 'Detail', 'Badge'],
        [id === 'keyboard-shortcut-overlay' ? 'Command Palette' : '#1  Alex Morgan', id === 'keyboard-shortcut-overlay' ? '⌘ + K' : '4,820 XP', 'Top'],
        [id === 'keyboard-shortcut-overlay' ? 'Insert Variant' : '#2  Maya Chen', id === 'keyboard-shortcut-overlay' ? '⌘ + Enter' : '4,390 XP', 'Active'],
      ])
      return true
    }
    if (id === 'cookie-preferences') {
      toggleRow(root, t, 'Essential Cookies', true, 'Required for session state')
      toggleRow(root, t, 'Product Analytics', false, 'Anonymous UI telemetry')
      buttonNode(root, t, 'Save Privacy Preferences', { style: 'primary', fillWidth: true })
      return true
    }
    metricTile(root, t, id === 'pricing-calculator' ? '15 Team Seats (Annual)' : id === 'maintenance-countdown' ? 'ETA Back Online' : entry.name, id === 'pricing-calculator' ? '$240 / mo' : id === 'maintenance-countdown' ? '00:18:42' : '+250 XP Unlocked', 'Live editable value', t.blue)
    buttonNode(root, t, id === 'referral-card' ? 'Copy Invite URL' : id === 'feedback-widget' ? 'Submit Feedback' : 'Action CTA', { style: 'primary', fillWidth: true })
    return true
  }

  // 6. VISUAL AESTHETIC STYLE VARIATIONS (20)
  if (id.startsWith('style-')) {
    outline(root, t.border)
    badgeNode(root, t, v || entry.name, 'Outline')
    headingNode(root, t, label || entry.name, entry.description.split('.')[0], 16)
    const sample = box(root, 'Style Sample Box', {
      mode: 'VERTICAL',
      fillWidth: true,
      padding: 14,
      gap: 10,
      fill: t.surface,
      stroke: t.border,
      radius: t.radiusCard ?? 10,
    })
    text(sample, { value: `${entry.name} · Editable Layers`, size: 13, color: t.fg, weight: 'Semi Bold', fillWidth: true })
    const btnRow = box(sample, 'Style Controls', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
    buttonNode(btnRow, t, 'Primary Action', { style: 'primary', fillWidth: true })
    buttonNode(btnRow, t, 'Secondary', { style: 'outline', hugWidth: true })
    return true
  }

  return false
}
