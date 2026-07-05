# UI Lab Design System

This document outlines the core visual tokens and styling guidelines for the **UI Lab** project. All components in the library must adhere to these tokens to ensure a unified, premium, Apple-inspired experience.

---

## 1. Theme Strategy

UI Lab is designed with **Dark Mode as the default theme**. However, we support a Light Mode toggle by using standard Tailwind `dark:` variant class structures.

- **Dark Mode class**: Active when the `.dark` class is present on the root `<html>` element.
- **Theme Variables**: We define them using CSS variables in `src/styles/globals.css`, mapped to Tailwind tokens in `tailwind.config.js`.

---

## 2. Color Palette

Rather than using inline hex codes, we use generic CSS variables that automatically swap based on the current theme.

| Token | CSS Variable (Dark Default) | Description |
|---|---|---|
| `background` | `9 9 11` (Zinc 950) | The primary viewport background |
| `foreground` | `250 250 250` (Zinc 50) | Main text color |
| `card` | `18 18 20` (Zinc 900) | Card and container backgrounds |
| `card-foreground` | `244 244 245` (Zinc 100) | Text inside cards |
| `primary` | `139 92 246` (Violet 500) | Primary button, links, highlights |
| `primary-foreground` | `255 255 255` (White) | Text on primary colors |
| `secondary` | `39 39 42` (Zinc 800) | Secondary backgrounds/borders |
| `accent` | `168 85 247` (Purple 500) | Accent glow, highlights |
| `border` | `39 39 42` (Zinc 800) | Thin borders for visual separation |
| `input` | `39 39 42` | Input border and backgrounds |

---

## 3. Typography

We use **Plus Jakarta Sans** as our primary typeface for headers and navigation, and **Inter** (or system defaults) for reading text.

- **Display**: 3.75rem (`text-6xl`) / tracking-tight / font-extrabold
- **H1**: 3rem (`text-5xl`) / tracking-tight / font-bold
- **H2**: 2.25rem (`text-3xl`) / tracking-tight / font-semibold
- **H3**: 1.875rem (`text-2xl`) / tracking-tight / font-semibold
- **H4**: 1.5rem (`text-xl`) / font-medium
- **Body**: 1rem (`text-base`) / leading-relaxed / font-normal
- **Caption**: 0.875rem (`text-sm`) / font-medium

---

## 4. Spacing & Radius

To create a premium, hand-crafted aesthetic:
- **Rounded Corners**: We favor high-radius, soft corners:
  - Default Component Radius: `var(--radius)` = `1rem` (`rounded-2xl` / 16px)
  - Medium Component Radius: `rounded-xl` (12px)
  - Small Component Radius: `rounded-lg` (8px)
- **Whitespace**: Keep layouts breathable with generous spacing:
  - Section spacing: `py-20` to `py-32`
  - Grid gap: `gap-6` or `gap-8`

---

## 5. Elevation & Shadows

We avoid harsh black drop shadows. We favor subtle, layered, colored shadows that match the component's color context.

- **Standard Card Shadow**: `shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]`
- **Primary Glow**: `shadow-[0_8px_30px_rgba(139,92,246,0.15)]`
- **Neon Glow**: `shadow-[0_0_20px_rgba(168,85,247,0.4)]`

Combine shadows with semi-translucent borders (`border-white/10` in dark mode) to achieve depth.

---

## 6. Glassmorphism

To apply glassmorphic properties consistently, use the `.glass-morphic` utility defined in `globals.css`:

```css
.glass-morphic {
  background: rgba(18, 18, 20, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

For light overlays, use `.glass-morphic-light`.

---

## 7. Motion & Easing Tokens

All animations should feel responsive, crisp, and cohesive. We centralize transition configurations in `src/lib/motion.ts`:

- **Easing Curve**: `[0.16, 1, 0.3, 1]` (custom `easeOutExpo` curve for premium sliding/fading)
- **Durations**:
  - Micro-interactions (hover, tap): `0.2s`
  - Mid-scale reveals (menus, components): `0.4s`
  - Entrances / Page transitions: `0.6s`
