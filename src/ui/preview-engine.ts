import { ComponentEntry } from '../catalog/types'

export interface PreviewConfig {
  theme: 'Light' | 'Dark'
  width: number
  label: string
  state: 'Expanded' | 'Collapsed'
  variant: string
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

function btn(text: string, variant: 'primary' | 'outline' | 'secondary' | 'destructive' | 'ghost' = 'primary', onClick?: () => void): HTMLButtonElement {
  const b = el('button', `pv-btn pv-btn-${variant}`, text)
  b.type = 'button'
  if (onClick) b.addEventListener('click', onClick)
  return b
}

export function renderThumbnail(entry: ComponentEntry): HTMLElement {
  const wrap = el('div', 'pv-thumb')
  const id = entry.id

  if (id === 'button' || id === 'copy-button' || id === 'status-button') {
    const row = el('div', 'pv-thumb-row')
    row.appendChild(el('span', 'pv-mini-btn', id === 'copy-button' ? 'Copy' : id === 'status-button' ? '✓ Done' : 'Continue'))
    if (id === 'button') row.appendChild(el('span', 'pv-mini-btn outline', 'Cancel'))
    wrap.appendChild(row)
  } else if (id === 'button-group' || id === 'toggle' || id === 'toggle-group' || id === 'theme-switcher') {
    const grp = el('div', 'pv-mini-seg')
    const labels = id === 'theme-switcher' ? ['◐', '☀', '☾'] : id === 'toggle' ? ['B'] : ['A', 'B', 'C']
    labels.forEach((l, i) => grp.appendChild(el('span', i === 0 ? 'active' : '', l)))
    wrap.appendChild(grp)
  } else if (id === 'badge' || id === 'kbd' || id === 'github-stars') {
    wrap.appendChild(el('span', 'pv-mini-pill', id === 'kbd' ? '⌘ K' : id === 'github-stars' ? '★ 4.2k' : 'New feature'))
  } else if (id === 'input' || id === 'textarea' || id === 'select' || id === 'native-select' || id === 'combobox' || id === 'date-picker' || id === 'field' || id === 'input-group' || id === 'label' || id === 'search-bar' || id === 'message' || id === 'newsletter-box') {
    const box = el('div', 'pv-mini-box')
    box.appendChild(el('div', 'pv-mini-line short'))
    box.appendChild(el('div', 'pv-mini-input', id === 'select' || id === 'native-select' || id === 'combobox' ? 'Select ⌄' : id === 'date-picker' ? '📅 Dec 6' : id === 'search-bar' ? '⌕ Search ⌘K' : id === 'message' ? 'Ask anything… ↑' : 'you@example.com'))
    wrap.appendChild(box)
  } else if (id === 'attachment') {
    const box = el('div', 'pv-mini-box')
    box.appendChild(el('div', 'pv-mini-card', '📎 Drop files or click'))
    box.appendChild(el('div', 'pv-mini-card dim', '📄 design-tokens.json  ✕'))
    wrap.appendChild(box)
  } else if (id === 'alert-dialog-button' || id === 'alert-dialog') {
    const box = el('div', 'pv-mini-box')
    box.appendChild(el('div', 'pv-mini-card', 'Are you sure?'))
    const row = el('div', 'pv-thumb-row')
    row.appendChild(el('span', 'pv-mini-btn outline', 'Cancel'))
    row.appendChild(el('span', 'pv-mini-btn', 'Confirm'))
    box.appendChild(row)
    wrap.appendChild(box)
  } else if (id === 'input-otp') {
    const row = el('div', 'pv-thumb-row')
    ;['4', '8', '2', '•'].forEach((d) => row.appendChild(el('span', 'pv-mini-otp', d)))
    wrap.appendChild(row)
  } else if (id === 'checkbox' || id === 'switch' || id === 'radio' || id === 'settings' || id === 'consent-manager') {
    const box = el('div', 'pv-mini-box')
    const r1 = el('div', 'pv-thumb-row')
    r1.appendChild(el('span', id === 'switch' || id === 'settings' || id === 'consent-manager' ? 'pv-mini-switch on' : 'pv-mini-check'))
    r1.appendChild(el('div', 'pv-mini-line'))
    box.appendChild(r1)
    const r2 = el('div', 'pv-thumb-row')
    r2.appendChild(el('span', id === 'switch' || id === 'settings' || id === 'consent-manager' ? 'pv-mini-switch' : 'pv-mini-check empty'))
    r2.appendChild(el('div', 'pv-mini-line short'))
    box.appendChild(r2)
    wrap.appendChild(box)
  } else if (id === 'tabs' || id === 'line-nav' || id === 'breadcrumb' || id === 'pagination' || id === 'menubar' || id === 'navigation-menu') {
    const row = el('div', 'pv-mini-seg')
    const items = id === 'pagination' ? ['‹', '1', '2', '›'] : ['Tab 1', 'Tab 2', 'Tab 3']
    items.forEach((t, i) => row.appendChild(el('span', i === 1 || (id !== 'pagination' && i === 0) ? 'active' : '', t)))
    wrap.appendChild(row)
  } else if (id === 'accordion' || id === 'apple' || id === 'collapsible') {
    const stack = el('div', 'pv-mini-box')
    stack.appendChild(el('div', `pv-mini-card ${id === 'apple' ? 'pill' : ''}`, '− Expanded item'))
    stack.appendChild(el('div', `pv-mini-card dim ${id === 'apple' ? 'pill' : ''}`, '+ Collapsed'))
    wrap.appendChild(stack)
  } else if (id === 'bookshelf') {
    const shelf = el('div', 'pv-thumb-row')
    const cover = el('div', 'pv-mini-book open', 'UI')
    shelf.appendChild(cover)
    ;['#0f172a', '#b91c1c', '#065f46', '#374151'].forEach((c) => {
      const sp = el('div', 'pv-mini-book')
      sp.style.background = c
      shelf.appendChild(sp)
    })
    wrap.appendChild(shelf)
  } else if (id === 'chart' || id === 'github-contributions') {
    const bars = el('div', 'pv-thumb-bars')
    ;[40, 72, 54, 92, 68, 86].forEach((h) => {
      const b = el('span')
      b.style.height = `${Math.round(h * 0.36)}px`
      if (id === 'github-contributions') b.style.background = '#22c55e'
      bars.appendChild(b)
    })
    wrap.appendChild(bars)
  } else if (id === 'progress' || id === 'slider' || id === 'slide-to-unlock') {
    const trk = el('div', 'pv-mini-track')
    const fill = el('div', 'pv-mini-track-fill')
    trk.appendChild(fill)
    wrap.appendChild(trk)
  } else if (id === 'avatar') {
    const row = el('div', 'pv-thumb-row')
    ;['JD', 'AK'].forEach((c) => row.appendChild(el('span', 'pv-mini-avatar', c)))
    wrap.appendChild(row)
  } else if (id === 'table' || id === 'data-table' || id === 'calendar') {
    const tbl = el('div', 'pv-mini-table')
    for (let i = 0; i < 3; i++) {
      const r = el('div', i === 0 ? 'pv-mini-tr head' : 'pv-mini-tr')
      r.appendChild(el('span'))
      r.appendChild(el('span'))
      r.appendChild(el('span'))
      tbl.appendChild(r)
    }
    wrap.appendChild(tbl)
  } else if (id === 'ipod-classic') {
    const ipod = el('div', 'pv-mini-ipod')
    ipod.appendChild(el('div', 'scr'))
    ipod.appendChild(el('div', 'whl'))
    wrap.appendChild(ipod)
  } else if (id === 'payment-card') {
    const pc = el('div', 'pv-mini-paycard')
    pc.appendChild(el('div', 'chip'))
    pc.appendChild(el('span', '', '•••• 4242'))
    wrap.appendChild(pc)
  } else {
    const card = el('div', 'pv-mini-box')
    card.appendChild(el('div', 'pv-mini-line'))
    card.appendChild(el('div', 'pv-mini-line short'))
    card.appendChild(el('div', 'pv-mini-line mid'))
    wrap.appendChild(card)
  }

  return wrap
}

export function renderInteractivePreview(
  host: HTMLElement,
  entry: ComponentEntry,
  cfg: PreviewConfig,
  onEvent: (msg: string) => void
): void {
  host.innerHTML = ''
  const root = el('div', `pv-stage-card ${cfg.theme === 'Dark' ? 'pv-dark' : 'pv-light'}`)
  root.style.width = `${Math.min(cfg.width, 720)}px`
  root.style.maxWidth = '100%'
  host.appendChild(root)

  const id = entry.id
  const lbl = cfg.label.trim()
  const v = cfg.variant

  // 1. BUTTONS & ACTIONS
  if (id === 'button') {
    const map: Record<string, 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost'> = {
      Default: 'primary',
      Secondary: 'secondary',
      Outline: 'outline',
      Destructive: 'destructive',
      Ghost: 'ghost',
    }
    let clicks = 0
    if (v === 'Primary + Secondary') {
      const b1 = btn(lbl || 'Continue', 'primary', () => {
        clicks++
        b1.textContent = `${lbl || 'Continue'} (${clicks})`
        onEvent(`Clicked primary button (${clicks})`)
      })
      const b2 = btn('Secondary', 'outline', () => onEvent('Clicked secondary button'))
      root.appendChild(b1)
      root.appendChild(b2)
    } else {
      const b = btn(lbl || v, map[v] || 'primary', () => {
        clicks++
        b.textContent = `${lbl || v} (${clicks})`
        onEvent(`Clicked ${v} button`)
      })
      root.appendChild(b)
    }
    return
  }

