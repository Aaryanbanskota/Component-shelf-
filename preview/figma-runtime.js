(() => {
  let nextId = 1

  function solidToCss(paints) {
    if (!Array.isArray(paints) || paints.length === 0) return 'transparent'
    const first = paints[0]
    if (!first || first.type !== 'SOLID' || first.visible === false) return 'transparent'
    const r = Math.round((first.color.r ?? 0) * 255)
    const g = Math.round((first.color.g ?? 0) * 255)
    const b = Math.round((first.color.b ?? 0) * 255)
    const a = first.opacity !== undefined ? first.opacity : 1
    return `rgba(${r}, ${g}, ${b}, ${a})`
  }

  function fontWeightFromStyle(style) {
    const s = String(style || 'Regular').toLowerCase()
    if (s.includes('bold') && s.includes('semi')) return 600
    if (s.includes('bold')) return 700
    if (s.includes('medium')) return 500
    if (s.includes('light')) return 300
    return 400
  }

  function createBaseNode(type) {
    const pluginData = new Map()
    const node = {
      id: `node-${nextId++}`,
      type,
      name: type,
      description: '',
      parent: null,
      children: [],
      x: 0,
      y: 0,
      width: 100,
      height: 100,
      layoutMode: 'NONE',
      layoutWrap: 'NO_WRAP',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'MIN',
      counterAxisAlignItems: 'MIN',
      paddingTop: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
      itemSpacing: 0,
      counterAxisSpacing: 0,
      layoutSizingHorizontal: 'FIXED',
      layoutSizingVertical: 'HUG',
      fills: [],
      strokes: [],
      strokeWeight: 1,
      cornerRadius: 0,
      opacity: 1,
      rotation: 0,
      effects: [],
      clipsContent: true,
      _svgMarkup: null,
      fontName: { family: 'Inter', style: 'Regular' },
      fontSize: 14,
      lineHeight: { unit: 'AUTO' },
      characters: '',
      textAutoResize: 'NONE',
      textAlignHorizontal: 'LEFT',
      relaunchData: {},
      appendChild(child) {
        if (child.parent && child.parent !== this) {
          const idx = child.parent.children.indexOf(child)
          if (idx >= 0) child.parent.children.splice(idx, 1)
        }
        child.parent = this
        this.children.push(child)
      },
      resize(w, h) {
        this.width = Math.max(0, Number(w) || 0)
        this.height = Math.max(0, Number(h) || 0)
      },
      setPluginData(k, v) {
        pluginData.set(String(k), String(v))
      },
      getPluginData(k) {
        return pluginData.get(String(k)) || ''
      },
      getPluginDataKeys() {
        return Array.from(pluginData.keys())
      },
      setRelaunchData(data) {
        this.relaunchData = { ...data }
      },
      remove() {
        if (this.parent && Array.isArray(this.parent.children)) {
          const idx = this.parent.children.indexOf(this)
          if (idx >= 0) this.parent.children.splice(idx, 1)
        }
        this.parent = null
      },
      _pluginData: pluginData,
    }
    return node
  }

  function applyChildSizing(el, node, parent) {
    if (!parent || parent.layoutMode === 'NONE') return
    if (node.layoutSizingHorizontal === 'FILL') {
      if (parent.layoutMode === 'VERTICAL') {
        el.style.width = '100%'
        el.style.alignSelf = 'stretch'
      } else {
        el.style.flex = '1 1 0%'
        el.style.minWidth = '0'
      }
    } else if (node.layoutSizingHorizontal === 'HUG') {
      el.style.width = 'fit-content'
      el.style.flexShrink = '0'
    }
  }

  function renderNodeToDOM(node, parentNode = null) {
    const el = document.createElement('div')
    el.dataset.nodeId = node.id
    el.dataset.nodeType = node.type
    el.title = `${node.name} (${node.type})`
    if (node.opacity !== undefined && node.opacity < 1) {
      el.style.opacity = String(node.opacity)
    }
    if (node.rotation) {
      el.style.transform = `rotate(${-node.rotation}deg)`
      el.style.transformOrigin = 'top left'
    }
    if (node.blendMode) {
      el.style.mixBlendMode = String(node.blendMode).toLowerCase().replace(/_/g, '-')
    }

    if (node._svgMarkup && node.type === 'FRAME') {
      el.style.width = `${node.width}px`
      el.style.height = `${node.height}px`
      el.style.flexShrink = '0'
      const img = document.createElement('img')
      img.alt = node.name
      img.style.width = '100%'
      img.style.height = '100%'
      img.style.display = 'block'
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(node._svgMarkup)
      el.appendChild(img)
      return el
    }

    if (node.type === 'TEXT') {
      el.textContent = node.characters
      el.style.fontFamily = `'${node.fontName?.family || 'Inter'}', -apple-system, BlinkMacSystemFont, sans-serif`
      el.style.fontWeight = String(fontWeightFromStyle(node.fontName?.style))
      el.style.fontSize = `${node.fontSize || 14}px`
      if (node.lineHeight && node.lineHeight.unit === 'PERCENT') {
        el.style.lineHeight = `${node.lineHeight.value}%`
      } else if (node.lineHeight && node.lineHeight.unit === 'PIXELS') {
        el.style.lineHeight = `${node.lineHeight.value}px`
      } else {
        el.style.lineHeight = '1.4'
      }
      const gradText = Array.isArray(node.fills) ? node.fills.find((f) => f && f.type === 'GRADIENT_LINEAR') : null
      if (gradText && Array.isArray(gradText.gradientStops) && gradText.gradientStops.length >= 2) {
        const stops = gradText.gradientStops.map((st) => {
          const c = st.color
          return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${c.a ?? 1}) ${Math.round((st.position || 0) * 100)}%`
        }).join(', ')
        el.style.backgroundImage = `linear-gradient(90deg, ${stops})`
        el.style.webkitBackgroundClip = 'text'
        el.style.backgroundClip = 'text'
        el.style.webkitTextFillColor = 'transparent'
        el.style.color = 'transparent'
      } else {
        el.style.color = solidToCss(node.fills)
      }
      if (node.textDecoration === 'UNDERLINE') el.style.textDecoration = 'underline'
      else if (node.textDecoration === 'STRIKETHROUGH') el.style.textDecoration = 'line-through'
      el.style.textAlign = (node.textAlignHorizontal || 'LEFT').toLowerCase()
      el.style.whiteSpace = node.textAutoResize === 'WIDTH_AND_HEIGHT' ? 'pre' : 'pre-wrap'
      el.style.wordBreak = 'break-word'
      if (node.layoutSizingHorizontal === 'FILL') {
        applyChildSizing(el, node, parentNode)
      } else if (node.textAutoResize === 'HEIGHT') {
        el.style.width = `${node.width}px`
        el.style.flexShrink = '0'
      } else if (node.textAutoResize === 'NONE') {
        el.style.width = `${node.width}px`
        el.style.height = `${node.height}px`
      }
      return el
    }

    if (node.type === 'RECTANGLE' || node.type === 'ELLIPSE') {
      el.style.width = `${node.width}px`
      el.style.height = `${node.height}px`
      el.style.flexShrink = '0'
      const firstFill = Array.isArray(node.fills) ? node.fills[0] : null
      if (firstFill && firstFill.type === 'IMAGE' && firstFill.imageHash && imageRegistry.has(firstFill.imageHash)) {
        const url = imageRegistry.get(firstFill.imageHash)
        el.style.overflow = 'hidden'
        el.style.background = '#f4f4f5'
        const img = document.createElement('img')
        img.src = url
        img.alt = node.name
        img.style.width = '100%'
        img.style.height = '100%'
        img.style.display = 'block'
        img.style.objectFit = firstFill.scaleMode === 'FIT' ? 'contain' : 'cover'
        el.appendChild(img)
      } else {
        el.style.background = solidToCss(node.fills)
      }
      el.style.borderRadius = node.type === 'ELLIPSE' ? '9999px' : `${node.cornerRadius || 0}px`
      if (Array.isArray(node.strokes) && node.strokes.length) {
        el.style.boxShadow = `inset 0 0 0 ${node.strokeWeight || 1}px ${solidToCss(node.strokes)}`
      }
      applyChildSizing(el, node, parentNode)
      return el
    }

    // FRAME, COMPONENT, or COMPONENT_SET
    el.style.boxSizing = 'border-box'
    if (Array.isArray(node.fills) && node.fills.length) {
      const gradFill = node.fills.find((f) => f && (f.type === 'GRADIENT_LINEAR' || f.type === 'GRADIENT_RADIAL' || f.type === 'GRADIENT_ANGULAR'))
      if (gradFill && Array.isArray(gradFill.gradientStops) && gradFill.gradientStops.length >= 2) {
        const stops = gradFill.gradientStops.map((st) => {
          const c = st.color
          return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${c.a ?? 1}) ${Math.round((st.position || 0) * 100)}%`
        }).join(', ')
        if (gradFill.type === 'GRADIENT_RADIAL') {
          el.style.background = `radial-gradient(circle, ${stops})`
        } else if (gradFill.type === 'GRADIENT_ANGULAR') {
          el.style.background = `conic-gradient(${stops})`
        } else {
          let deg = 180
          if (Array.isArray(gradFill.gradientTransform) && gradFill.gradientTransform[0]) {
            const dx = gradFill.gradientTransform[0][0] ?? 0
            const dy = gradFill.gradientTransform[0][1] ?? 1
            deg = Math.round((Math.atan2(dx, -dy) * 180) / Math.PI)
          }
          el.style.background = `linear-gradient(${deg}deg, ${stops})`
        }
      } else {
        el.style.background = solidToCss(node.fills)
      }
    } else {
      el.style.background = 'transparent'
    }
    if ('topLeftRadius' in node || 'topRightRadius' in node) {
      el.style.borderRadius = `${node.topLeftRadius || 0}px ${node.topRightRadius || 0}px ${node.bottomRightRadius || 0}px ${node.bottomLeftRadius || 0}px`
    } else {
      el.style.borderRadius = `${node.cornerRadius || 0}px`
    }
    el.style.overflow = node.clipsContent ? 'hidden' : 'visible'

    const shadows = []
    if (node.type === 'COMPONENT_SET') {
      el.style.border = '1.5px dashed #9747ff'
      el.style.borderRadius = '10px'
      el.style.background = 'rgba(151, 71, 255, 0.03)'
    } else if (Array.isArray(node.strokes) && node.strokes.length) {
      const sc = solidToCss(node.strokes)
      if ('strokeTopWeight' in node) {
        if (node.strokeTopWeight) el.style.borderTop = `${node.strokeTopWeight}px solid ${sc}`
        if (node.strokeRightWeight) el.style.borderRight = `${node.strokeRightWeight}px solid ${sc}`
        if (node.strokeBottomWeight) el.style.borderBottom = `${node.strokeBottomWeight}px solid ${sc}`
        if (node.strokeLeftWeight) el.style.borderLeft = `${node.strokeLeftWeight}px solid ${sc}`
      } else {
        shadows.push(`inset 0 0 0 ${node.strokeWeight || 1}px ${sc}`)
      }
    }
    if (Array.isArray(node.effects)) {
      for (const eff of node.effects) {
        if (eff && (eff.type === 'DROP_SHADOW' || eff.type === 'INNER_SHADOW') && eff.visible !== false && eff.color) {
          const c = eff.color
          const prefix = eff.type === 'INNER_SHADOW' ? 'inset ' : ''
          shadows.push(`${prefix}${eff.offset?.x || 0}px ${eff.offset?.y || 0}px ${eff.radius || 0}px ${eff.spread || 0}px rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${c.a ?? 1})`)
        }
      }
    }
    if (shadows.length) el.style.boxShadow = shadows.join(', ')

    const alignMap = { MIN: 'flex-start', CENTER: 'center', MAX: 'flex-end', SPACE_BETWEEN: 'space-between' }

    if (node.layoutMode === 'VERTICAL' || node.layoutMode === 'HORIZONTAL') {
      el.style.display = 'flex'
      el.style.flexDirection = node.layoutMode === 'VERTICAL' ? 'column' : 'row'
      el.style.gap = `${node.itemSpacing || 0}px`
      el.style.padding = `${node.paddingTop || 0}px ${node.paddingRight || 0}px ${node.paddingBottom || 0}px ${node.paddingLeft || 0}px`
      el.style.justifyContent = alignMap[node.primaryAxisAlignItems] || 'flex-start'
      el.style.alignItems = alignMap[node.counterAxisAlignItems] || 'flex-start'
      if (node.layoutWrap === 'WRAP') {
        el.style.flexWrap = 'wrap'
        if (node.counterAxisSpacing) el.style.rowGap = `${node.counterAxisSpacing}px`
      }

      if (node.layoutSizingHorizontal === 'FILL' && parentNode && parentNode.layoutMode !== 'NONE') {
        applyChildSizing(el, node, parentNode)
      } else if (node.layoutSizingHorizontal === 'HUG' || (node.layoutMode === 'VERTICAL' && node.counterAxisSizingMode === 'AUTO') || (node.layoutMode === 'HORIZONTAL' && node.primaryAxisSizingMode === 'AUTO')) {
        el.style.width = 'fit-content'
      } else {
        el.style.width = `${node.width}px`
      }

      if (node.layoutSizingVertical === 'FIXED' || (node.layoutMode === 'VERTICAL' && node.primaryAxisSizingMode === 'FIXED') || (node.layoutMode === 'HORIZONTAL' && node.counterAxisSizingMode === 'FIXED')) {
        el.style.height = `${node.height}px`
      }
      el.style.flexShrink = '0'
    } else {
      el.style.position = 'relative'
      el.style.width = `${node.width}px`
      el.style.height = `${node.height}px`
    }

    for (const child of node.children) {
      const childEl = renderNodeToDOM(child, node)
      if (node.layoutMode === 'NONE') {
        childEl.style.position = 'absolute'
        childEl.style.left = `${child.x || 0}px`
        childEl.style.top = `${child.y || 0}px`
      }
      el.appendChild(childEl)
    }

    return el
  }

  const imageRegistry = new Map()
  let imgCounter = 1

  function registerBytesImage(bytes) {
    const hash = `img-${imgCounter++}`
    try {
      if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        const blob = new Blob([bytes])
        imageRegistry.set(hash, URL.createObjectURL(blob))
      }
    } catch {}
    return { hash, async getBytesAsync() { return bytes } }
  }

  function createFigmaRuntime({
    iframe,
    shimUrl = '/preview/fig-ui-shim.js',
    onNodesChanged,
    onSelectionChanged,
    onNotify,
    onResize,
    getTheme,
    existingPage,
  }) {
    const page = existingPage || {
      id: 'page-1',
      name: 'Page 1',
      children: [],
      selection: [],
      appendChild(node) {
        if (node.parent && node.parent !== this && Array.isArray(node.parent.children)) {
          const idx = node.parent.children.indexOf(node)
          if (idx >= 0) node.parent.children.splice(idx, 1)
        }
        node.parent = this
        if (!this.children.includes(node)) this.children.push(node)
      },
    }

    const root = createBaseNode('DOCUMENT')
    let uiMessageHandler = null

    const messageListener = (event) => {
      if (!iframe || event.source !== iframe.contentWindow) return
      const msg = event.data && event.data.pluginMessage
      if (msg && typeof uiMessageHandler === 'function') {
        if (msg.type === 'ready') {
          iframe.contentWindow.postMessage({ pluginMessage: { type: 'env', simulated: true } }, '*')
        }
        uiMessageHandler(msg)
      }
    }
    window.addEventListener('message', messageListener)

    const figma = {
      root,
      currentPage: page,
      viewport: {
        center: { x: 400, y: 300 },
        scrollAndZoomIntoView(nodes) {
          if (onNodesChanged) onNodesChanged(page.children, nodes)
        },
      },
      async loadFontAsync() {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready } catch {}
        }
      },
      createComponent() {
        const node = createBaseNode('COMPONENT')
        page.appendChild(node)
        return node
      },
      combineAsVariants(nodes, parent) {
        const set = createBaseNode('COMPONENT_SET')
        for (const n of nodes) {
          if (n.parent && Array.isArray(n.parent.children)) {
            const idx = n.parent.children.indexOf(n)
            if (idx >= 0) n.parent.children.splice(idx, 1)
          }
          set.appendChild(n)
        }
        ;(parent || page).appendChild(set)
        return set
      },
      createFrame() {
        return createBaseNode('FRAME')
      },
      createText() {
        return createBaseNode('TEXT')
      },
      createRectangle() {
        return createBaseNode('RECTANGLE')
      },
      createEllipse() {
        return createBaseNode('ELLIPSE')
      },
      createNodeFromSvg(svg) {
        const frame = createBaseNode('FRAME')
        frame.name = 'SVG Vector'
        frame._svgMarkup = String(svg || '')
        return frame
      },
      createImage(bytes) {
        return registerBytesImage(bytes)
      },
      async createImageAsync(src) {
        const hash = `img-${imgCounter++}`
        imageRegistry.set(hash, String(src))
        return { hash, async getBytesAsync() { return new Uint8Array(0) } }
      },
      notify(message, options) {
        if (onNotify) onNotify(String(message), options || {})
      },
      clientStorage: {
        async getAsync(key) {
          try {
            const raw = window.localStorage.getItem(`figma_cs:${key}`)
            return raw === null ? undefined : JSON.parse(raw)
          } catch { return undefined }
        },
        async setAsync(key, val) {
          try { window.localStorage.setItem(`figma_cs:${key}`, JSON.stringify(val)) } catch {}
        },
        async deleteAsync(key) {
          try { window.localStorage.removeItem(`figma_cs:${key}`) } catch {}
        },
      },
      showUI(html, options = {}) {
        const themeClass = getTheme && getTheme() === 'dark' ? ' class="figma-dark"' : ''
        const simScript = `<script>window.__FIGMA_SIMULATED_ENV__=true;</script>`
        const shimTag = `${simScript}<script src="${shimUrl}"></script>`
        let injected = String(html || '')
        if (injected.includes('</head>')) {
          injected = injected.replace('</head>', () => `${shimTag}</head>`)
        } else {
          injected = shimTag + injected
        }
        if (themeClass) {
          injected = injected.replace('<html', () => `<html${themeClass}`)
        }
        if (onResize && (options.width || options.height)) {
          onResize(options.width || 820, options.height || 640)
        }
        iframe.srcdoc = injected
      },
      ui: {
        resize(w, h) {
          if (onResize) onResize(w, h)
        },
        postMessage(pluginMessage) {
          if (iframe && iframe.contentWindow) {
            iframe.contentWindow.postMessage({ pluginMessage }, '*')
          }
        },
        set onmessage(fn) {
          uiMessageHandler = fn
        },
        get onmessage() {
          return uiMessageHandler
        },
      },
    }

    let internalSelection = page.selection || []
    Object.defineProperty(page, 'selection', {
      configurable: true,
      get() {
        return internalSelection
      },
      set(val) {
        internalSelection = Array.isArray(val) ? val : []
        if (onSelectionChanged) onSelectionChanged(internalSelection)
      },
    })

    return {
      figma,
      page,
      run(codeJs, rawHtml) {
        const fn = new Function('figma', '__html__', codeJs)
        fn(figma, rawHtml)
      },
      destroy() {
        window.removeEventListener('message', messageListener)
      },
    }
  }

  window.FigmaPreviewRuntime = {
    createFigmaRuntime,
    renderNodeToDOM,
  }
})()
