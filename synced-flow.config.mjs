import { defineConfig } from '@syncedco/flow/config'
import { themePresets } from '@syncedco/flow/presets'

const syncedMotionColours = {
  ...themePresets.darkApp.colours,
  background: 'oklch(16% 0.025 255)',
  foreground: 'oklch(96% 0.012 82)',
  muted: 'oklch(70% 0.018 240)',
  subtle: 'oklch(38% 0.02 255)',
  surface: 'oklch(20% 0.027 252)',
  surfaceAlt: 'oklch(96% 0.012 82)',
  surfaceRaised: 'oklch(24% 0.028 250)',
  surfaceRaised2: 'oklch(27% 0.026 248)',
  surfaceHover: 'oklch(68% 0.1 181 / 0.12)',
  surfaceInset: 'oklch(13% 0.026 256)',
  borderSubtle: 'oklch(100% 0 0 / 0.08)',
  border: 'oklch(100% 0 0 / 0.13)',
  borderStrong: 'oklch(0% 0 0 / 0.16)',
  backdrop: 'oklch(0% 0 0 / 0.72)',
  primary: 'oklch(68% 0.1 181)',
  primaryHover: 'oklch(74% 0.1 181)',
  primaryForeground: 'oklch(16% 0.025 255)',
  primarySoft: 'oklch(68% 0.1 181 / 0.14)',
  primarySoftBorder: 'oklch(68% 0.1 181 / 0.32)',
  link: 'oklch(68% 0.1 181)',
  linkHover: 'oklch(74% 0.1 181)',
  accent: 'oklch(74% 0.11 75)',
  accentForeground: 'oklch(16% 0.025 255)',
  danger: 'oklch(62% 0.15 28)',
  dangerForeground: 'oklch(96% 0.012 82)',
  categorical1: 'oklch(68% 0.1 181)',
  categorical2: 'oklch(74% 0.11 75)',
  categorical3: 'oklch(62% 0.15 28)',
  categorical4: 'oklch(96% 0.012 82)',
  categorical5: 'oklch(70% 0.018 240)',
  categorical6: 'oklch(38% 0.02 255)',
  ring: 'oklch(74% 0.1 181)',
}

// Optional studies for the local motion-gallery prototype. These are exported
// as data so the prototype can generate a scoped theme sheet without changing
// the package's default Flow theme or leaking prototype values into consumers.
export const galleryPrototypeFonts = Object.freeze({
  sans: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif",
  display: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif",
})

