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

function accordionGroup(
  root: ComponentNode,
  t: ThemeTokens,
  expanded: boolean,
  apple: boolean,
  label: string,
  variant: string
): void {
  const titles = apple
    ? ['Display', 'Performance', 'Battery life']
    : ['Is it accessible?', 'Can I customize it?', 'Is it reusable?']
  const answers = apple
    ? [
        'Brighter, with deeper blacks. A vivid display that makes every detail feel remarkably real.',
        'Power for your biggest ideas, with a fast and efficient experience.',
        'Designed to keep going, wherever the day takes you.',
      ]
    : [
        'Designed with clear labels and generous spacing. Add prototype interactions to demonstrate keyboard and pointer behavior.',
        'Yes. Every text, color, border, and layout remains editable and responsive in Figma.',
        'Yes. This is a local Figma component. Resize it freely or create instances.',
      ]
  const allCollapsed = variant === 'All Collapsed' || !expanded

  titles.forEach((title, i) => {
    const open = !allCollapsed && i === 0
    if (apple) {
      const f = box(root, `${open ? 'Expanded' : 'Collapsed'} / ${title}`, {
        mode: 'VERTICAL',
        fillWidth: open || variant !== 'Compact Pills',
        hugWidth: !open && variant === 'Compact Pills',
        padding: open ? 20 : [14, 20],
        gap: 10,
        fill: t.surface,
        radius: 28,
      })
      const row = box(f, 'Trigger', {
        mode: 'HORIZONTAL',
        fillWidth: open || variant !== 'Compact Pills',
        hugWidth: !open && variant === 'Compact Pills',
        gap: 12,
        counterAlign: 'CENTER',
      })
      text(row, { value: open ? '−' : '⊕', size: 18, color: t.fg, weight: 'Regular' })
      text(row, {
        value: i === 0 && label ? label : title,
        size: 16,
        color: t.fg,
        weight: 'Medium',
        fillWidth: open || variant !== 'Compact Pills',
      })
      if (open) {
        text(f, { value: answers[i], size: 14, color: t.muted, weight: 'Regular', fillWidth: true })
      }
    } else {
      const f = box(root, `${open ? 'Expanded' : 'Collapsed'} / ${title}`, {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: [12, 4],
        gap: 10,
      })
      const row = box(f, 'Trigger', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 12,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(row, {
        value: i === 0 && label ? label : title,
        size: 14,
        color: t.fg,
        weight: 'Medium',
        fillWidth: true,
      })
      text(row, { value: open ? '−' : '+', size: 16, color: t.muted, weight: 'Regular' })
      if (open) {
        text(f, { value: answers[i], size: 14, color: t.muted, weight: 'Regular', fillWidth: true })
      }
      line(f, t.border)
    }
  })
}

export function buildExisting23(root: ComponentNode, p: InsertParams, t: ThemeTokens): boolean {
  const label = p.label
  const variant = p.variant

  switch (p.item) {
    case 'button': {
      if (variant === 'Primary + Secondary') {
        const row = box(root, 'Button pair', { mode: 'HORIZONTAL', hugWidth: true, gap: 8, counterAlign: 'CENTER' })
        buttonNode(row, t, label || 'Continue', { style: 'primary', hugWidth: true })
        buttonNode(row, t, 'Secondary', { style: 'outline', hugWidth: true })
      } else {
        const styleMap: Record<string, 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost'> = {
          Default: 'primary',
          Secondary: 'secondary',
          Outline: 'outline',
          Destructive: 'destructive',
          Ghost: 'ghost',
        }
        buttonNode(root, t, label || (variant === 'Default' ? 'Button' : variant), {
          style: styleMap[variant] || 'primary',
          hugWidth: true,
        })
      }
      return true
    }

    case 'badge': {
      const v = (['Default', 'Secondary', 'Outline', 'Destructive'].includes(variant)
        ? variant
        : 'Default') as 'Default' | 'Secondary' | 'Outline' | 'Destructive'
      badgeNode(root, t, label || 'Badge', v)
      return true
    }

    case 'input': {
      fieldNode(root, t, label || 'Email', 'you@example.com', {
        helper: variant === 'With Helper' ? 'We will never share your email.' : undefined,
        error: variant === 'Error' ? 'Please enter a valid email address.' : undefined,
        disabled: variant === 'Disabled',
      })
      return true
    }

    case 'textarea': {
      fieldNode(root, t, label || 'Message', 'Type your message here.', {
        multi: true,
        helper: variant === 'With Counter' ? '0 / 280 characters' : undefined,
        error: variant === 'Error' ? 'Message must be at least 10 characters.' : undefined,
      })
      return true
    }

    case 'select': {
      const group = box(root, 'Select field', { mode: 'VERTICAL', fillWidth: true, gap: 6 })
      text(group, { value: label || 'Framework', size: 13, color: t.fg, weight: 'Medium', fillWidth: true })
      const trigger = box(group, 'Select trigger', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: [10, 12],
        gap: 8,
        fill: t.bg,
        stroke: t.border,
        radius: 6,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(trigger, {
        value: variant === 'With Options Open' ? 'Next.js' : 'Select an option',
        size: 14,
        color: variant === 'With Options Open' ? t.fg : t.muted,
        fillWidth: true,
      })
      text(trigger, { value: '⌄', size: 14, color: t.muted })

      if (variant === 'With Options Open') {
        const list = box(group, 'Options popover', {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 4,
          gap: 2,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
        })
        ;['Next.js', 'Remix', 'Astro', 'SvelteKit'].forEach((opt, idx) => {
          const item = box(list, opt, {
            mode: 'HORIZONTAL',
            fillWidth: true,
            padding: [8, 10],
            gap: 8,
            fill: idx === 0 ? t.surface : undefined,
            radius: 5,
            align: 'SPACE_BETWEEN',
          })
          text(item, { value: opt, size: 13, color: t.fg, weight: idx === 0 ? 'Medium' : 'Regular', fillWidth: true })
          if (idx === 0) text(item, { value: '✓', size: 12, color: t.fg })
        })
      }
      return true
    }

    case 'checkbox': {
      checkRow(root, t, label || 'Accept terms and conditions', {
        checked: variant !== 'Unchecked',
        subtitle:
          variant === 'With Description'
            ? 'You agree to our Terms of Service and Privacy Policy.'
            : undefined,
      })
      return true
    }

    case 'switch': {
      if (variant === 'Card Row') {
        const card = box(root, 'Switch card', {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 16,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
        })
        toggleRow(card, t, label || 'Marketing emails', true, 'Receive emails about new products and updates.')
      } else {
        toggleRow(root, t, label || 'Airplane mode', variant !== 'Off')
      }
      return true
    }

    case 'radio': {
      const options = [
        { name: label || 'Default option', desc: 'Balanced density for desktop & tablet.' },
        { name: 'Comfortable', desc: 'Extra breathing room around controls.' },
        { name: 'Compact', desc: 'Tighter spacing for data-heavy views.' },
      ]
      options.forEach((opt, i) => {
        if (variant === 'Card Options') {
          const card = box(root, opt.name, {
            mode: 'VERTICAL',
            fillWidth: true,
            padding: 12,
            fill: i === 0 ? t.surface : t.bg,
            stroke: i === 0 ? t.fg : t.border,
            radius: 8,
          })
          checkRow(card, t, opt.name, { checked: i === 0, radio: true, subtitle: opt.desc })
        } else {
          checkRow(root, t, opt.name, { checked: i === 0, radio: true })
        }
      })
      return true
    }

    case 'tabs': {
      const labels = variant === '3 Tabs' ? ['Account', 'Password', 'Billing'] : ['Account', 'Password']
      if (variant === 'Underline') {
        const row = box(root, 'Tab underline list', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          gap: 16,
        })
        labels.forEach((s, i) => {
          const tab = box(row, s, {
            mode: 'VERTICAL',
            hugWidth: true,
            padding: [6, 2],
            gap: 6,
          })
          text(tab, { value: s, size: 14, color: i === 0 ? t.fg : t.muted, weight: 'Medium' })
          if (i === 0) line(tab, t.fg, 40)
        })
        line(root, t.border)
      } else {
        const row = box(root, 'Tab list', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: 4,
          gap: 4,
          fill: t.surface,
          radius: 8,
        })
        labels.forEach((s, i) => {
          const tab = box(row, s, {
            mode: 'HORIZONTAL',
            fillWidth: true,
            padding: [7, 10],
            gap: 0,
            fill: i === 0 ? t.bg : undefined,
            radius: 6,
            align: 'CENTER',
            counterAlign: 'CENTER',
          })
          text(tab, {
            value: s,
            size: 13,
            color: i === 0 ? t.fg : t.muted,
            weight: 'Medium',
            align: 'CENTER',
            fillWidth: true,
          })
        })
      }
      const panel = box(root, 'Tab panel', { mode: 'VERTICAL', fillWidth: true, gap: 4 })
      text(panel, { value: label || 'Account settings', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      text(panel, { value: 'Make changes to your account here. Click save when done.', size: 13, color: t.muted, fillWidth: true })
      return true
    }

    case 'card': {
      outline(root, t.border)
      headingNode(root, t, label || 'Create project', 'Deploy your new project in one click.', 20)
      if (variant !== 'Simple Surface') {
        fieldNode(root, t, 'Name', 'My project')
        fieldNode(root, t, 'Framework', 'Select a framework  ⌄')
      } else {
        text(root, {
          value: 'Cards group related actions and content inside an editable Auto Layout surface.',
          size: 14,
          color: t.muted,
          fillWidth: true,
        })
      }
      if (variant === 'With Footer Split') {
        const footer = box(root, 'Footer', {
          mode: 'HORIZONTAL',
          fillWidth: true,
          gap: 8,
          align: 'SPACE_BETWEEN',
        })
        buttonNode(footer, t, 'Cancel', { style: 'outline', hugWidth: true })
        buttonNode(footer, t, 'Deploy', { style: 'primary', hugWidth: true })
      } else {
        buttonNode(root, t, 'Deploy', { style: 'primary', fillWidth: true })
      }
      return true
    }

    case 'alert': {
      const isErr = variant === 'Destructive'
      const isOk = variant === 'Success'
      const borderCol = isErr ? t.destructive : isOk ? t.success : t.border
      const titleCol = isErr ? t.destructive : isOk ? t.success : t.fg
      const iconChar = isErr ? '⚠' : isOk ? '✓' : 'ⓘ'

      const f = box(root, 'Alert', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        padding: 16,
        gap: 12,
        fill: t.bg,
        stroke: borderCol,
        radius: 8,
        counterAlign: 'MIN',
      })
      text(f, { value: iconChar, size: 15, color: titleCol, weight: 'Semi Bold' })
      const content = box(f, 'Content', { mode: 'VERTICAL', fillWidth: true, gap: 4 })
      text(content, {
        value: label || (isErr ? 'Error' : isOk ? 'Success' : 'Heads up!'),
        size: 14,
        color: titleCol,
        weight: 'Medium',
        fillWidth: true,
      })
      text(content, {
        value: isErr
          ? 'Your session has expired. Please sign in again.'
          : 'You can add editable components to your design.',
        size: 13,
        color: t.muted,
        fillWidth: true,
      })
      return true
    }

    case 'accordion':
    case 'apple': {
      accordionGroup(root, t, p.state === 'Expanded', p.item === 'apple', label, variant)
      return true
    }

    case 'dialog': {
      outline(root, t.border)
      const head = box(root, 'Dialog header', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 12,
        align: 'SPACE_BETWEEN',
        counterAlign: 'MIN',
      })
      const copy = box(head, 'Title group', { mode: 'VERTICAL', fillWidth: true, gap: 4 })
      text(copy, {
        value: label || (variant === 'Confirmation' ? 'Are you absolutely sure?' : 'Edit profile'),
        size: 18,
        color: t.fg,
        weight: 'Semi Bold',
        fillWidth: true,
      })
      text(copy, {
        value:
          variant === 'Confirmation'
            ? 'This action cannot be undone. This will permanently update your workspace.'
            : 'Make changes to your profile here. Click save when done.',
        size: 13,
        color: t.muted,
        fillWidth: true,
      })
      text(head, { value: '✕', size: 13, color: t.muted })

      if (variant !== 'Confirmation') {
        fieldNode(root, t, 'Name', 'Alex Morgan')
        fieldNode(root, t, 'Username', '@alex')
      }
      const actions = box(root, 'Actions', { mode: 'HORIZONTAL', fillWidth: true, gap: 8, align: 'MAX' })
      buttonNode(actions, t, 'Cancel', { style: 'outline', hugWidth: true })
      buttonNode(actions, t, variant === 'Confirmation' ? 'Continue' : 'Save changes', {
        style: 'primary',
        hugWidth: true,
      })
      return true
    }

    case 'dropdown': {
      const f = box(root, 'Dropdown menu', {
        mode: 'VERTICAL',
        fillWidth: true,
        padding: 6,
        gap: 2,
        fill: t.bg,
        stroke: t.border,
        radius: 8,
      })
      const items = [
        { text: label || 'My account', shortcut: '', header: true, sepAfter: true },
        { text: 'Profile', shortcut: '⇧⌘P' },
        { text: 'Billing', shortcut: '⌘B' },
        { text: 'Settings', shortcut: '⌘S', sepAfter: true },
        { text: 'Log out', shortcut: '⇧⌘Q' },
      ]
      items.forEach((it) => {
        const row = box(f, it.text, {
          mode: 'HORIZONTAL',
          fillWidth: true,
          padding: [7, 10],
          gap: 8,
          radius: 5,
          align: 'SPACE_BETWEEN',
          counterAlign: 'CENTER',
        })
        text(row, {
          value: it.text,
          size: 13,
          color: it.header ? t.muted : t.fg,
          weight: it.header ? 'Medium' : 'Regular',
          fillWidth: true,
        })
        if (variant === 'With Shortcuts' && it.shortcut) {
          text(row, { value: it.shortcut, size: 11, color: t.muted })
        }
        if (it.sepAfter) line(f, t.border)
      })
      return true
    }

    case 'progress': {
      const pct = variant === '25%' ? 0.25 : variant === '100%' ? 1 : 0.64
      const pctLabel = `${Math.round(pct * 100)}%`
      const header = box(root, 'Progress header', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        align: 'SPACE_BETWEEN',
      })
      text(header, { value: label || 'Upload progress', size: 14, color: t.fg, weight: 'Medium', fillWidth: true })
      text(header, { value: pctLabel, size: 13, color: t.muted, weight: 'Medium' })

      const track = box(root, 'Track', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        h: 8,
        gap: 0,
        fill: t.surface,
        radius: 99,
        clips: true,
      })
      const bar = figma.createRectangle()
      track.appendChild(bar)
      bar.name = 'Indicator'
      bar.resize(Math.max(12, Math.round((p.width - 48) * pct)), 8)
      bar.cornerRadius = 99
      bar.fills = [paint(t.fg)]
      if (pct === 1) bar.layoutSizingHorizontal = 'FILL'
      return true
    }

    case 'avatar': {
      const initials = (label || 'JD').slice(0, 2).toUpperCase()
      const makeAv = (parent: FrameNode | ComponentNode, code: string) => {
        const av = box(parent, `Avatar / ${code}`, {
          mode: 'HORIZONTAL',
          w: 44,
          h: 44,
          gap: 0,
          fill: t.surface,
          stroke: t.border,
          radius: 99,
          align: 'CENTER',
          counterAlign: 'CENTER',
        })
        text(av, { value: code, size: 14, color: t.fg, weight: 'Medium' })
      }
      if (variant === 'Avatar Group') {
        const row = box(root, 'Avatar group', { mode: 'HORIZONTAL', fillWidth: true, gap: 8 })
        ;[initials, 'AK', 'MR', '+4'].forEach((c) => makeAv(row, c))
      } else if (variant === 'With Label') {
        const row = box(root, 'Profile row', { mode: 'HORIZONTAL', fillWidth: true, gap: 12, counterAlign: 'CENTER' })
        makeAv(row, initials)
        const meta = box(row, 'Details', { mode: 'VERTICAL', fillWidth: true, gap: 2 })
        text(meta, { value: 'Jordan Doe', size: 14, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(meta, { value: '@jordandoe', size: 12, color: t.muted, fillWidth: true })
      } else {
        makeAv(root, initials)
      }
      return true
    }

    case 'table': {
      tableNode(root, t)
      return true
    }

    case 'pagination': {
      const row = box(root, 'Pagination', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        gap: 6,
        align: 'CENTER',
        counterAlign: 'CENTER',
        wrap: true,
      })
      const pages =
        variant === 'With Labels' ? ['‹ Prev', '1', '2', '3', 'Next ›'] : ['‹', '1', '2', '3', '›']
      pages.forEach((v, i) => {
        buttonNode(row, t, v, {
          style: i === 2 ? 'outline' : 'ghost',
          hugWidth: true,
          size: 'sm',
        })
      })
      return true
    }

    case 'login': {
      outline(root, t.border)
      headingNode(root, t, label || 'Welcome back', 'Enter your details to sign in.')
      if (variant !== 'Minimal') {
        buttonNode(root, t, 'Continue with Google', { style: 'outline', fillWidth: true })
        text(root, {
          value: 'OR CONTINUE WITH EMAIL',
          size: 11,
          color: t.muted,
          weight: 'Medium',
          align: 'CENTER',
          fillWidth: true,
        })
      }
      fieldNode(root, t, 'Email', 'you@example.com')
      fieldNode(root, t, 'Password', '••••••••')
      buttonNode(root, t, 'Sign in', { style: 'primary', fillWidth: true })
      text(root, {
        value: 'Don’t have an account? Sign up',
        size: 12,
        color: t.muted,
        align: 'CENTER',
        fillWidth: true,
      })
      return true
    }

    case 'pricing': {
      outline(root, variant === 'Highlighted' ? t.fg : t.border)
      const top = box(root, 'Tier header', {
        mode: 'HORIZONTAL',
        fillWidth: true,
        align: 'SPACE_BETWEEN',
        counterAlign: 'CENTER',
      })
      text(top, { value: label || 'Pro', size: 22, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      if (variant === 'Highlighted') badgeNode(top, t, 'Popular', 'Default')
      text(root, { value: 'For teams ready to do more.', size: 14, color: t.muted, fillWidth: true })
      text(root, { value: '$29 / month', size: 32, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      ;['Unlimited projects', 'Advanced analytics', 'Priority support'].forEach((v) =>
        checkRow(root, t, v, { checked: true })
      )
      buttonNode(root, t, 'Get started', { style: 'primary', fillWidth: true })
      text(root, { value: 'Billed monthly. Cancel anytime.', size: 12, color: t.muted, fillWidth: true })
      return true
    }

    case 'settings': {
      outline(root, t.border)
      headingNode(root, t, label || 'Notifications', 'Choose what you want to hear about.')
      toggleRow(
        root,
        t,
        'Product updates',
        true,
        variant === 'Compact' ? undefined : 'New releases, templates, and improvements.'
      )
      line(root, t.border)
      toggleRow(
        root,
        t,
        'Security alerts',
        true,
        variant === 'Compact' ? undefined : 'Important account sign-in and key alerts.'
      )
      line(root, t.border)
      toggleRow(
        root,
        t,
        'Marketing emails',
        false,
        variant === 'Compact' ? undefined : 'Tips, case studies, and seasonal events.'
      )
      buttonNode(root, t, 'Save preferences', { style: 'primary', fillWidth: true })
      return true
    }

    case 'dashboard': {
      headingNode(root, t, label || 'Overview', 'Your workspace at a glance.')
      const kpiRow = box(root, 'KPI row', {
        mode: variant === '2-Column KPIs + Table' ? 'HORIZONTAL' : 'VERTICAL',
        fillWidth: true,
        gap: 12,
      })
      const kpis =
        variant === '2-Column KPIs + Table'
          ? [
              { title: 'Total revenue', val: '$45,231.89', delta: '+20.1% from last month' },
              { title: 'Active users', val: '+2,350', delta: '+18.4% from last month' },
            ]
          : [{ title: 'Total revenue', val: '$45,231.89', delta: '+20.1% from last month' }]

      kpis.forEach((k) => {
        const stat = box(kpiRow, k.title, {
          mode: 'VERTICAL',
          fillWidth: true,
          padding: 18,
          gap: 6,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
        })
        text(stat, { value: k.title, size: 13, color: t.muted, weight: 'Medium', fillWidth: true })
        text(stat, { value: k.val, size: 24, color: t.fg, weight: 'Semi Bold', fillWidth: true })
        text(stat, { value: k.delta, size: 12, color: t.muted, fillWidth: true })
      })

      text(root, { value: 'Recent invoices', size: 16, color: t.fg, weight: 'Semi Bold', fillWidth: true })
      tableNode(root, t)
      return true
    }

    default:
      return false
  }
}
