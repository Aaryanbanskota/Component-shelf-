(() => {
  const globalStyle = document.createElement('style')
  globalStyle.textContent = `
    :root {
      --figma-color-bg: #ffffff;
      --figma-color-bg-secondary: #f5f5f5;
      --figma-color-bg-tertiary: #e6e6e6;
      --figma-color-bg-hover: #f0f0f0;
      --figma-color-bg-brand: #0d99ff;
      --figma-color-bg-brand-hover: #007be5;
      --figma-color-text: #1e1e1e;
      --figma-color-text-secondary: #6e6e6e;
      --figma-color-text-onbrand: #ffffff;
      --figma-color-border: #e6e6e6;
      --figma-color-border-strong: #c8c8c8;
      --spacer-1: 4px;
      --spacer-2: 8px;
      --spacer-3: 12px;
      --spacer-4: 16px;
      --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --body-medium-fontSize: 11px;
      color-scheme: light;
    }
    html.figma-dark {
      --figma-color-bg: #2c2c2c;
      --figma-color-bg-secondary: #383838;
      --figma-color-bg-tertiary: #444444;
      --figma-color-bg-hover: #3e3e3e;
      --figma-color-bg-brand: #0c8ce9;
      --figma-color-bg-brand-hover: #0d99ff;
      --figma-color-text: #ffffff;
      --figma-color-text-secondary: #b3b3b3;
      --figma-color-text-onbrand: #ffffff;
      --figma-color-border: #444444;
      --figma-color-border-strong: #5c5c5c;
      color-scheme: dark;
    }
    * { box-sizing: border-box; }
    body {
      background: var(--figma-color-bg);
      color: var(--figma-color-text);
      font-family: var(--font-family);
      font-size: var(--body-medium-fontSize);
      overflow-x: hidden;
    }
    fig-content { display: block; }
    fig-group {
      display: block;
      padding: var(--spacer-3);
      border-top: 1px solid var(--figma-color-border);
    }
    fig-group::before {
      content: attr(name);
      display: block;
      font-size: 11px;
      font-weight: 600;
      color: var(--figma-color-text);
      margin-bottom: var(--spacer-2);
    }
    fig-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    fig-field:last-child { margin-bottom: 0; }
    fig-field[direction="vertical"] {
      flex-direction: column;
      align-items: stretch;
      gap: 4px;
    }
    fig-field > label {
      font-size: 11px;
      color: var(--figma-color-text-secondary);
      flex-shrink: 0;
    }
    fig-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: var(--spacer-3);
      border-top: 1px solid var(--figma-color-border);
      background: var(--figma-color-bg);
    }
    fig-footer[sticky] { position: sticky; bottom: 0; }
    fig-footer > label {
      font-size: 11px;
      color: var(--figma-color-text-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `
  document.head.appendChild(globalStyle)

  window.addEventListener('message', (event) => {
    const msg = event.data && event.data.__previewTheme
    if (msg === 'dark') document.documentElement.classList.add('figma-dark')
    else if (msg === 'light') document.documentElement.classList.remove('figma-dark')
  })

  class FigInputText extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    connectedCallback() {
      if (this._input) return
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; width: 100%; }
          input {
            box-sizing: border-box;
            width: 100%;
            height: 28px;
            padding: 0 8px;
            border-radius: 5px;
            border: 1px solid var(--figma-color-border);
            background: var(--figma-color-bg-secondary);
            color: var(--figma-color-text);
            font-family: var(--font-family);
            font-size: 11px;
            outline: none;
          }
          input:focus {
            border-color: var(--figma-color-bg-brand);
            background: var(--figma-color-bg);
          }
        </style>
        <input />
      `
      const input = this.shadowRoot.querySelector('input')
      input.type = this.getAttribute('type') || 'text'
      input.placeholder = this.getAttribute('placeholder') || ''
      input.value = this.getAttribute('value') || ''
      const emit = () => {
        this.setAttribute('value', input.value)
        this.dispatchEvent(new Event('change', { bubbles: true }))
      }
      input.addEventListener('input', emit)
      input.addEventListener('change', emit)
      this._input = input
    }
    get value() {
      return this._input ? this._input.value : (this.getAttribute('value') || '')
    }
    set value(v) {
      const str = v == null ? '' : String(v)
      this.setAttribute('value', str)
      if (this._input) this._input.value = str
    }
  }

  class FigInputNumber extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    connectedCallback() {
      if (this._input) return
      const units = this.getAttribute('units') || ''
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: inline-block; }
          .wrap {
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            height: 28px;
            width: 110px;
            border-radius: 5px;
            border: 1px solid var(--figma-color-border);
            background: var(--figma-color-bg-secondary);
            padding-right: 8px;
          }
          .wrap:focus-within {
            border-color: var(--figma-color-bg-brand);
            background: var(--figma-color-bg);
          }
          input {
            width: 100%;
            height: 100%;
            border: 0;
            background: transparent;
            color: var(--figma-color-text);
            font-family: var(--font-family);
            font-size: 11px;
            padding: 0 4px 0 8px;
            outline: none;
          }
          .unit {
            font-size: 10px;
            color: var(--figma-color-text-secondary);
            user-select: none;
          }
        </style>
        <div class="wrap"><input type="number" />${units ? `<span class="unit">${units}</span>` : ''}</div>
      `
      const input = this.shadowRoot.querySelector('input')
      if (this.hasAttribute('min')) input.min = this.getAttribute('min')
      if (this.hasAttribute('max')) input.max = this.getAttribute('max')
      input.value = this.getAttribute('value') || '400'
      input.addEventListener('input', () => {
        this.setAttribute('value', input.value)
        this.dispatchEvent(new Event('change', { bubbles: true }))
      })
      this._input = input
    }
    get value() {
      return this._input ? this._input.value : (this.getAttribute('value') || '')
    }
    set value(v) {
      const str = v == null ? '' : String(v)
      this.setAttribute('value', str)
      if (this._input) this._input.value = str
    }
  }

  class FigDropdown extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    connectedCallback() {
      if (this._select) return
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; width: 100%; }
          select {
            box-sizing: border-box;
            width: 100%;
            height: 28px;
            padding: 0 8px;
            border-radius: 5px;
            border: 1px solid var(--figma-color-border);
            background: var(--figma-color-bg-secondary);
            color: var(--figma-color-text);
            font-family: var(--font-family);
            font-size: 11px;
            outline: none;
            cursor: pointer;
          }
          select:focus { border-color: var(--figma-color-bg-brand); }
        </style>
        <select></select>
      `
      const select = this.shadowRoot.querySelector('select')
      this._select = select
      this._value = this.getAttribute('value') || ''

      const syncFromLightDom = () => {
        const desired = this._value || this.getAttribute('value') || select.value
        select.innerHTML = ''
        for (const child of Array.from(this.children)) {
          select.appendChild(child.cloneNode(true))
        }
        if (desired && Array.from(select.options).some(o => o.value === desired)) {
          select.value = desired
          this._value = desired
        } else if (select.options.length && desired !== '') {
          select.selectedIndex = 0
          this._value = select.value
        } else if (!select.options.length) {
          this._value = ''
        }
      }
      syncFromLightDom()

      const observer = new MutationObserver(() => syncFromLightDom())
      observer.observe(this, { childList: true, subtree: true })

      select.addEventListener('change', () => {
        this._value = select.value
        this.setAttribute('value', select.value)
        this.dispatchEvent(new Event('change', { bubbles: true }))
      })
    }
    get value() {
      if (this._value !== undefined) return this._value
      return this._select ? this._select.value : (this.getAttribute('value') || '')
    }
    set value(v) {
      const str = v == null ? '' : String(v)
      this._value = str
      this.setAttribute('value', str)
      if (this._select) {
        if (Array.from(this._select.options).some(o => o.value === str)) {
          this._select.value = str
        } else if (!str) {
          this._select.selectedIndex = -1
        }
      }
    }
  }

  class FigOptions extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    connectedCallback() {
      if (this._wrap) return
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: inline-block; }
          .seg {
            display: inline-flex;
            background: var(--figma-color-bg-secondary);
            border: 1px solid var(--figma-color-border);
            border-radius: 6px;
            padding: 2px;
            gap: 2px;
          }
          button {
            border: 0;
            background: transparent;
            color: var(--figma-color-text-secondary);
            font-family: var(--font-family);
            font-size: 11px;
            font-weight: 500;
            padding: 4px 10px;
            border-radius: 4px;
            cursor: pointer;
          }
          button[data-active="true"] {
            background: var(--figma-color-bg);
            color: var(--figma-color-text);
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
          }
        </style>
        <div class="seg"></div>
      `
      const wrap = this.shadowRoot.querySelector('.seg')
      this._wrap = wrap
      const opts = (this.getAttribute('options') || '').split(',').map(s => s.trim()).filter(Boolean)
      const initial = this.getAttribute('value') || opts[0] || ''
      this._value = initial
      opts.forEach(opt => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.textContent = opt
        btn.dataset.value = opt
        btn.dataset.active = String(opt === initial)
        btn.addEventListener('click', () => {
          this.value = opt
          this.dispatchEvent(new Event('change', { bubbles: true }))
        })
        wrap.appendChild(btn)
      })
    }
    get value() {
      return this._value ?? this.getAttribute('value') ?? ''
    }
    set value(v) {
      const str = v == null ? '' : String(v)
      this._value = str
      this.setAttribute('value', str)
      if (this._wrap) {
        for (const btn of this._wrap.querySelectorAll('button')) {
          btn.dataset.active = String(btn.dataset.value === str)
        }
      }
    }
  }

  class FigButton extends HTMLElement {
    static get observedAttributes() { return ['disabled'] }
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    connectedCallback() {
      if (this._btn) return
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: inline-block; flex-shrink: 0; }
          button {
            height: 28px;
            padding: 0 12px;
            border: 0;
            border-radius: 6px;
            background: var(--figma-color-bg-brand);
            color: var(--figma-color-text-onbrand);
            font-family: var(--font-family);
            font-size: 11px;
            font-weight: 500;
            cursor: pointer;
          }
          button:hover:not(:disabled) { background: var(--figma-color-bg-brand-hover); }
          button:disabled { opacity: 0.45; cursor: not-allowed; }
        </style>
        <button type="button"><slot></slot></button>
      `
      const btn = this.shadowRoot.querySelector('button')
      btn.disabled = this.hasAttribute('disabled')
      this._btn = btn
    }
    attributeChangedCallback(name) {
      if (name === 'disabled' && this._btn) {
        this._btn.disabled = this.hasAttribute('disabled')
      }
    }
  }

  for (const tag of ['fig-content', 'fig-group', 'fig-field', 'fig-footer']) {
    if (!customElements.get(tag)) customElements.define(tag, class extends HTMLElement {})
  }
  if (!customElements.get('fig-input-text')) customElements.define('fig-input-text', FigInputText)
  if (!customElements.get('fig-input-number')) customElements.define('fig-input-number', FigInputNumber)
  if (!customElements.get('fig-dropdown')) customElements.define('fig-dropdown', FigDropdown)
  if (!customElements.get('fig-options')) customElements.define('fig-options', FigOptions)
  if (!customElements.get('fig-button')) customElements.define('fig-button', FigButton)
})()
