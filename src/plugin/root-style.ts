import { getEntryById } from '../catalog'
import { ThemeTokens, paint } from './figma-helpers'

const ATOM_IDS = new Set([
  'button',
  'glass-button',
  'cartoon-button',
  'gradient-button',
  'badge',
  'copy-button',
  'status-button',
  'github-stars',
  'theme-switcher',
  'button-group',
  'toggle',
  'toggle-group',
  'kbd',
  'avatar',
  'breadcrumb',
  'pagination',
  'rating',
  'floating-dock',
  'editor-toolbar',
  'tooltip',
  'label',
  'spinner',
  'marker',
  'share-menu',
])

const CARD_IDS = new Set([
  'card',
  'dialog',
  'alert-dialog',
  'login',
  'pricing',
  'settings',
  'dashboard',
  'calendar',
  'command',
  'drawer',
  'sheet',
  'consent-manager',
  'testimonial',
  'work-experience',
  'bookshelf',
  'questionnaire',
  'trace',
  'timeline',
  'stat-card',
  'product-card',
  'cart-drawer',
  'blog-card',
  'newsletter-box',
  'hero-section',
  'contact-section',
  'footer-section',
  'timescale',
  'react-wheel-picker',
  'lightbox',
  'toc-minimap',
  'signup-block',
  'sidebar-layout',
  'error-404',
  'framer-saas-kit',
  'framer-ai-dark',
  'framer-b2b-agency',
  'framer-mobile-app',
  'framer-changelog',
  'framer-waitlist',
  'framer-bento-portfolio',
  'site-websitetodesign',
  'site-kaimarlow',
  'credit-card-input',
  'address-form',
  'form-section-card',
  'modal-invite-team',
  'modal-api-key',
  'modal-confirm-delete',
  'modal-upgrade-plan',
  'newsletter-modal',
  'social-auth-card',
  'two-factor-auth',
  'email-verification',
  'password-reset',
  'passkey-auth',
  'profile-card',
  'public-profile-header',
  'product-details',
  'product-gallery',
  'appointment-booking',
  'month-calendar',
  'week-calendar',
  'map-card',
  'map-location-picker',
  'delivery-tracking-map',
  'store-locator',
  'live-activity',
  'lock-screen-widget',
  'app-icon-grid',
  'permission-request',
  'biometric-auth',
  'pin-keypad',
  'swipe-card-stack',
  'snap-bottom-sheet',
  'onboarding-slider',
  'app-update-prompt',
  'device-pairing',
  'qr-scanner',
  'qr-code-card',
  'bluetooth-device-picker',
  'battery-widget',
  'design-token-viewer',
  'color-token-palette',
  'type-scale-preview',
  'spacing-scale',
  'shadow-token-gallery',
  'radius-selector',
  'variant-matrix',
  'component-properties',
  'design-doc-card',
  'theme-token-editor',
  'contrast-checker',
  'breakpoint-preview',
  'component-comparison',
  'design-system-changelog',
  'token-export-panel',
  'patient-summary-card',
  'appointment-calendar',
  'prescription-card',
  'medical-history-timeline',
  'health-metric-card',
  'doctor-profile-card',
  'lab-result-card',
  'vital-signs-panel',
  'bank-account-card',
  'credit-score-meter',
  'bank-transfer-form',
  'savings-goal-card',
  'budget-category-card',
  'investment-portfolio',
  'payment-activity-feed',
  'financial-statement',
  'flight-booking-card',
  'hotel-booking-card',
  'travel-itinerary',
  'boarding-pass',
  'hotel-room-selector',
  'trip-expense-card',
  'travel-destination-card',
  'booking-confirmation',
  'course-card',
  'course-progress',
  'lesson-sidebar',
  'video-lesson-player',
  'quiz-question-card',
  'exam-timer',
  'certificate-card',
  'student-grade-table',
  'property-listing-card',
  'property-gallery',
  'property-details',
  'mortgage-calculator',
  'property-comparison',
  'agent-contact-card',
  'property-map-card',
  'property-amenities',
  'sortable-list',
  'sortable-kanban',
  'nested-sortable-tree',
  'split-panel',
  'multi-step-wizard',
  'command-palette-advanced',
  'spotlight-preview',
  'infinite-feed',
  'swipeable-carousel',
  'multi-select-list',
  'comparison-slider',
  'long-press-menu',
  'undo-history',
  'image-hotspots',
  'floating-window',
  'browser-mockup',
  'desktop-window',
  'terminal-prompt',
  'device-frame',
  'website-preview',
  'qr-share-panel',
  'keyboard-shortcut-overlay',
  'changelog-timeline',
  'version-history-panel',
  'feedback-widget',
  'cookie-preferences',
  'maintenance-countdown',
  'referral-card',
  'loyalty-points',
  'achievement-popup',
  'gamification-leaderboard',
  'streak-tracker',
  'map-legend',
  'pricing-calculator',
  'qr-payment-card',
  'style-minimal-kit',
  'style-neumorphism-kit',
  'style-glassmorphism-card',
  'style-brutalist-panel',
  'style-neobrutalist-card',
  'style-retro-pixel-ui',
  'style-claymorphism-card',
  'style-swiss-poster',
  'style-editorial-card',
  'style-material-surface',
  'style-fluent-acrylic',
  'style-ios-sheet',
  'style-android-material3',
  'style-skeuomorphic-ctrl',
  'style-y2k-chrome',
  'style-cyberpunk-hud',
  'style-retro-terminal-ui',
  'style-aurora-glass',
  'style-bento-showcase',
  'style-monochrome-grid',
])