export const galleryPrototypePalettes = Object.freeze({
  paper: Object.freeze({
    label: 'Paper Lab',
    scheme: 'light',
    colours: Object.freeze({
      background: 'oklch(96% 0.018 82)', foreground: 'oklch(22% 0.025 258)', muted: 'oklch(48% 0.025 258)', subtle: 'oklch(83% 0.025 82)',
      surface: 'oklch(99% 0.008 82)', surfaceAlt: 'oklch(92% 0.025 82)', surfaceRaised: 'oklch(100% 0 0)', surfaceRaised2: 'oklch(92% 0.025 82)', surfaceHover: 'oklch(55% 0.18 255 / 0.1)', surfaceInset: 'oklch(18% 0.025 258)',
      borderSubtle: 'oklch(22% 0.025 258 / 0.12)', border: 'oklch(22% 0.025 258 / 0.24)', borderStrong: 'oklch(22% 0.025 258 / 0.52)', backdrop: 'oklch(18% 0.025 258 / 0.76)',
      primary: 'oklch(51% 0.19 258)', primaryHover: 'oklch(44% 0.19 258)', primaryForeground: 'oklch(99% 0.008 82)', primarySoft: 'oklch(51% 0.19 258 / 0.12)', primarySoftBorder: 'oklch(51% 0.19 258 / 0.34)',
      link: 'oklch(45% 0.18 258)', linkHover: 'oklch(36% 0.17 258)', accent: 'oklch(64% 0.2 34)', accentForeground: 'oklch(18% 0.025 258)', ring: 'oklch(51% 0.19 258)',
      placeholder: 'oklch(43% 0.025 258)', prototypePosterInk: 'oklch(94% 0.018 82)',
      categorical1: 'oklch(51% 0.19 258)', categorical2: 'oklch(64% 0.2 34)', categorical3: 'oklch(67% 0.13 155)', categorical4: 'oklch(65% 0.14 305)', categorical5: 'oklch(68% 0.13 80)', categorical6: 'oklch(58% 0.13 215)',
    }),
  }),
  signal: Object.freeze({
    label: 'Signal Studio', scheme: 'dark', colours: Object.freeze({
      background: 'oklch(13% 0.025 255)', foreground: 'oklch(95% 0.018 82)', muted: 'oklch(72% 0.02 245)', subtle: 'oklch(38% 0.025 255)',
      surface: 'oklch(18% 0.03 255)', surfaceAlt: 'oklch(24% 0.03 255)', surfaceRaised: 'oklch(22% 0.032 252)', surfaceRaised2: 'oklch(26% 0.03 250)', surfaceHover: 'oklch(68% 0.2 34 / 0.13)', surfaceInset: 'oklch(9% 0.02 258)',
      borderSubtle: 'oklch(95% 0.018 82 / 0.1)', border: 'oklch(95% 0.018 82 / 0.2)', borderStrong: 'oklch(95% 0.018 82 / 0.45)', backdrop: 'oklch(5% 0.02 258 / 0.8)',
      primary: 'oklch(68% 0.2 34)', primaryHover: 'oklch(74% 0.18 34)', primaryForeground: 'oklch(12% 0.02 255)', primarySoft: 'oklch(68% 0.2 34 / 0.14)', primarySoftBorder: 'oklch(68% 0.2 34 / 0.36)',
      link: 'oklch(78% 0.12 220)', linkHover: 'oklch(86% 0.09 220)', accent: 'oklch(78% 0.12 220)', accentForeground: 'oklch(12% 0.02 255)', ring: 'oklch(78% 0.12 220)',
      placeholder: 'oklch(73% 0.02 245)', prototypePosterInk: 'oklch(95% 0.018 82)',
      categorical1: 'oklch(68% 0.2 34)', categorical2: 'oklch(78% 0.12 220)', categorical3: 'oklch(80% 0.14 100)', categorical4: 'oklch(72% 0.15 300)', categorical5: 'oklch(73% 0.12 165)', categorical6: 'oklch(76% 0.1 65)',
    }),
  }),
  night: Object.freeze({
    label: 'Night Spectrum', scheme: 'dark', colours: Object.freeze({
      background: 'oklch(14% 0.035 315)', foreground: 'oklch(91% 0.035 305)', muted: 'oklch(70% 0.035 305)', subtle: 'oklch(38% 0.045 315)',
      surface: 'oklch(19% 0.045 315)', surfaceAlt: 'oklch(25% 0.045 315)', surfaceRaised: 'oklch(23% 0.05 315)', surfaceRaised2: 'oklch(27% 0.05 315)', surfaceHover: 'oklch(83% 0.18 120 / 0.12)', surfaceInset: 'oklch(10% 0.03 315)',
      borderSubtle: 'oklch(91% 0.035 305 / 0.1)', border: 'oklch(91% 0.035 305 / 0.2)', borderStrong: 'oklch(91% 0.035 305 / 0.45)', backdrop: 'oklch(6% 0.025 315 / 0.82)',
      primary: 'oklch(83% 0.18 120)', primaryHover: 'oklch(88% 0.15 120)', primaryForeground: 'oklch(14% 0.035 315)', primarySoft: 'oklch(83% 0.18 120 / 0.13)', primarySoftBorder: 'oklch(83% 0.18 120 / 0.35)',
      link: 'oklch(72% 0.17 250)', linkHover: 'oklch(80% 0.14 250)', accent: 'oklch(72% 0.17 250)', accentForeground: 'oklch(14% 0.035 315)', ring: 'oklch(83% 0.18 120)',
      placeholder: 'oklch(73% 0.035 305)', prototypePosterInk: 'oklch(94% 0.025 305)',
      categorical1: 'oklch(83% 0.18 120)', categorical2: 'oklch(72% 0.17 250)', categorical3: 'oklch(72% 0.18 25)', categorical4: 'oklch(74% 0.16 330)', categorical5: 'oklch(78% 0.13 190)', categorical6: 'oklch(80% 0.13 75)',
    }),
  }),
})

export default defineConfig({
  scan: ['example'],
  out: 'example/synced-flow.generated.css',
  responsiveVariants: false,
  theme: {
    ...themePresets.darkApp,
    colours: syncedMotionColours,
    darkColours: syncedMotionColours,
    layout: {
      ...themePresets.darkApp.layout,
      containerMax: '92rem',
      gutter: 'var(--sf-space-s-l)',
    },
  },
})
