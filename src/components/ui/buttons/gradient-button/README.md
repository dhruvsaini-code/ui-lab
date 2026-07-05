# Gradient Button

A modern button with vibrant animated gradients, hover glow shadows, custom themes (Sunset, Ocean, Neon, Cosmic), size layouts, loading states, and micro-animations.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'sunset' \| 'ocean' \| 'neon' \| 'cosmic'` | `'sunset'` | Theme color gradient layout |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sizing layout |
| `loading` | `boolean` | `false` | Displays a loading spinner and disables clicks |
| `icon` | `React.ReactNode` | `undefined` | Icon prepended before the children text |

All other standard HTML button props are fully forwarded.

## Accessibility

- Semantic `<button>` element is used.
- Outline focus ring for clear keyboard accessibility.
- ARIA accessibility structures supported.