export function getRootStyleKind(id: string): 'atom' | 'card' | 'flush' {
  if (ATOM_IDS.has(id) || getEntryById(id)?.isAtom) return 'atom'
  if (CARD_IDS.has(id)) return 'card'
  return 'flush'
}

export function applyRootContainerStyle(
  root: {
    layoutMode: 'NONE' | 'VERTICAL' | 'HORIZONTAL' | 'GRID'
    primaryAxisSizingMode: 'AUTO' | 'FIXED'
    counterAxisSizingMode: 'AUTO' | 'FIXED'
    layoutSizingHorizontal: 'FIXED' | 'HUG' | 'FILL'
    layoutSizingVertical: 'FIXED' | 'HUG' | 'FILL'
    paddingTop: number
    paddingBottom: number
    paddingLeft: number
    paddingRight: number
    itemSpacing: number
    fills: ReadonlyArray<Paint> | symbol
    cornerRadius: number | symbol
    clipsContent: boolean
    resize(w: number, h: number): void
  },
  id: string,
  width: number,
  tokens: ThemeTokens
): void {
  const kind = getRootStyleKind(id)
  root.layoutMode = 'VERTICAL'
  root.primaryAxisSizingMode = 'AUTO'
  root.clipsContent = false

  if (kind === 'atom') {
    root.counterAxisSizingMode = 'AUTO'
    root.layoutSizingHorizontal = 'HUG'
    root.layoutSizingVertical = 'HUG'
    root.paddingTop = 0
    root.paddingBottom = 0
    root.paddingLeft = 0
    root.paddingRight = 0
    root.itemSpacing = 8
    root.fills = []
    root.cornerRadius = 0
  } else if (kind === 'flush') {
    root.resize(width, 1)
    root.counterAxisSizingMode = 'FIXED'
    root.layoutSizingHorizontal = 'FIXED'
    root.layoutSizingVertical = 'HUG'
    root.paddingTop = 0
    root.paddingBottom = 0
    root.paddingLeft = 0
    root.paddingRight = 0
    root.itemSpacing = 10
    root.fills = []
    root.cornerRadius = 0
  } else {
    root.resize(width, 1)
    root.counterAxisSizingMode = 'FIXED'
    root.layoutSizingHorizontal = 'FIXED'
    root.layoutSizingVertical = 'HUG'
    root.paddingTop = 24
    root.paddingBottom = 24
    root.paddingLeft = 24
    root.paddingRight = 24
    root.itemSpacing = 14
    root.fills = [paint(tokens.bg, tokens.bgOpacity ?? 1)]
    root.cornerRadius = tokens.radiusCard ?? 12
  }
}