  if (id === 'copy-button') {
    let timer: number | undefined
    const b = btn(lbl || '⧉  Copy snippet', v === 'Ghost' ? 'ghost' : 'outline', () => {
      b.textContent = '✓  Copied to clipboard'
      onEvent('Copied snippet in preview')
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        b.textContent = lbl || '⧉  Copy snippet'
      }, 1500)
    })
    root.appendChild(b)
    return
  }

  if (id === 'status-button') {
    const states = ['Idle', 'Loading', 'Success', 'Error']
    let idx = Math.max(0, states.indexOf(v))
    const renderState = () => {
      const cur = states[idx]
      b.className = `pv-btn pv-btn-${cur === 'Error' ? 'destructive' : cur === 'Idle' ? 'primary' : 'outline'}`
      b.textContent =
        lbl ||
        (cur === 'Loading' ? '◌  Deploying…' : cur === 'Error' ? '✕  Deploy failed' : cur === 'Idle' ? 'Deploy changes' : '✓  Deployed')
    }
    const b = btn('', 'primary', () => {
      idx = (idx + 1) % states.length
      renderState()
      onEvent(`Status cycled to ${states[idx]}`)
    })
    renderState()
    root.appendChild(b)
    return
  }

  if (id === 'button-group') {
    const grp = el('div', 'pv-seg-group')
    const items = v === 'Split Action' ? [lbl || 'Deploy', '⌄'] : ['Archive', 'Report', 'Delete']
    items.forEach((name, idx) => {
      const b = btn(name, idx === 0 && v === 'Split Action' ? 'primary' : 'outline', () => {
        onEvent(`Triggered "${name}"`)
      })
      grp.appendChild(b)
    })
    root.appendChild(grp)
    return
  }

  if (id === 'toggle' || id === 'toggle-group') {
    const items = id === 'toggle' ? [lbl || 'B'] : v === 'View Mode' ? ['Grid', 'List', 'Kanban'] : ['B', 'I', 'U', 'S']
    const row = el('div', 'pv-row wrap')
    const active = new Set<number>(v === 'Default' && id === 'toggle' ? [] : [0])
    const buttons: HTMLButtonElement[] = []
    const sync = () => {
      buttons.forEach((b, i) => b.classList.toggle('active', active.has(i)))
    }
    items.forEach((it, i) => {
      const b = el('button', 'pv-toggle-btn', it)
      b.type = 'button'
      b.addEventListener('click', () => {
        if (id === 'toggle' || v !== 'View Mode') {
          if (active.has(i)) active.delete(i)
          else active.add(i)
        } else {
          active.clear()
          active.add(i)
        }
        sync()
        onEvent(`Toggled "${it}" (${active.has(i) ? 'on' : 'off'})`)
      })
      buttons.push(b)
      row.appendChild(b)
    })
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'badge') {
    const row = el('div', 'pv-row wrap')
    const variants = ['Default', 'Secondary', 'Outline', 'Destructive']
    let idx = Math.max(0, variants.indexOf(v))
    const badge = el('button', `pv-badge ${variants[idx].toLowerCase()}`, lbl || 'New feature')
    badge.type = 'button'
    badge.addEventListener('click', () => {
      idx = (idx + 1) % variants.length
      badge.className = `pv-badge ${variants[idx].toLowerCase()}`
      onEvent(`Badge style: ${variants[idx]}`)
    })
    row.appendChild(badge)
    row.appendChild(el('span', 'pv-muted-xs', 'Click badge to cycle variants'))
    root.appendChild(row)
    return
  }

  // 2. FORMS & INPUTS
  if (id === 'input' || id === 'field' || id === 'textarea' || id === 'input-group' || id === 'label') {
    const group = el('div', 'pv-stack sm')
    const labelText = lbl || (id === 'field' ? 'Username' : id === 'textarea' ? 'Message' : id === 'label' ? 'Email address *' : 'Email')
    group.appendChild(el('label', 'pv-label', labelText))
    if (id === 'textarea') {
      const ta = el('textarea', 'pv-input pv-textarea')
      ta.placeholder = 'Type your message here.'
      const counter = el('div', 'pv-muted-xs', '0 / 280 characters')
      ta.addEventListener('input', () => {
        counter.textContent = `${ta.value.length} / 280 characters`
      })
      group.appendChild(ta)
      if (v === 'With Counter') group.appendChild(counter)
      if (v === 'Error') group.appendChild(el('div', 'pv-err-txt', 'Message must be at least 10 characters.'))
    } else if (id === 'input-group') {
      const row = el('div', 'pv-input-group')
      row.appendChild(el('span', 'pv-addon', v === 'Search + Kbd' ? '⌕' : 'https://'))
      const inp = el('input', 'pv-input bare')
      inp.placeholder = v === 'Search + Kbd' ? 'Search docs…' : 'example.com'
      row.appendChild(inp)
      row.appendChild(btn(v === 'Search + Kbd' ? '⌘K' : 'Check', v === 'Search + Kbd' ? 'outline' : 'primary', () => {
        onEvent(`Submitted: ${inp.value || inp.placeholder}`)
      }))
      group.appendChild(row)
    } else if (id === 'label' && v === 'Inline Checkbox') {
      const row = el('label', 'pv-check-row')
      const cb = el('input')
      cb.type = 'checkbox'
      cb.checked = true
      cb.addEventListener('change', () => onEvent(`Checkbox: ${cb.checked}`))
      row.appendChild(cb)
      row.appendChild(el('span', '', lbl || 'Accept terms and conditions'))
      root.appendChild(row)
      return
    } else {
      const inp = el('input', `pv-input ${v === 'Error' ? 'err' : ''}`)
      inp.placeholder = id === 'field' ? 'aaryan' : 'you@example.com'
      inp.disabled = v === 'Disabled'
      inp.addEventListener('input', () => onEvent(`Input value: "${inp.value}"`))
      group.appendChild(inp)
      if (v === 'Error') group.appendChild(el('div', 'pv-err-txt', 'Please enter a valid value.'))
      else if (v === 'With Helper' || id === 'field') group.appendChild(el('div', 'pv-muted-xs', 'Helper text remains editable in Figma.'))
    }
    root.appendChild(group)
    return
  }

  if (id === 'input-otp') {
    root.appendChild(el('label', 'pv-label', lbl || 'One-time password'))
    const row = el('div', 'pv-row center')
    const defaults = v === 'Empty' ? ['', '', '', '', '', ''] : ['4', '8', '2', '9', '1', '0']
    const inputs: HTMLInputElement[] = []
    defaults.forEach((val, idx) => {
      if (idx === 3) row.appendChild(el('span', 'pv-muted-xs', '–'))
      const boxInp = el('input', 'pv-otp-box')
      boxInp.maxLength = 1
      boxInp.value = val
      boxInp.addEventListener('input', () => {
        if (boxInp.value && idx < 5) inputs[idx + 1].focus()
        onEvent(`OTP: ${inputs.map((x) => x.value || '_').join('')}`)
      })
      boxInp.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !boxInp.value && idx > 0) inputs[idx - 1].focus()
      })
      inputs.push(boxInp)
      row.appendChild(boxInp)
    })
    root.appendChild(row)
    return
  }

  if (id === 'checkbox' || id === 'switch' || id === 'radio' || id === 'consent-manager' || id === 'settings') {
    if (id === 'checkbox') {
      let checked = v !== 'Unchecked'
      const row = el('label', 'pv-check-row')
      const cb = el('input')
      cb.type = 'checkbox'
      cb.checked = checked
      cb.addEventListener('change', () => {
        checked = cb.checked
        onEvent(`Checkbox ${checked ? 'checked' : 'unchecked'}`)
      })
      row.appendChild(cb)
      const txt = el('div', 'pv-stack xs')
      txt.appendChild(el('span', 'pv-strong', lbl || 'Accept terms and conditions'))
      if (v === 'With Description') txt.appendChild(el('span', 'pv-muted-xs', 'You agree to our Terms of Service and Privacy Policy.'))
      row.appendChild(txt)
      root.appendChild(row)
      return
    }
    if (id === 'radio') {
      const opts = [lbl || 'Default option', 'Comfortable', 'Compact']
      let sel = 0
      const list = el('div', 'pv-stack sm')
      opts.forEach((o, i) => {
        const row = el('label', `pv-check-row ${v === 'Card Options' ? 'card' : ''}`)
        const r = el('input')
        r.type = 'radio'
        r.name = 'pv-radio'
        r.checked = i === sel
        r.addEventListener('change', () => {
          sel = i
          onEvent(`Selected radio: ${o}`)
        })
        row.appendChild(r)
        row.appendChild(el('span', '', o))
        list.appendChild(row)
      })
      root.appendChild(list)
      return
    }
    const titles =
      id === 'switch'
        ? [[lbl || 'Airplane mode', v !== 'Off']]
        : id === 'consent-manager'
          ? [
              ['Essential cookies', true],
              ['Analytics', true],
              ['Marketing', false],
            ]
          : [
              ['Product updates', true],
              ['Security alerts', true],
              ['Marketing emails', false],
            ]
    if (id !== 'switch') {
      root.appendChild(el('div', 'pv-title', lbl || (id === 'consent-manager' ? 'Cookie preferences' : 'Notifications')))
    }
    titles.forEach(([tName, initOn]) => {
      let on = Boolean(initOn)
      const row = el('div', 'pv-row between')
      row.appendChild(el('span', 'pv-strong', String(tName)))
      const sw = el('button', `pv-switch ${on ? 'on' : ''}`)
      sw.type = 'button'
      sw.innerHTML = '<span></span>'
      sw.addEventListener('click', () => {
        on = !on
        sw.classList.toggle('on', on)
        onEvent(`${tName}: ${on ? 'On' : 'Off'}`)
      })
      row.appendChild(sw)
      root.appendChild(row)
    })
    if (id === 'consent-manager' || id === 'settings') {
      root.appendChild(btn(id === 'consent-manager' ? 'Save consent' : 'Save preferences', 'primary', () => onEvent('Preferences saved in preview')))
    }
    return
  }

  if (id === 'select' || id === 'combobox' || id === 'dropdown' || id === 'share-menu' || id === 'context-menu') {
    const isMenu = id === 'dropdown' || id === 'share-menu' || id === 'context-menu'
    let open = v === 'With Options Open' || v === 'Dropdown Open' || v === 'Menu Open' || v === 'With Menu Open'
    let chosen = lbl || (id === 'select' ? 'Select an option' : id === 'combobox' ? 'Next.js' : id === 'share-menu' ? '↗ Share component' : 'Open menu')
    const opts =
      id === 'share-menu'
        ? ['Copy link', 'Share on X', 'Share on LinkedIn', 'Send via email']
        : id === 'context-menu'
          ? ['Back (⌘[)', 'Forward (⌘])', 'Reload (⌘R)', 'Save Page As…']
          : id === 'dropdown'
            ? ['Profile (⇧⌘P)', 'Billing (⌘B)', 'Settings (⌘S)', 'Log out']
            : ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

    const trigger = btn(`${chosen}  ⌄`, 'outline', () => {
      open = !open
      menu.style.display = open ? 'flex' : 'none'
      onEvent(`${open ? 'Opened' : 'Closed'} ${entry.name}`)
    })
    if (id === 'context-menu') {
      trigger.textContent = 'Right-click or click target to toggle menu'
      trigger.oncontextmenu = (e) => {
        e.preventDefault()
        open = !open
        menu.style.display = open ? 'flex' : 'none'
      }
    }
    root.appendChild(trigger)

    const menu = el('div', 'pv-popover-list')
    menu.style.display = open ? 'flex' : 'none'
    let searchInp: HTMLInputElement | null = null
    if (id === 'combobox') {
      searchInp = el('input', 'pv-input')
      searchInp.placeholder = 'Filter frameworks…'
      menu.appendChild(searchInp)
    }
    const listWrap = el('div', 'pv-stack xs')
    const renderItems = (q = '') => {
      listWrap.innerHTML = ''
      opts
        .filter((o) => o.toLowerCase().includes(q.toLowerCase()))
        .forEach((o) => {
          const item = el('button', `pv-menu-item ${o === chosen ? 'active' : ''}`, o)
          item.type = 'button'
          item.addEventListener('click', () => {
            chosen = o
            if (!isMenu) trigger.textContent = `${o}  ⌄`
            open = false
            menu.style.display = 'none'
            onEvent(`Selected "${o}"`)
          })
          listWrap.appendChild(item)
        })
    }
    renderItems()
    if (searchInp) searchInp.addEventListener('input', () => renderItems(searchInp!.value))
    menu.appendChild(listWrap)
    root.appendChild(menu)
    return
  }

  // 3. TABS, NAV, CODE BLOCK COMMAND, ACCORDIONS, BOOKSHELF
  if (id === 'tabs' || id === 'line-nav' || id === 'theme-switcher' || id === 'code-block-command') {
    const names =
      id === 'code-block-command'
        ? ['pnpm', 'npm', 'yarn', 'bun']
        : id === 'theme-switcher'
          ? ['System', 'Light', 'Dark']
          : id === 'line-nav'
            ? ['Overview', 'Components', 'Blocks', 'Docs']
            : v === '3 Tabs'
              ? ['Account', 'Password', 'Billing']
              : ['Account', 'Password']
    let activeIdx = Math.max(0, names.indexOf(v))
    if (id === 'line-nav') activeIdx = 1

    const bar = el('div', id === 'line-nav' || v === 'Underline' ? 'pv-line-tabs' : 'pv-seg-bar')
    const body = el('div', 'pv-tab-body')

    const sync = () => {
      Array.from(bar.children).forEach((c, idx) => c.classList.toggle('active', idx === activeIdx))
      if (id === 'code-block-command') {
        const pm = names[activeIdx]
        const prefix = pm === 'npm' ? 'npx' : pm === 'bun' ? 'bunx --bun' : pm === 'yarn' ? 'yarn dlx' : 'pnpm dlx'
        body.textContent = lbl || `${prefix} shadcn@latest add @ncdai/bookshelf`
      } else if (id === 'theme-switcher') {
        body.textContent = `Active appearance mode: ${names[activeIdx]}`
      } else {
        body.textContent = `${names[activeIdx]} panel — click tabs above to switch views.`
      }
    }

    names.forEach((n, idx) => {
      const b = el('button', 'pv-tab-btn', n)
      b.type = 'button'
      b.addEventListener('click', () => {
        activeIdx = idx
        sync()
        onEvent(`Switched to ${n}`)
      })
      bar.appendChild(b)
    })
    root.appendChild(bar)
    root.appendChild(body)
    sync()
    return
  }

  if (id === 'accordion' || id === 'apple' || id === 'collapsible') {
    const isApple = id === 'apple'
    const items =
      id === 'collapsible'
        ? [{ q: lbl || '@radix-ui/primitives starred 3 repositories', a: '@radix-ui/colors\n@stitches/react' }]
        : isApple
          ? [
              { q: lbl || 'Display', a: 'Brighter, with deeper blacks. A vivid display that makes every detail feel remarkably real.' },
              { q: 'Performance', a: 'Power for your biggest ideas, with a fast and efficient experience.' },
              { q: 'Battery life', a: 'Designed to keep going, wherever the day takes you.' },
            ]
          : [
              { q: lbl || 'Is it accessible?', a: 'Yes. Built with clear labels and generous spacing.' },
              { q: 'Can I customize it?', a: 'Yes. Every layer remains editable and responsive in Figma.' },
              { q: 'Is it reusable?', a: 'Yes. Insert as a component or full Variant Set.' },
            ]
    let openIdx = cfg.state === 'Expanded' && v !== 'All Collapsed' && v !== 'Collapsed' ? 0 : -1

    const list = el('div', 'pv-stack sm')
    const renderAcc = () => {
      list.innerHTML = ''
      items.forEach((it, i) => {
        const open = i === openIdx
        const card = el('div', isApple ? `pv-apple-pill ${open ? 'open' : ''}` : 'pv-acc-row')
        const trig = el('button', 'pv-acc-trig')
        trig.type = 'button'
        trig.innerHTML = `<span>${isApple ? (open ? '−' : '⊕') : open ? '−' : '+'} ${it.q}</span>`
        trig.addEventListener('click', () => {
          openIdx = open ? -1 : i
          renderAcc()
          onEvent(`${openIdx === i ? 'Expanded' : 'Collapsed'} "${it.q}"`)
        })
        card.appendChild(trig)
        if (open) {
          card.appendChild(el('div', 'pv-acc-ans', it.a))
        }
        list.appendChild(card)
      })
    }
    renderAcc()
    root.appendChild(list)
    return
  }

  if (id === 'bookshelf') {
    const books = [
      { title: 'The Design of Everyday Things', author: 'Don Norman', color: '#18181b', fg: '#fafafa', note: 'Human-centered design fundamentals & affordances.' },
      { title: 'Refactoring UI', author: 'Adam Wathan', color: '#0f172a', fg: '#38bdf8', note: 'Practical tactics for crisp developer-led interfaces.' },
      { title: 'Grid Systems', author: 'Josef Müller-Brockmann', color: '#b91c1c', fg: '#fef2f2', note: 'Constructive typographic layout grids.' },
      { title: 'Making Software', author: 'Dan Hollick', color: '#065f46', fg: '#ecfdf5', note: 'How browsers, shaders, and UI systems work.' },
      { title: 'Thinking with Type', author: 'Ellen Lupton', color: '#374151', fg: '#f9fafb', note: 'Typographic hierarchy, grids, and pairing.' },
    ]
    let selected = v === 'Spines Row' ? -1 : 0
    root.appendChild(el('div', 'pv-title', lbl || 'Bookshelf'))
    const shelf = el('div', 'pv-bookshelf')
    const detail = el('div', 'pv-book-meta')

    const renderShelf = () => {
      shelf.innerHTML = ''
      books.forEach((b, idx) => {
        const isOpen = idx === selected
        const bookEl = el('button', `pv-book ${isOpen ? 'open' : 'spine'}`)
        bookEl.type = 'button'
        bookEl.style.background = b.color
        bookEl.style.color = b.fg
        bookEl.innerHTML = isOpen
          ? `<strong>${b.title}</strong><span>${b.author}</span>`
          : `<span>${b.title}</span>`
        bookEl.addEventListener('click', () => {
          selected = isOpen ? -1 : idx
          renderShelf()
          onEvent(selected >= 0 ? `Opened "${b.title}"` : 'Closed book cover')
        })
        shelf.appendChild(bookEl)
      })
      if (selected >= 0) {
        const b = books[selected]
        detail.style.display = 'block'
        detail.innerHTML = `<strong>${b.title}</strong> · <span class="pv-muted-xs">${b.author}</span><div class="pv-muted-xs" style="margin-top:4px">${b.note}</div>`
      } else {
        detail.style.display = 'none'
      }
    }
    renderShelf()
    root.appendChild(shelf)
    root.appendChild(detail)
    return
  }

  // 4. MODALS, DIALOGS, DRAWERS, SHEETS, POPOVER, LIGHTBOX, COMMAND
  if (id === 'dialog' || id === 'alert-dialog' || id === 'drawer' || id === 'sheet' || id === 'popover' || id === 'hover-card' || id === 'tooltip' || id === 'lightbox') {
    let open = true
    let goal = 350
    const trig = btn(open ? `Close ${entry.name}` : `Open ${entry.name}`, 'outline', () => {
      open = !open
      panel.style.display = open ? 'flex' : 'none'
      trig.textContent = open ? `Close ${entry.name}` : `Open ${entry.name}`
      onEvent(`${open ? 'Opened' : 'Closed'} ${entry.name}`)
    })
    root.appendChild(trig)

    const panel = el('div', 'pv-modal-surface')
    panel.appendChild(el('div', 'pv-title', lbl || entry.name))
    if (id === 'drawer') {
      const row = el('div', 'pv-row between')
      const val = el('strong', '', `${goal} CAL/DAY`)
      row.appendChild(btn('−', 'outline', () => { goal = Math.max(100, goal - 25); val.textContent = `${goal} CAL/DAY`; onEvent(`Goal: ${goal}`) }))
      row.appendChild(val)
      row.appendChild(btn('+', 'outline', () => { goal += 25; val.textContent = `${goal} CAL/DAY`; onEvent(`Goal: ${goal}`) }))
      panel.appendChild(row)
    } else if (id === 'tooltip') {
      panel.textContent = lbl || 'Add to library'
    } else if (id === 'lightbox') {
      let slide = 1
      const stage = el('div', 'pv-lightbox-stage', `Media Slide ${slide} / 4`)
      panel.appendChild(stage)
      panel.appendChild(btn('Next slide ›', 'outline', () => { slide = (slide % 4) + 1; stage.textContent = `Media Slide ${slide} / 4`; onEvent(`Lightbox slide ${slide}`) }))
    } else {
      const inp = el('input', 'pv-input')
      inp.placeholder = id === 'alert-dialog' ? 'Type DELETE to confirm…' : 'Alex Morgan'
      panel.appendChild(inp)
    }
    const actions = el('div', 'pv-row end')
    actions.appendChild(btn('Close', 'outline', () => { open = false; panel.style.display = 'none'; trig.textContent = `Open ${entry.name}` }))
    actions.appendChild(btn(id === 'alert-dialog' ? 'Confirm' : 'Save', id === 'alert-dialog' ? 'destructive' : 'primary', () => onEvent(`${entry.name} confirmed`)))
    panel.appendChild(actions)
    root.appendChild(panel)
    return
  }

  if (id === 'command') {
    const inp = el('input', 'pv-input')
    inp.placeholder = lbl || 'Type a command or search…'
    const cmds = ['Calendar (⌘C)', 'Search Emoji (⌘E)', 'Settings (⌘S)', 'Billing (⌘B)', 'Insert Component (⌘I)']
    const list = el('div', 'pv-stack xs')
    const renderCmds = (q = '') => {
      list.innerHTML = ''
      const hits = cmds.filter((c) => c.toLowerCase().includes(q.toLowerCase()))
      if (!hits.length) {
        list.appendChild(el('div', 'pv-muted-xs', 'No matching commands.'))
        return
      }
      hits.forEach((c) => {
        const b = el('button', 'pv-menu-item', c)
        b.type = 'button'
        b.addEventListener('click', () => onEvent(`Executed command: ${c}`))
        list.appendChild(b)
      })
    }
    inp.addEventListener('input', () => renderCmds(inp.value))
    renderCmds()
    root.appendChild(inp)
    root.appendChild(list)
    return
  }

  // 5. SLIDERS, PROGRESS, SLIDE TO UNLOCK, WHEEL PICKER, SWIPE ACTIONS
  if (id === 'slider' || id === 'progress') {
    let val = v === '25%' ? 25 : v === '100%' ? 100 : 64
    const hdr = el('div', 'pv-row between')
    hdr.appendChild(el('span', 'pv-strong', lbl || (id === 'slider' ? 'Volume' : 'Upload progress')))
    const pct = el('span', 'pv-muted-xs', `${val}%`)
    hdr.appendChild(pct)
    const range = el('input')
    range.type = 'range'
    range.min = '0'
    range.max = '100'
    range.value = String(val)
    range.style.width = '100%'
    range.addEventListener('input', () => {
      val = Number(range.value)
      pct.textContent = `${val}%`
      onEvent(`${entry.name}: ${val}%`)
    })
    root.appendChild(hdr)
    root.appendChild(range)
    return
  }

  if (id === 'slide-to-unlock') {
    let unlocked = v === 'Unlocked'
    const track = el('button', `pv-slide-track ${unlocked ? 'unlocked' : ''}`)
    track.type = 'button'
    const update = () => {
      track.classList.toggle('unlocked', unlocked)
      track.innerHTML = unlocked
        ? `<span>${lbl || 'Unlocked ✓'}</span><span class="knob">✓</span>`
        : `<span class="knob">→</span><span>${lbl || 'Click to slide & unlock'}</span>`
    }
    track.addEventListener('click', () => {
      unlocked = !unlocked
      update()
      onEvent(unlocked ? 'Unlocked!' : 'Locked')
    })
    update()
    root.appendChild(track)
    return
  }

  if (id === 'react-wheel-picker') {
    const opts = v === 'Time / Unit' ? ['08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] : ['React', 'Vue', 'Next.js', 'Svelte', 'Astro']
    let idx = 2
    const list = el('div', 'pv-stack xs')
    const renderWheel = () => {
      list.innerHTML = ''
      opts.forEach((o, i) => {
        const b = el('button', `pv-wheel-opt ${i === idx ? 'active' : ''}`, o)
        b.type = 'button'
        b.addEventListener('click', () => {
          idx = i
          renderWheel()
          onEvent(`Wheel picked: ${o}`)
        })
        list.appendChild(b)
      })
    }
    renderWheel()
    root.appendChild(list)
    return
  }

  if (id === 'swipe-actions') {
    let revealed = v !== 'Closed'
    const wrap = el('div', 'pv-swipe-wrap')
    const main = el('button', 'pv-swipe-main', lbl || 'Design review meeting · Click to swipe')
    main.type = 'button'
    const actions = el('div', 'pv-swipe-btns')
    actions.appendChild(btn('Edit', 'secondary', () => onEvent('Clicked Edit action')))
    actions.appendChild(btn('Delete', 'destructive', () => onEvent('Clicked Delete action')))
    const sync = () => { actions.style.display = revealed ? 'flex' : 'none' }
    main.addEventListener('click', () => { revealed = !revealed; sync(); onEvent(revealed ? 'Actions revealed' : 'Actions hidden') })
    sync()
    wrap.appendChild(main)
    wrap.appendChild(actions)
    root.appendChild(wrap)
    return
  }

  // 6. DATA, CHARTS, CALENDAR, CAROUSEL, PAGINATION, FORMS, SPECIALTY
  if (id === 'table' || id === 'data-table' || id === 'dashboard') {
    if (id === 'dashboard') {
      const kpi = el('div', 'pv-kpi-box')
      kpi.innerHTML = `<div class="pv-muted-xs">Total revenue</div><div class="pv-kpi-val">$45,231.89</div><div class="pv-muted-xs">+20.1% from last month</div>`
      root.appendChild(kpi)
    }
    let filterText = ''
    if (id === 'data-table') {
      const f = el('input', 'pv-input')
      f.placeholder = 'Filter rows…'
      f.addEventListener('input', () => {
        filterText = f.value.toLowerCase()
        renderTbl()
      })
      root.appendChild(f)
    }
    const rows = [
      ['INV-001', 'Paid', '$250.00'],
      ['INV-002', 'Pending', '$150.00'],
      ['INV-003', 'Paid', '$350.00'],
    ]
    const tbl = el('div', 'pv-table')
    let selectedRow = -1
    const renderTbl = () => {
      tbl.innerHTML = `<div class="pv-tr head"><span>Invoice</span><span>Status</span><span>Amount</span></div>`
      rows
        .filter((r) => r.join(' ').toLowerCase().includes(filterText))
        .forEach((r, i) => {
          const tr = el('button', `pv-tr ${selectedRow === i ? 'selected' : ''}`)
          tr.type = 'button'
          tr.innerHTML = `<span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span>`
          tr.addEventListener('click', () => {
            selectedRow = i
            renderTbl()
            onEvent(`Selected ${r[0]} (${r[2]})`)
          })
          tbl.appendChild(tr)
        })
    }
    renderTbl()
    root.appendChild(tbl)
    return
  }

  if (id === 'calendar' || id === 'date-picker') {
    let selectedDay = 6
    root.appendChild(el('div', 'pv-title', lbl || 'December 2026'))
    const grid = el('div', 'pv-cal-grid')
    const renderCal = () => {
      grid.innerHTML = ''
      ;['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach((d) => grid.appendChild(el('span', 'pv-cal-hd', d)))
      for (let d = 1; d <= 21; d++) {
        const b = el('button', `pv-cal-day ${d === selectedDay ? 'active' : ''}`, String(d))
        b.type = 'button'
        b.addEventListener('click', () => {
          selectedDay = d
          renderCal()
          onEvent(`Selected Dec ${d}, 2026`)
        })
        grid.appendChild(b)
      }
    }
    renderCal()
    root.appendChild(grid)
    return
  }

  if (id === 'pagination') {
    let page = 1
    const row = el('div', 'pv-row center')
    const renderPg = () => {
      row.innerHTML = ''
      row.appendChild(btn('‹', 'outline', () => { page = Math.max(1, page - 1); renderPg(); onEvent(`Page ${page}`) }))
      ;[1, 2, 3, 4].forEach((n) => {
        const b = btn(String(n), n === page ? 'primary' : 'outline', () => {
          page = n
          renderPg()
          onEvent(`Page ${page}`)
        })
        row.appendChild(b)
      })
      row.appendChild(btn('›', 'outline', () => { page = Math.min(4, page + 1); renderPg(); onEvent(`Page ${page}`) }))
    }
    renderPg()
    root.appendChild(row)
    return
  }

  if (id === 'carousel' || id === 'apple-carousel') {
    const slides = ['Design Tokens & Auto Layout', '89+ Responsive Components', 'Live Browser & Figma Sync']
    let idx = 0
    const boxEl = el('div', 'pv-carousel-box')
    const ctrl = el('div', 'pv-row between')
    const readout = el('span', 'pv-muted-xs')
    const sync = () => {
      boxEl.innerHTML = `<div class="pv-muted-xs">FEATURE 0${idx + 1}</div><div class="pv-title">${lbl || slides[idx]}</div>`
      readout.textContent = `${idx + 1} / ${slides.length}`
    }
    ctrl.appendChild(btn('‹ Prev', 'outline', () => { idx = (idx + slides.length - 1) % slides.length; sync(); onEvent(`Slide ${idx + 1}`) }))
    ctrl.appendChild(readout)
    ctrl.appendChild(btn('Next ›', 'outline', () => { idx = (idx + 1) % slides.length; sync(); onEvent(`Slide ${idx + 1}`) }))
    sync()
    root.appendChild(boxEl)
    root.appendChild(ctrl)
    return
  }

  if (id === 'chart' || id === 'github-contributions' || id === 'timescale') {
    const vals = id === 'timescale' ? [2022, 2023, 2024, 2025, 2026] : [48, 84, 66, 102, 88, 118]
    const readout = el('div', 'pv-muted-xs', id === 'timescale' ? 'Active: 2026' : 'Click any bar to inspect value')
    const barRow = el('div', 'pv-chart-row')
    vals.forEach((val, idx) => {
      const b = el('button', 'pv-chart-bar')
      b.type = 'button'
      b.style.height = id === 'timescale' ? '36px' : `${Math.max(24, val)}px`
      b.textContent = String(val)
      if (id === 'github-contributions') b.style.background = '#22c55e'
      b.addEventListener('click', () => {
        readout.textContent = id === 'timescale' ? `Selected marker: ${val}` : `Period ${idx + 1}: ${val} units`
        onEvent(readout.textContent)
      })
      barRow.appendChild(b)
    })
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    root.appendChild(barRow)
    root.appendChild(readout)
    return
  }

  if (id === 'login' || id === 'signup-block') {
    root.appendChild(el('div', 'pv-title', lbl || (id === 'login' ? 'Welcome back' : 'Create an account')))
    const email = el('input', 'pv-input')
    email.placeholder = 'you@example.com'
    const pass = el('input', 'pv-input')
    pass.type = 'password'
    pass.placeholder = '••••••••'
    root.appendChild(email)
    root.appendChild(pass)
    root.appendChild(btn(id === 'login' ? 'Sign in' : 'Create account', 'primary', () => {
      onEvent(`Preview form submit (${email.value || 'you@example.com'})`)
    }))
    return
  }

  if (id === 'ipod-classic') {
    const tracks = ['Midnight City — M83', 'Instant Crush — Daft Punk', 'Everything In Its Right Place']
    let idx = 0
    let playing = true
    const scr = el('div', 'pv-ipod-scr')
    const sync = () => {
      scr.innerHTML = `<div style="font-size:10px;opacity:.7">${playing ? '▶ NOW PLAYING' : '❚❚ PAUSED'}</div><strong>${lbl || tracks[idx]}</strong>`
    }
    sync()
    const ctrl = el('div', 'pv-row center')
    ctrl.appendChild(btn('⏮', 'outline', () => { idx = (idx + tracks.length - 1) % tracks.length; sync(); onEvent(tracks[idx]) }))
    ctrl.appendChild(btn('▶ / ❚❚', 'primary', () => { playing = !playing; sync(); onEvent(playing ? 'Playing' : 'Paused') }))
    ctrl.appendChild(btn('⏭', 'outline', () => { idx = (idx + 1) % tracks.length; sync(); onEvent(tracks[idx]) }))
    root.appendChild(scr)
    root.appendChild(ctrl)
    return
  }

  if (id === 'payment-card') {
    let masked = true
    const card = el('div', 'pv-pay-card')
    const num = el('div', 'pv-pay-num', '••••  ••••  ••••  4242')
    card.appendChild(el('div', 'pv-row between', 'VISA'))
    card.appendChild(num)
    card.appendChild(el('div', 'pv-muted-xs', lbl || 'ALEX MORGAN · 12/29'))
    root.appendChild(card)
    root.appendChild(btn('Reveal / mask digits', 'outline', () => {
      masked = !masked
      num.textContent = masked ? '••••  ••••  ••••  4242' : '4532  8910  3341  4242'
      onEvent(masked ? 'Digits masked' : 'Digits revealed')
    }))
    return
  }

  if (id === 'github-stars') {
    let starred = false
    let count = 4200
    const b = btn(`★  Star  |  ${count}`, 'outline', () => {
      starred = !starred
      count += starred ? 1 : -1
      b.textContent = `${starred ? '★  Starred' : '☆  Star'}  |  ${count}`
      onEvent(starred ? 'Starred repository' : 'Unstarred repository')
    })
    root.appendChild(b)
    return
  }

  if (id === 'toast') {
    const boxToast = el('div', 'pv-row between')
    boxToast.innerHTML = `<div><strong>${lbl || 'Event has been created'}</strong><div class="pv-muted-xs">Sunday, Dec 06 at 2:45 PM</div></div>`
    boxToast.appendChild(btn('Undo', 'outline', () => onEvent('Clicked Toast Undo')))
    root.appendChild(boxToast)
    return
  }

  if (id === 'pricing') {
    let annual = false
    const hdr = el('div', 'pv-row between')
    hdr.appendChild(el('div', 'pv-title', lbl || 'Pro'))
    const toggleBtn = btn('Monthly ⇄ Annual', 'outline', () => {
      annual = !annual
      priceEl.textContent = annual ? '$24 / month (billed yearly)' : '$29 / month'
      onEvent(`Switched billing: ${annual ? 'Annual' : 'Monthly'}`)
    })
    hdr.appendChild(toggleBtn)
    const priceEl = el('div', 'pv-kpi-val', '$29 / month')
    root.appendChild(hdr)
    root.appendChild(priceEl)
    root.appendChild(el('div', 'pv-muted-xs', '✓ Unlimited projects · ✓ Analytics · ✓ Priority support'))
    root.appendChild(btn('Get started', 'primary', () => onEvent('Clicked Pricing CTA')))
    return
  }

  if (id === 'breadcrumb' || id === 'toc-minimap' || id === 'menubar' || id === 'navigation-menu' || id === 'sidebar' || id === 'sidebar-layout') {
    const items =
      id === 'breadcrumb'
        ? ['Home', 'Components', lbl || 'Breadcrumb']
        : id === 'toc-minimap'
          ? ['Overview', 'Installation', 'Responsive tokens', 'Examples']
          : id === 'menubar'
            ? ['File', 'Edit', 'View', 'Profiles']
            : ['Overview', 'Components', 'Tokens', 'Settings']
    let active = 1
    const nav = el('div', 'pv-row wrap')
    const out = el('div', 'pv-tab-body', '')
    const sync = () => {
      Array.from(nav.children).forEach((c, i) => c.classList.toggle('active', i === active))
      out.textContent =
        id === 'breadcrumb'
          ? `Current path: ${items.slice(0, active + 1).join(' / ')}`
          : `Active ${entry.name} item: ${items[active]}`
    }
    items.forEach((name, idx) => {
      const b = el('button', 'pv-toggle-btn', name)
      b.type = 'button'
      b.addEventListener('click', () => {
        active = idx
        sync()
        onEvent(`Selected "${name}"`)
      })
      nav.appendChild(b)
    })
    root.appendChild(nav)
    root.appendChild(out)
    sync()
    return
  }

  if (id === 'resizable' || id === 'aspect-ratio') {
    if (id === 'aspect-ratio') {
      const ratios = ['16:9', '4:3', '1:1']
      let r = ratios.includes(v) ? v : '16:9'
      const boxEl = el('div', 'pv-lightbox-stage', `${lbl || 'Media Frame'} (${r})`)
      const row = el('div', 'pv-row wrap')
      ratios.forEach((ratio) => {
        row.appendChild(btn(ratio, ratio === r ? 'primary' : 'outline', () => {
          r = ratio
          boxEl.style.aspectRatio = ratio.replace(':', ' / ')
          boxEl.textContent = `${lbl || 'Media Frame'} (${r})`
          onEvent(`Ratio: ${r}`)
        }))
      })
      boxEl.style.aspectRatio = r.replace(':', ' / ')
      root.appendChild(row)
      root.appendChild(boxEl)
      return
    }
    let split = 50
    const splitWrap = el('div', 'pv-split-box')
    const left = el('div', 'pv-split-pane', lbl || 'One (50%)')
    const right = el('div', 'pv-split-pane', 'Two (50%)')
    left.style.flex = `${split} 1 0%`
    right.style.flex = `${100 - split} 1 0%`
    splitWrap.appendChild(left)
    splitWrap.appendChild(right)
    const slider = el('input')
    slider.type = 'range'
    slider.min = '20'
    slider.max = '80'
    slider.value = '50'
    slider.style.width = '100%'
    slider.addEventListener('input', () => {
      split = Number(slider.value)
      left.style.flex = `${split} 1 0%`
      right.style.flex = `${100 - split} 1 0%`
      left.textContent = `${lbl || 'One'} (${split}%)`
      right.textContent = `Two (${100 - split}%)`
      onEvent(`Split: ${split}% / ${100 - split}%`)
    })
    root.appendChild(splitWrap)
    root.appendChild(slider)
    return
  }

  if (id === 'code-box' || id === 'code-preview-box' || id === 'markdown-editor') {
    let tab: 'a' | 'b' = v === 'Code Active' || v === 'Preview Mode' ? 'b' : 'a'
    const bar = el('div', 'pv-seg-bar')
    const body = el('div', 'pv-tab-body')
    const t1Name = id === 'code-preview-box' ? 'Preview' : id === 'markdown-editor' ? 'Write' : 'Code'
    const t2Name = id === 'code-preview-box' ? 'Code' : id === 'markdown-editor' ? 'Preview' : 'Copy'
    const b1 = el('button', 'pv-tab-btn', t1Name)
    const b2 = el('button', 'pv-tab-btn', t2Name)
    b1.type = 'button'; b2.type = 'button'
    const sync = () => {
      b1.classList.toggle('active', tab === 'a')
      b2.classList.toggle('active', tab === 'b')
      body.innerHTML = ''
      if (id === 'code-preview-box' && tab === 'a') {
        body.appendChild(btn(lbl || 'Interactive Preview Button', 'primary', () => onEvent('Clicked live component inside Code Preview Box')))
      } else {
        const pre = el('pre', 'pv-code-pre', 'export function Example() {\n  return <Button>Interactive Preview</Button>\n}')
        body.appendChild(pre)
      }
    }
    b1.addEventListener('click', () => { tab = 'a'; sync(); onEvent(`Switched to ${t1Name}`) })
    b2.addEventListener('click', () => { tab = 'b'; sync(); onEvent(`Switched to ${t2Name}`) })
    bar.appendChild(b1); bar.appendChild(b2)
    root.appendChild(bar)
    root.appendChild(body)
    sync()
    return
  }

  if (id === 'code-block') {
    const pre = el('pre', 'pv-code-pre', 'export function Button({ children }) {\n  return <button className="btn">{children}</button>\n}')
    const copyB = btn('Copy snippet', 'outline', () => {
      copyB.textContent = '✓ Copied!'
      onEvent('Copied code block')
      setTimeout(() => { copyB.textContent = 'Copy snippet' }, 1200)
    })
    root.appendChild(el('div', 'pv-row between', lbl || 'components/button.tsx'))
    root.appendChild(pre)
    root.appendChild(copyB)
    return
  }

  if (id === 'work-experience' || id === 'glow-card-grid' || id === 'testimonial' || id === 'testimonials-marquee' || id === 'pull-quote' || id === 'card' || id === 'alert' || id === 'empty' || id === 'item' || id === 'avatar' || id === 'spinner' || id === 'skeleton' || id === 'kbd' || id === 'scroll-area' || id === 'separator' || id === 'typography' || id === 'carbon-ads') {
    if (id === 'spinner' || id === 'skeleton') {
      let active = true
      const boxEl = el('div', `pv-row between ${active ? 'pv-pulse' : ''}`)
      boxEl.innerHTML = id === 'spinner' ? '<span>◌ Loading components…</span>' : '<div class="pv-mini-box" style="width:100%"><div class="pv-mini-line"></div><div class="pv-mini-line short"></div></div>'
      const tBtn = btn('Pause / Resume animation', 'outline', () => {
        active = !active
        boxEl.classList.toggle('pv-pulse', active)
        onEvent(active ? 'Animation running' : 'Animation paused')
      })
      root.appendChild(boxEl)
      root.appendChild(tBtn)
      return
    }
    if (id === 'glow-card-grid') {
      const grid = el('div', 'pv-bento')
      ;['Responsive', 'Themeable', 'Modular', 'Editable'].forEach((tName, idx) => {
        const c = el('button', `pv-bento-card ${idx === 0 ? 'active' : ''}`)
        c.type = 'button'
        c.innerHTML = `<strong>${tName}</strong><div class="pv-muted-xs">Click to highlight card</div>`
        c.addEventListener('click', () => {
          Array.from(grid.children).forEach((ch) => ch.classList.remove('active'))
          c.classList.add('active')
          onEvent(`Highlighted "${tName}"`)
        })
        grid.appendChild(c)
      })
      root.appendChild(grid)
      return
    }
  }

  // 7. NEWLY ADDED SHADCN & UI KIT INTERACTIVE PREVIEWS
  if (id === 'alert-dialog-button') {
    let open = v !== 'Trigger Only'
    const trig = btn(lbl || 'Delete account', 'destructive', () => {
      open = !open
      panel.style.display = open ? 'flex' : 'none'
      onEvent(open ? 'Opened alert dialog' : 'Closed alert dialog')
    })
    const panel = el('div', 'pv-modal-surface')
    panel.style.display = open ? 'flex' : 'none'
    panel.appendChild(el('div', 'pv-title', 'Are you absolutely sure?'))
    panel.appendChild(el('div', 'pv-muted-xs', 'This action cannot be undone.'))
    const acts = el('div', 'pv-row end')
    acts.appendChild(btn('Cancel', 'outline', () => { open = false; panel.style.display = 'none'; onEvent('Cancelled alert dialog') }))
    acts.appendChild(btn('Confirm delete', 'destructive', () => { open = false; panel.style.display = 'none'; onEvent('Confirmed destructive action') }))
    panel.appendChild(acts)
    root.appendChild(trig)
    root.appendChild(panel)
    return
  }

  if (id === 'attachment') {
    const files = ['design-tokens.json (24 KB)', 'component-spec.pdf (1.4 MB)']
    const list = el('div', 'pv-stack xs')
    const renderFiles = () => {
      list.innerHTML = ''
      files.forEach((f, idx) => {
        const row = el('div', 'pv-row between')
        row.appendChild(el('span', 'pv-strong', `📄 ${idx === 0 && lbl ? lbl : f}`))
        row.appendChild(btn('✕', 'ghost', () => {
          files.splice(idx, 1)
          renderFiles()
          onEvent(`Removed ${f}`)
        }))
        list.appendChild(row)
      })
    }
    const drop = btn('📎  Click to attach sample file', 'outline', () => {
      files.push(`asset-${files.length + 1}.fig (420 KB)`)
      renderFiles()
      onEvent(`Attached asset-${files.length}.fig`)
    })
    renderFiles()
    root.appendChild(drop)
    root.appendChild(list)
    return
  }

  if (id === 'bubble' || id === 'message') {
    const log = el('div', 'pv-stack sm')
    const addMsg = (txt: string) => {
      const m = el('div', 'pv-tab-body', txt)
      log.appendChild(m)
    }
    addMsg(lbl || 'Here is your responsive Auto Layout component ready to insert into Figma.')
    if (id === 'message') {
      const row = el('div', 'pv-row')
      const inp = el('input', 'pv-input')
      inp.placeholder = 'Ask anything…'
      row.appendChild(inp)
      row.appendChild(btn('Send ↑', 'primary', () => {
        if (!inp.value.trim()) return
        addMsg(`You: ${inp.value}`)
        onEvent(`Sent prompt: "${inp.value}"`)
        inp.value = ''
      }))
      root.appendChild(log)
      root.appendChild(row)
    } else {
      root.appendChild(log)
      const acts = el('div', 'pv-row')
      acts.appendChild(btn('⧉ Copy', 'outline', () => onEvent('Copied message bubble')))
      acts.appendChild(btn('👍 Helpful', 'outline', () => onEvent('Marked message helpful')))
      root.appendChild(acts)
    }
    return
  }

  if (id === 'native-select') {
    root.appendChild(el('label', 'pv-label', lbl || 'Country'))
    const sel = el('select', 'pv-input')
    ;['United States', 'United Kingdom', 'Canada', 'Germany', 'Japan'].forEach((c) => {
      const o = el('option', '', c)
      o.value = c
      sel.appendChild(o)
    })
    sel.addEventListener('change', () => onEvent(`Selected: ${sel.value}`))
    root.appendChild(sel)
    return
  }

  if (id === 'questionnaire') {
    const qs = [
      { q: lbl || 'How do you organize your Figma components?', opts: ['Design tokens + Auto Layout', 'Shared library file', 'Local shelf'] },
      { q: 'Which themes do you ship?', opts: ['Light & Dark', 'Light only', 'Custom brand'] },
    ]
    let step = 0
    let picked = 0
    const boxEl = el('div', 'pv-stack sm')
    const renderQ = () => {
      boxEl.innerHTML = ''
      boxEl.appendChild(el('div', 'pv-muted-xs', `Question ${step + 1} of ${qs.length}`))
      boxEl.appendChild(el('div', 'pv-title', qs[step].q))
      qs[step].opts.forEach((o, i) => {
        const b = el('button', `pv-toggle-btn ${i === picked ? 'active' : ''}`, o)
        b.type = 'button'
        b.addEventListener('click', () => { picked = i; renderQ(); onEvent(`Selected "${o}"`) })
        boxEl.appendChild(b)
      })
      const foot = el('div', 'pv-row between')
      foot.appendChild(btn('Back', 'outline', () => { step = Math.max(0, step - 1); renderQ(); onEvent(`Step ${step + 1}`) }))
      foot.appendChild(btn(step === qs.length - 1 ? 'Submit' : 'Next →', 'primary', () => {
        if (step < qs.length - 1) { step++; renderQ(); onEvent(`Step ${step + 1}`) }
        else onEvent('Submitted questionnaire!')
      }))
      boxEl.appendChild(foot)
    }
    renderQ()
    root.appendChild(boxEl)
    return
  }

  if (id === 'marker' || id === 'trace' || id === 'timeline') {
    const items = ['Parse schema (12ms)', 'Resolve Light/Dark tokens (18ms)', 'Build Auto Layout frames (34ms)']
    items.forEach((it, idx) => {
      const b = el('button', 'pv-menu-item', `${idx === 0 ? '●' : '✓'}  ${idx === 0 && lbl ? lbl : it}`)
      b.type = 'button'
      b.addEventListener('click', () => onEvent(`Inspected step: ${it}`))
      root.appendChild(b)
    })
    return
  }

  if (id === 'search-bar') {
    const row = el('div', 'pv-row')
    const inp = el('input', 'pv-input')
    inp.placeholder = lbl || 'Search components, templates, tokens…'
    inp.addEventListener('input', () => onEvent(`Search query: "${inp.value}"`))
    row.appendChild(inp)
    row.appendChild(btn('Clear', 'outline', () => { inp.value = ''; onEvent('Cleared search bar') }))
    root.appendChild(row)
    return
  }

  if (id === 'stepper') {
    const steps = v === '3 Steps' ? ['Details', 'Layout', 'Publish'] : ['Source', 'Customize', 'Preview', 'Insert']
    let cur = 1
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      steps.forEach((s, idx) => {
        const b = btn(`${idx <= cur ? '✓ ' : `${idx + 1}. `}${s}`, idx === cur ? 'primary' : 'outline', () => {
          cur = idx
          sync()
          onEvent(`Jumped to step ${idx + 1}: ${s}`)
        })
        row.appendChild(b)
      })
    }
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'tag-input') {
    const tags = v === 'Empty' ? [] : ['Auto Layout', 'shadcn/ui', 'Responsive']
    const row = el('div', 'pv-row wrap')
    const inp = el('input', 'pv-input')
    inp.placeholder = 'Type tag & press Enter…'
    const renderTags = () => {
      row.innerHTML = ''
      tags.forEach((tg, i) => {
        const b = btn(`${tg} ✕`, 'secondary', () => { tags.splice(i, 1); renderTags(); onEvent(`Removed tag "${tg}"`) })
        row.appendChild(b)
      })
    }
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && inp.value.trim()) {
        tags.push(inp.value.trim())
        onEvent(`Added tag "${inp.value.trim()}"`)
        inp.value = ''
        renderTags()
      }
    })
    renderTags()
    root.appendChild(row)
    root.appendChild(inp)
    return
  }

  if (id === 'rating') {
    let stars = 4
    const row = el('div', 'pv-row')
    const labelEl = el('span', 'pv-muted-xs', `${stars}.0 / 5`)
    const renderStars = () => {
      row.innerHTML = ''
      for (let i = 1; i <= 5; i++) {
        const b = el('button', 'pv-toggle-btn', i <= stars ? '★' : '☆')
        b.type = 'button'
        b.addEventListener('click', () => { stars = i; renderStars(); onEvent(`Rated ${i} / 5 stars`) })
        row.appendChild(b)
      }
      labelEl.textContent = `${stars}.0 / 5`
      row.appendChild(labelEl)
    }
    renderStars()
    root.appendChild(row)
    return
  }

  if (id === 'bottom-nav' || id === 'mobile-header' || id === 'navbar-section') {
    const tabs = id === 'bottom-nav' ? ['Home', 'Search', 'Shelf', 'Profile'] : ['Features', 'Components', 'Pricing', 'Docs']
    let active = 0
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      tabs.forEach((tName, idx) => {
        row.appendChild(btn(tName, idx === active ? 'primary' : 'outline', () => {
          active = idx
          sync()
          onEvent(`Navigated to ${tName}`)
        }))
      })
    }
    sync()
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    root.appendChild(row)
    return
  }

  if (id === 'product-card' || id === 'cart-drawer') {
    let qty = 1
    const subtotal = el('div', 'pv-kpi-val', '$149.00')
    const row = el('div', 'pv-row between')
    row.appendChild(el('span', 'pv-strong', lbl || 'Mechanical Keyboard'))
    const ctrl = el('div', 'pv-row')
    ctrl.appendChild(btn('−', 'outline', () => { qty = Math.max(1, qty - 1); subtotal.textContent = `$${qty * 149}.00`; onEvent(`Quantity: ${qty}`) }))
    ctrl.appendChild(btn('+', 'outline', () => { qty++; subtotal.textContent = `$${qty * 149}.00`; onEvent(`Quantity: ${qty}`) }))
    row.appendChild(ctrl)
    root.appendChild(row)
    root.appendChild(subtotal)
    root.appendChild(btn(id === 'cart-drawer' ? 'Proceed to checkout' : 'Add to cart', 'primary', () => onEvent(`${entry.name} CTA (${qty} item)`)))
    return
  }

  if (id === 'announcement-banner') {
    let visible = true
    const bar = el('div', 'pv-row between')
    bar.appendChild(el('span', 'pv-strong', lbl || '✦ Component shelf v2.0 is live with 120+ Figma components'))
    bar.appendChild(btn('✕', 'ghost', () => {
      visible = false
      bar.style.display = 'none'
      restore.style.display = 'inline-block'
      onEvent('Dismissed announcement banner')
    }))
    const restore = btn('Restore banner', 'outline', () => {
      visible = true
      bar.style.display = 'flex'
      restore.style.display = 'none'
      onEvent('Restored banner')
    })
    restore.style.display = visible ? 'none' : 'inline-block'
    root.appendChild(bar)
    root.appendChild(restore)
    return
  }

  if (id === 'newsletter-box' || id === 'contact-section') {
    root.appendChild(el('div', 'pv-title', lbl || (id === 'newsletter-box' ? 'Stay in the loop' : 'Contact us')))
    const inp = el('input', 'pv-input')
    inp.placeholder = 'you@company.com'
    root.appendChild(inp)
    root.appendChild(btn(id === 'newsletter-box' ? 'Subscribe' : 'Send message', 'primary', () => {
      onEvent(`Submitted (${inp.value || 'you@company.com'})`)
    }))
    return
  }

  if (id === 'pricing-grid') {
    let annual = false
    const pBtn = btn('Toggle Monthly / Annual', 'outline', () => {
      annual = !annual
      proEl.textContent = annual ? 'Pro · $24/mo' : 'Pro · $29/mo'
      onEvent(`Billing: ${annual ? 'Annual' : 'Monthly'}`)
    })
    const row = el('div', 'pv-row wrap')
    const proEl = btn('Pro · $29/mo', 'primary', () => onEvent('Selected Pro tier'))
    row.appendChild(btn('Starter · $0', 'outline', () => onEvent('Selected Starter tier')))
    row.appendChild(proEl)
    row.appendChild(btn('Enterprise · Custom', 'outline', () => onEvent('Selected Enterprise tier')))
    root.appendChild(pBtn)
    root.appendChild(row)
    return
  }

  if (id === 'site-websitetodesign') {
    let plan = 'Free ($0)'
    const hdr = el('div', 'pv-row between')
    hdr.appendChild(el('strong', '', 'Website to Design'))
    hdr.appendChild(btn('Install the plugin', 'primary', () => onEvent('Clicked Coral Install CTA')))
    const hero = el('div', 'pv-tab-body', 'Convert any website into editable Figma design — Import websites into Figma without building from scratch.')
    const row = el('div', 'pv-row wrap')
    row.appendChild(btn('Free ($0)', plan.startsWith('Free') ? 'primary' : 'outline', () => { plan = 'Free ($0)'; onEvent('Selected Free plan') }))
    row.appendChild(btn('Pro ($10/mo)', plan.startsWith('Pro') ? 'primary' : 'outline', () => { plan = 'Pro ($10/mo)'; onEvent('Selected Pro plan') }))
    root.appendChild(hdr)
    root.appendChild(hero)
    root.appendChild(row)
    return
  }

  if (id === 'site-kaimarlow') {
    const projects = [
      { name: 'Ostro Coffee', tags: ['Visual Identity', 'Packaging'] },
      { name: 'Ovenbird Bakery', tags: ['Art Direction', 'Packaging'] },
      { name: 'Contrada', tags: ['Brand Strategy', 'Visual Identity'] },
      { name: 'Solene', tags: ['Brand Strategy', 'Digital'] },
      { name: 'Plump Soda', tags: ['Packaging', 'Visual Identity'] },
      { name: 'Dusk Chocolate', tags: ['Art Direction', 'Packaging'] },
    ]
    let activeTag = 'All'
    const filterRow = el('div', 'pv-row wrap')
    const grid = el('div', 'pv-bento')
    const renderProjects = () => {
      grid.innerHTML = ''
      projects
        .filter((pr) => activeTag === 'All' || pr.tags.includes(activeTag))
        .forEach((pr) => {
          const card = el('button', 'pv-bento-card')
          card.type = 'button'
          card.innerHTML = `<strong>${pr.name}</strong><div class="pv-muted-xs">${pr.tags.join(' · ')}</div>`
          card.addEventListener('click', () => onEvent(`Opened project: ${pr.name}`))
          grid.appendChild(card)
        })
    }
    ;['All', 'Visual Identity', 'Packaging', 'Art Direction', 'Brand Strategy'].forEach((tg) => {
      filterRow.appendChild(btn(tg, tg === activeTag ? 'primary' : 'outline', () => {
        activeTag = tg
        renderProjects()
        onEvent(`Filtered Kai Marlow projects: ${tg}`)
      }))
    })
    renderProjects()
    root.appendChild(el('div', 'pv-title', lbl || 'Kai Marlow — Selected Projects'))
    root.appendChild(filterRow)
    root.appendChild(grid)
    return
  }

  if (id === 'glass-button' || id === 'cartoon-button' || id === 'gradient-button') {
    let clicks = 0
    const b = btn(lbl || (id === 'cartoon-button' ? 'Let’s go! →' : id === 'gradient-button' ? '✦ Start free trial →' : '✦ Get started'), 'primary', () => {
      clicks++
      onEvent(`Clicked ${entry.name} (${clicks}x)`)
    })
    if (id === 'cartoon-button') {
      b.style.background = v === 'Sky Blue' ? '#38bdf8' : v === 'Coral Pink' ? '#fb7185' : '#facc15'
      b.style.color = '#09090b'
      b.style.border = '2px solid #09090b'
      b.style.boxShadow = '3px 3px 0 #09090b'
    } else if (id === 'glass-button') {
      b.style.background = 'rgba(255,255,255,0.22)'
      b.style.backdropFilter = 'blur(10px)'
      b.style.border = '1px solid rgba(255,255,255,0.5)'
      b.style.color = v === 'Frosted Light' ? '#09090b' : '#ffffff'
      root.style.background = v === 'Frosted Light' ? '#e0e7ff' : '#1e1b4b'
    } else {
      b.style.background = v === 'Emerald' ? '#059669' : v === 'Mono Pill' ? '#09090b' : '#4f46e5'
      b.style.borderRadius = '99px'
    }
    root.appendChild(b)
    return
  }

  if (id === 'notifications-popover') {
    let unread = v !== 'All Read'
    const hdr = el('div', 'pv-row between')
    hdr.appendChild(el('div', 'pv-title', lbl || 'Notifications'))
    const markBtn = btn('Mark all read', 'ghost', () => { unread = false; renderNotes(); onEvent('Marked all notifications read') })
    hdr.appendChild(markBtn)
    const list = el('div', 'pv-stack xs')
    const renderNotes = () => {
      list.innerHTML = ''
      ;['New component added: Bookshelf (2m)', 'Tokens synced to Light/Dark (1h)'].forEach((n) => {
        list.appendChild(el('div', 'pv-tab-body', `${unread ? '🔵 ' : '⚪ '}${n}`))
      })
    }
    renderNotes()
    root.appendChild(hdr)
    root.appendChild(list)
    return
  }

  if (id === 'floating-dock' || id === 'editor-toolbar') {
    const items = id === 'floating-dock' ? ['⌂ Home', '⌕ Search', '❖ Shelf', '◫ Media', '⚙ Settings'] : ['H1', 'B', 'I', 'U', '</>', '🔗']
    let active = id === 'floating-dock' ? 2 : 1
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      items.forEach((it, idx) => {
        row.appendChild(btn(it, idx === active ? 'primary' : 'outline', () => { active = idx; sync(); onEvent(`Selected ${it}`) }))
      })
    }
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'user-menu' || id === 'kanban-card') {
    if (id === 'kanban-card') {
      let done = v === 'Completed'
      const cb = el('label', 'pv-check-row')
      const inp = el('input')
      inp.type = 'checkbox'
      inp.checked = done
      inp.addEventListener('change', () => { done = inp.checked; onEvent(done ? 'Task completed' : 'Task reopened') })
      cb.appendChild(inp)
      cb.appendChild(el('span', '', lbl || 'Ship responsive Auto Layout variants'))
      root.appendChild(el('div', 'pv-badge outline', 'DES-142'))
      root.appendChild(cb)
      return
    }
    root.appendChild(el('div', 'pv-title', lbl || 'Alex Morgan (Pro)'))
    ;['Account settings', 'Team billing', 'Log out'].forEach((act) => {
      root.appendChild(btn(act, act === 'Log out' ? 'destructive' : 'outline', () => onEvent(`Clicked ${act}`)))
    })
    return
  }

  if (id === 'framer-ai-dark' || id === 'framer-waitlist') {
    root.appendChild(el('div', 'pv-title', lbl || (id === 'framer-ai-dark' ? 'Maya AI · Private Beta' : 'Get early access')))
    const row = el('div', 'pv-row')
    const inp = el('input', 'pv-input')
    inp.placeholder = 'founder@startup.ai'
    row.appendChild(inp)
    row.appendChild(btn('Join waitlist', 'primary', () => onEvent(`Joined waitlist: ${inp.value || 'founder@startup.ai'}`)))
    root.appendChild(row)
    return
  }

  if (id.startsWith('framer-') || id === 'error-404') {
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    root.appendChild(el('div', 'pv-muted-xs', entry.description))
    const acts = el('div', 'pv-row wrap')
    acts.appendChild(btn(id === 'error-404' ? 'Go home' : 'Primary CTA', 'primary', () => onEvent(`Clicked primary CTA in ${entry.name}`)))
    acts.appendChild(btn('Secondary CTA', 'outline', () => onEvent(`Clicked secondary CTA in ${entry.name}`)))
    root.appendChild(acts)
    return
  }

  if (id === 'two-factor-auth') {
    root.appendChild(el('div', 'pv-title', lbl || 'Enter 6-digit verification code'))
    const row = el('div', 'pv-row')
    const digits = ['4', '8', '2', '', '', '']
    const status = el('div', 'pv-muted-xs', 'Enter code to verify')
    const inputs: HTMLInputElement[] = []
    digits.forEach((d, idx) => {
      const box = el('input', 'pv-input')
      box.value = d
      box.maxLength = 1
      box.style.width = '34px'
      box.style.textAlign = 'center'
      box.addEventListener('input', () => {
        if (box.value && inputs[idx + 1]) inputs[idx + 1].focus()
        const code = inputs.map((i) => i.value).join('')
        status.textContent = code.length === 6 ? `Ready to verify: ${code}` : `${code.length}/6 digits entered`
      })
      inputs.push(box)
      row.appendChild(box)
    })
    root.appendChild(row)
    root.appendChild(status)
    root.appendChild(btn('Verify code', 'primary', () => {
      const code = inputs.map((i) => i.value || '0').join('')
      status.textContent = `Verified (${code})`
      onEvent(`Verified 2FA code ${code}`)
    }))
    return
  }

  if (id === 'password-strength') {
    root.appendChild(el('div', 'pv-title', lbl || 'Create strong password'))
    const inp = el('input', 'pv-input')
    inp.type = 'text'
    inp.value = 'Shelf#2026'
    const meter = el('div', 'pv-row')
    const info = el('div', 'pv-muted-xs', '')
    const sync = () => {
      const val = inp.value
      let score = 0
      if (val.length >= 8) score++
      if (/[A-Z]/.test(val)) score++
      if (/[0-9]/.test(val)) score++
      if (/[^A-Za-z0-9]/.test(val)) score++
      meter.innerHTML = ''
      for (let i = 0; i < 4; i++) {
        const seg = el('div', '')
        seg.style.height = '6px'
        seg.style.flex = '1'
        seg.style.borderRadius = '99px'
        seg.style.background = i < score ? (score >= 4 ? '#16a34a' : score >= 2 ? '#f59e0b' : '#ef4444') : '#e4e4e7'
        meter.appendChild(seg)
      }
      info.textContent = score >= 4 ? 'Strong password (4/4 rules met)' : `Strength: ${score}/4 rules met`
    }
    inp.addEventListener('input', () => { sync(); onEvent(`Password score: ${inp.value.length} chars`) })
    sync()
    root.appendChild(inp)
    root.appendChild(meter)
    root.appendChild(info)
    return
  }

  if (id === 'passkey-auth') {
    let stateLabel = 'Waiting for biometric or hardware security key'
    root.appendChild(el('div', 'pv-title', lbl || 'Sign in with Passkey'))
    const badge = el('div', 'pv-badge outline', stateLabel)
    root.appendChild(badge)
    root.appendChild(btn('Authenticate with Face ID / Touch ID', 'primary', () => {
      stateLabel = 'Authenticated via Passkey ✓'
      badge.textContent = stateLabel
      onEvent('Passkey authentication succeeded')
    }))
    return
  }

  if (id === 'dropzone' || id === 'upload-queue') {
    let files = id === 'dropzone'
      ? ['hero-cover.png (1.8 MB)']
      : ['brand-kit.fig (4.2 MB · 100%)', 'tokens.json (180 KB · 64%)']
    const list = el('div', 'pv-stack xs')
    const renderFiles = () => {
      list.innerHTML = ''
      files.forEach((f, idx) => {
        const row = el('div', 'pv-row between')
        row.appendChild(el('span', 'pv-muted-xs', f))
        row.appendChild(btn('Remove', 'ghost', () => { files.splice(idx, 1); renderFiles(); onEvent(`Removed ${f}`) }))
        list.appendChild(row)
      })
    }
    renderFiles()
    root.appendChild(el('div', 'pv-title', lbl || (id === 'dropzone' ? 'Drop files to upload' : 'Upload queue')))
    root.appendChild(list)
    root.appendChild(btn('+ Simulate file drop', 'outline', () => {
      const next = `component-${files.length + 1}.svg (320 KB)`
      files.push(next)
      renderFiles()
      onEvent(`Added ${next}`)
    }))
    return
  }

  if (id === 'product-color-selector' || id === 'product-variants') {
    const options = id === 'product-color-selector' ? ['Obsidian', 'Alpine', 'Cobalt', 'Sage'] : ['XS', 'S', 'M', 'L', 'XL']
    let selected = options[1]
    root.appendChild(el('div', 'pv-title', `${lbl || (id === 'product-color-selector' ? 'Color' : 'Size')}: ${selected}`))
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      options.forEach((opt) => {
        row.appendChild(btn(opt, opt === selected ? 'primary' : 'outline', () => {
          selected = opt
          ;(root.firstChild as HTMLElement).textContent = `${lbl || (id === 'product-color-selector' ? 'Color' : 'Size')}: ${selected}`
          sync()
          onEvent(`Selected ${selected}`)
        }))
      })
    }
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'quantity-selector' || id === 'stock-indicator') {
    let qty = 1
    let inStock = v !== 'Out of Stock'
    root.appendChild(el('div', 'pv-title', lbl || (id === 'quantity-selector' ? 'Quantity selector' : 'Availability')))
    const badge = el('div', 'pv-badge outline', inStock ? `In stock (${12 - qty} left)` : 'Out of stock')
    const row = el('div', 'pv-row')
    const qtyLbl = el('span', 'pv-title', String(qty))
    row.appendChild(btn('−', 'outline', () => {
      if (qty > 1) qty--
      qtyLbl.textContent = String(qty)
      badge.textContent = inStock ? `In stock (${12 - qty} left)` : 'Out of stock'
      onEvent(`Quantity set to ${qty}`)
    }))
    row.appendChild(qtyLbl)
    row.appendChild(btn('+', 'outline', () => {
      if (qty < 11) qty++
      qtyLbl.textContent = String(qty)
      badge.textContent = inStock ? `In stock (${12 - qty} left)` : 'Out of stock'
      onEvent(`Quantity set to ${qty}`)
    }))
    row.appendChild(btn(inStock ? 'Mark out of stock' : 'Restock', 'ghost', () => {
      inStock = !inStock
      badge.textContent = inStock ? `In stock (${12 - qty} left)` : 'Out of stock'
      onEvent(inStock ? 'Item restocked' : 'Item marked out of stock')
    }))
    root.appendChild(badge)
    root.appendChild(row)
    return
  }

  if (id === 'message-reactions' || id === 'message-emoji-bar') {
    const counts: Record<string, number> = { '👍': 4, '🔥': 2, '🚀': 3, '❤️': 1 }
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      Object.keys(counts).forEach((em) => {
        row.appendChild(btn(`${em} ${counts[em]}`, 'outline', () => {
          counts[em] += 1
          sync()
          onEvent(`Reacted with ${em} (${counts[em]})`)
        }))
      })
    }
    root.appendChild(el('div', 'pv-title', lbl || 'React to message'))
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'voice-message' || id === 'audio-waveform' || id === 'audio-equalizer') {
    let playing = false
    let speed = '1x'
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    const status = el('div', 'pv-muted-xs', '0:14 / 0:42 · Stopped')
    const row = el('div', 'pv-row wrap')
    const toggleBtn = btn('▶ Play', 'primary', () => {
      playing = !playing
      toggleBtn.textContent = playing ? '⏸ Pause' : '▶ Play'
      status.textContent = playing ? `0:14 / 0:42 · Playing (${speed})` : '0:14 / 0:42 · Paused'
      onEvent(playing ? `Started playback (${speed})` : 'Paused playback')
    })
    row.appendChild(toggleBtn)
    if (id === 'audio-equalizer') {
      ;['Flat', 'Vocal', 'Bass', 'Studio'].forEach((preset) => {
        row.appendChild(btn(preset, 'outline', () => {
          status.textContent = `EQ preset: ${preset}`
          onEvent(`Applied EQ preset ${preset}`)
        }))
      })
    } else {
      const speedBtn = btn(`Speed: ${speed}`, 'outline', () => {
        speed = speed === '1x' ? '1.5x' : speed === '1.5x' ? '2x' : '1x'
        speedBtn.textContent = `Speed: ${speed}`
        status.textContent = playing ? `0:14 / 0:42 · Playing (${speed})` : `0:14 / 0:42 · Speed ${speed}`
        onEvent(`Set speed ${speed}`)
      })
      row.appendChild(speedBtn)
    }
    root.appendChild(status)
    root.appendChild(row)
    return
  }

  if (id === 'audio-call' || id === 'video-call') {
    let muted = false
    let camOn = id === 'video-call'
    let ended = false
    root.appendChild(el('div', 'pv-title', lbl || (id === 'video-call' ? 'Design Sync · 04:18' : 'Alex Morgan · 02:11')))
    const stateTxt = el('div', 'pv-muted-xs', `${camOn ? 'Camera ON' : 'Audio only'} · Mic active`)
    const row = el('div', 'pv-row wrap')
    const syncText = () => {
      stateTxt.textContent = ended ? 'Call ended' : `${camOn ? 'Camera ON' : 'Camera OFF'} · ${muted ? 'Muted' : 'Mic active'}`
    }
    const muteBtn = btn('Mute', 'outline', () => {
      muted = !muted
      muteBtn.textContent = muted ? 'Unmute' : 'Mute'
      syncText()
      onEvent(muted ? 'Microphone muted' : 'Microphone unmuted')
    })
    row.appendChild(muteBtn)
    if (id === 'video-call') {
      const camBtn = btn('Camera', 'outline', () => {
        camOn = !camOn
        camBtn.textContent = camOn ? 'Camera Off' : 'Camera On'
        syncText()
        onEvent(camOn ? 'Camera turned on' : 'Camera turned off')
      })
      row.appendChild(camBtn)
    }
    row.appendChild(btn('End call', 'destructive', () => {
      ended = true
      syncText()
      onEvent('Call ended')
    }))
    root.appendChild(stateTxt)
    root.appendChild(row)
    return
  }

  if (id === 'spreadsheet' || id === 'filter-builder' || id === 'table-density') {
    if (id === 'table-density') {
      let density = 'Comfortable'
      const badge = el('div', 'pv-badge outline', `Active density: ${density}`)
      const row = el('div', 'pv-row')
      ;['Compact', 'Default', 'Comfortable'].forEach((d) => {
        row.appendChild(btn(d, 'outline', () => {
          density = d
          badge.textContent = `Active density: ${density}`
          onEvent(`Table density set to ${density}`)
        }))
      })
      root.appendChild(el('div', 'pv-title', lbl || 'Table row density'))
      root.appendChild(badge)
      root.appendChild(row)
      return
    }
    if (id === 'filter-builder') {
      const rules = ['status = Active', 'plan in [Pro, Enterprise]']
      const list = el('div', 'pv-stack xs')
      const draw = () => {
        list.innerHTML = ''
        rules.forEach((r, idx) => {
          const row = el('div', 'pv-row between')
          row.appendChild(el('div', 'pv-badge outline', r))
          row.appendChild(btn('×', 'ghost', () => { rules.splice(idx, 1); draw(); onEvent(`Removed filter: ${r}`) }))
          list.appendChild(row)
        })
      }
      draw()
      root.appendChild(el('div', 'pv-title', lbl || 'Query filter builder'))
      root.appendChild(list)
      root.appendChild(btn('+ Add rule', 'primary', () => {
        const next = `seats > ${rules.length * 5}`
        rules.push(next)
        draw()
        onEvent(`Added filter: ${next}`)
      }))
      return
    }
    let activeCell = 'B2 = $12,480'
    const bar = el('div', 'pv-badge outline', activeCell)
    const row = el('div', 'pv-row wrap')
    ;['A1: Revenue', 'B1: Growth', 'B2: $12,480', 'C2: +18.4%'].forEach((cell) => {
      row.appendChild(btn(cell, 'outline', () => {
        activeCell = cell
        bar.textContent = `Selected ${cell}`
        onEvent(`Focused cell ${cell}`)
      }))
    })
    root.appendChild(el('div', 'pv-title', lbl || 'Spreadsheet Grid'))
    root.appendChild(bar)
    root.appendChild(row)
    return
  }

  if (id === 'month-calendar' || id === 'time-slot-grid') {
    const items = id === 'month-calendar' ? ['14', '15', '16', '17', '18', '19', '20'] : ['09:00', '10:30', '13:00', '15:30', '17:00']
    let picked = items[2]
    root.appendChild(el('div', 'pv-title', `${lbl || (id === 'month-calendar' ? 'May 2026' : 'Available Slots')} · ${picked}`))
    const row = el('div', 'pv-row wrap')
    const sync = () => {
      row.innerHTML = ''
      items.forEach((it) => {
        row.appendChild(btn(it, it === picked ? 'primary' : 'outline', () => {
          picked = it
          ;(root.firstChild as HTMLElement).textContent = `${lbl || (id === 'month-calendar' ? 'May 2026' : 'Available Slots')} · ${picked}`
          sync()
          onEvent(`Selected ${picked}`)
        }))
      })
    }
    sync()
    root.appendChild(row)
    return
  }

  if (id === 'map-location-picker') {
    const cities = [
      { name: 'San Francisco', coords: '37.7749° N, 122.4194° W' },
      { name: 'London', coords: '51.5074° N, 0.1278° W' },
      { name: 'Tokyo', coords: '35.6762° N, 139.6503° E' },
    ]
    let current = cities[0]
    root.appendChild(el('div', 'pv-title', lbl || 'Pick location on map'))
    const readout = el('div', 'pv-badge outline', `${current.name} · ${current.coords}`)
    const row = el('div', 'pv-row wrap')
    cities.forEach((c) => {
      row.appendChild(btn(c.name, 'outline', () => {
        current = c
        readout.textContent = `${c.name} · ${c.coords}`
        onEvent(`Moved map pin to ${c.name}`)
      }))
    })
    root.appendChild(readout)
    root.appendChild(row)
    return
  }

  if (id === 'task-list' || id === 'review-item' || id === 'notification-center') {
    if (id === 'review-item') {
      let helpful = 12
      let voted = false
      root.appendChild(el('div', 'pv-title', lbl || '★★★★★  Clean Auto Layout structure'))
      const helpfulBtn = btn(`Helpful (${helpful})`, 'outline', () => {
        voted = !voted
        helpful += voted ? 1 : -1
        helpfulBtn.textContent = `Helpful (${helpful})${voted ? ' ✓' : ''}`
        onEvent(voted ? 'Marked review helpful' : 'Removed helpful vote')
      })
      root.appendChild(helpfulBtn)
      return
    }
    if (id === 'notification-center') {
      let unread = 3
      const status = el('div', 'pv-badge outline', `${unread} unread notifications`)
      const row = el('div', 'pv-row')
      row.appendChild(btn('Mark all read', 'primary', () => {
        unread = 0
        status.textContent = '0 unread notifications'
        onEvent('Cleared unread notifications')
      }))
      row.appendChild(btn('Simulate alert', 'outline', () => {
        unread += 1
        status.textContent = `${unread} unread notifications`
        onEvent('Received new notification')
      }))
      root.appendChild(el('div', 'pv-title', lbl || 'Notification Center'))
      root.appendChild(status)
      root.appendChild(row)
      return
    }
    const tasks = [
      { label: 'Audit mobile breakpoints', done: true },
      { label: 'Sync Dark theme tokens', done: false },
      { label: 'Publish Figma library', done: false },
    ]
    const summary = el('div', 'pv-muted-xs', '')
    const list = el('div', 'pv-stack xs')
    const syncTasks = () => {
      summary.textContent = `${tasks.filter((t) => t.done).length}/${tasks.length} completed`
    }
    tasks.forEach((t) => {
      const row = el('label', 'pv-check-row')
      const cb = el('input')
      cb.type = 'checkbox'
      cb.checked = t.done
      cb.addEventListener('change', () => { t.done = cb.checked; syncTasks(); onEvent(`${t.done ? 'Checked' : 'Unchecked'} ${t.label}`) })
      row.appendChild(cb)
      row.appendChild(el('span', '', t.label))
      list.appendChild(row)
    })
    syncTasks()
    root.appendChild(el('div', 'pv-title', lbl || 'Checklist'))
    root.appendChild(summary)
    root.appendChild(list)
    return
  }

  if (
    id === 'bar-chart' ||
    id === 'stacked-bar-chart' ||
    id === 'grouped-bar-chart' ||
    id === 'line-chart' ||
    id === 'area-chart' ||
    id === 'donut-chart' ||
    id === 'pie-chart' ||
    id === 'funnel-chart' ||
    id === 'heatmap' ||
    id === 'cohort-matrix'
  ) {
    const series = [
      { label: 'Jan', value: '42.4k' },
      { label: 'Feb', value: '58.1k' },
      { label: 'Mar', value: '64.9k' },
      { label: 'Apr', value: '79.2k' },
    ]
    const readout = el('div', 'pv-badge outline', 'Hover or click a datapoint to inspect')
    const row = el('div', 'pv-row wrap')
    series.forEach((pt) => {
      row.appendChild(btn(`${pt.label}: ${pt.value}`, 'outline', () => {
        readout.textContent = `${entry.name} · ${pt.label} = ${pt.value}`
        onEvent(`Inspected ${pt.label} (${pt.value})`)
      }))
    })
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    root.appendChild(readout)
    root.appendChild(row)
    return
  }

  if (id === 'pin-keypad') {
    let entered = ''
    root.appendChild(el('div', 'pv-title', lbl || 'Enter 4-digit PIN'))
    const readout = el('div', 'pv-badge outline', '○ ○ ○ ○')
    const pad = el('div', 'pv-row wrap')
    const renderDots = () => {
      readout.textContent = Array.from({ length: 4 }, (_, i) => (i < entered.length ? '●' : '○')).join(' ')
    }
    ;['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach((d) => {
      pad.appendChild(btn(d, 'outline', () => {
        if (entered.length < 4) entered += d
        renderDots()
        onEvent(entered.length === 4 ? 'PIN entered (4/4)' : `PIN digit ${d}`)
      }))
    })
    pad.appendChild(btn('⌫ Clear', 'ghost', () => { entered = ''; renderDots(); onEvent('Cleared PIN') }))
    root.appendChild(readout)
    root.appendChild(pad)
    return
  }

  if (id === 'biometric-auth' || id === 'dynamic-island' || id === 'snap-bottom-sheet' || id === 'onboarding-slider') {
    let idx = 0
    const labels =
      id === 'dynamic-island'
        ? ['Compact Pill', 'Expanded Timer · 02:14', 'Live Delivery ETA']
        : id === 'snap-bottom-sheet'
          ? ['Peek (25%)', 'Half Sheet (50%)', 'Full Sheet (92%)']
          : id === 'onboarding-slider'
            ? ['Slide 1/3 · Import 600+ components', 'Slide 2/3 · Switch 20 design styles', 'Slide 3/3 · Auto Layout Ready']
            : ['Waiting for Face ID…', 'Scanning biometric token…', 'Unlocked ✓']
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    const badge = el('div', 'pv-badge outline', labels[0])
    root.appendChild(badge)
    root.appendChild(btn('Cycle state / Next →', 'primary', () => {
      idx = (idx + 1) % labels.length
      badge.textContent = labels[idx]
      onEvent(`${entry.name} -> ${labels[idx]}`)
    }))
    return
  }

  if (id === 'split-panel' || id === 'comparison-slider' || id === 'mortgage-calculator' || id === 'pricing-calculator') {
    let pct = 50
    const labelMap: Record<string, (n: number) => string> = {
      'split-panel': (n) => `Left Pane ${n}% · Right Pane ${100 - n}%`,
      'comparison-slider': (n) => `Before ${n}% | After ${100 - n}%`,
      'mortgage-calculator': (n) => `$${Math.round(2800 + n * 35)}/mo (${Math.round(n / 2)}% down)`,
      'pricing-calculator': (n) => `${Math.max(1, Math.round(n / 4))} seats · $${Math.max(19, n * 4)}/mo`,
    }
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    const out = el('div', 'pv-badge outline', labelMap[id](pct))
    const range = el('input') as HTMLInputElement
    range.type = 'range'
    range.min = '10'
    range.max = '90'
    range.value = String(pct)
    range.style.width = '100%'
    range.addEventListener('input', () => {
      pct = Number(range.value)
      out.textContent = labelMap[id](pct)
      onEvent(out.textContent)
    })
    root.appendChild(out)
    root.appendChild(range)
    return
  }

  if (id === 'sortable-list' || id === 'multi-step-wizard' || id === 'swipeable-carousel' || id === 'quiz-question-card' || id === 'terminal-prompt') {
    let step = 0
    const states =
      id === 'sortable-list'
        ? ['1. Hero Section | 2. Pricing | 3. Footer', '1. Pricing | 2. Hero Section | 3. Footer']
        : id === 'multi-step-wizard'
          ? ['Step 1 of 3 · Details', 'Step 2 of 3 · Workspace', 'Step 3 of 3 · Launch ✓']
          : id === 'swipeable-carousel'
            ? ['Slide 1 of 4 · Minimal', 'Slide 2 of 4 · Glass', 'Slide 3 of 4 · Brutalist', 'Slide 4 of 4 · Clay']
            : id === 'terminal-prompt'
              ? ['$ npm run build -> waiting', '✓ Built 634 Figma components cleanly']
              : ['Selected: Auto Layout Fill + Hug', '✓ Correct! Responsive frames shrink and grow automatically.']
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    const status = el('div', 'pv-badge outline', states[0])
    root.appendChild(status)
    root.appendChild(btn(id === 'terminal-prompt' ? 'Run command' : 'Next / Toggle', 'primary', () => {
      step = (step + 1) % states.length
      status.textContent = states[step]
      onEvent(states[step])
    }))
    return
  }

  if (id === 'follow-button' || id === 'playback-speed-selector' || id === 'now-playing-screen' || id === 'mini-music-player' || id === 'git-branch-selector' || id === 'api-request-builder' || id === 'pull-request-review' || id === 'leave-request') {
    const opts =
      id === 'follow-button'
        ? ['Follow +', 'Following ✓']
        : id === 'playback-speed-selector'
          ? ['0.75x', '1.0x', '1.25x', '1.5x', '2.0x']
          : id === 'git-branch-selector'
            ? ['main (default)', 'feat/live-parity', 'release/v3.0']
            : id === 'api-request-builder'
              ? ['Send GET', 'Send POST -> 200 OK (38ms)']
              : id === 'pull-request-review'
                ? ['Comment', 'Approve PR ✓', 'Request Changes']
                : id === 'leave-request'
                  ? ['Pending Manager', 'Approved PTO ✓', 'Declined']
                  : ['▶ Play', '⏸ Paused']
    let cur = opts[0]
    const row = el('div', 'pv-row wrap')
    const badge = el('div', 'pv-badge outline', `State: ${cur}`)
    const sync = () => {
      row.innerHTML = ''
      opts.forEach((o) => {
        row.appendChild(btn(o, o === cur ? 'primary' : 'outline', () => {
          cur = o
          badge.textContent = `State: ${cur}`
          sync()
          onEvent(`${entry.name} -> ${cur}`)
        }))
      })
    }
    root.appendChild(el('div', 'pv-title', lbl || entry.name))
    root.appendChild(badge)
    sync()
    root.appendChild(row)
    return
  }

  // Fallback rich preview for remaining static display items
  root.appendChild(el('div', 'pv-title', lbl || entry.name))
  root.appendChild(el('div', 'pv-muted-xs', entry.description))
  if (entry.variants.length > 1) {
    root.appendChild(el('div', 'pv-badge outline', `Variant: ${v}`))
  }
  root.appendChild(btn('Test interactive click', 'outline', () => onEvent(`Interacted with ${entry.name} (${v})`)))
}
