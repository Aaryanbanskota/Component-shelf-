import { UnsupportedItem } from './types'

export const UNSUPPORTED_ITEMS: UnsupportedItem[] = [
  {
    name: 'Direction (RTL Provider)',
    source: 'shadcn',
    referenceUrl: 'https://ui.shadcn.com/docs/components/direction',
    reason: 'Runtime React context wrapper for RTL text direction rather than a standalone visual UI component.',
  },
  {
    name: 'Haptic Feedback',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components/haptic-feedback',
    reason: 'Browser/mobile Vibration & Taptic Engine JS utility with no visual Figma node representation.',
  },
  {
    name: 'Theme Toggle Effect',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components/theme-toggle-effect',
    reason: 'Relies on CSS View Transitions circular clip-path animation; static Light/Dark theme switching is provided via Theme Switcher instead.',
  },
  {
    name: 'Apple Hello Effect',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components/apple-hello-effect',
    reason: 'Animated SVG stroke-dashoffset handwriting playback cannot run natively as an editable Figma component.',
  },
  {
    name: 'Dot Grid Spotlight / Fluid Gradient Text / Shimmering Text / Spinning Circular Text',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components',
    reason: 'Continuous pointer-tracking shaders and CSS keyframe animation primitives; static design tokens cannot reproduce continuous runtime motion in Figma.',
  },
  {
    name: 'Scroll Fade Effect / Middle Truncation / Twemoji',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components',
    reason: 'DOM scroll-masking, JS string-width truncation, and external CDN emoji image replacement hooks rather than standalone design components.',
  },
  {
    name: 'Text Swap / Icon Swap / Chevrons Up Down / Mobius Loop Icon',
    source: 'chanhdai',
    referenceUrl: 'https://chanhdai.com/components',
    reason: 'Micro-animation icon/text swap wrappers; static icon primitives are embedded directly inside composite components like Copy Button and Combobox.',
  },
]
