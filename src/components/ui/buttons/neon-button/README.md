# Neon Button

A futuristic, dark-mode optimized button displaying dynamic outer glowing borders, size settings, pulsing hover states, and tap micro-animations.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'purple' \| 'cyan' \| 'green' \| 'rose'` | `'purple'` | Glow color scheme |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sizing layout |
| `pulse` | `boolean` | `true` | Enables active shadow keyframe pulsing |
| `loading` | `boolean` | `false` | Displays a loading spinner and disables clicks |
| `icon` | `React.ReactNode` | `undefined` | Icon prepended before the children text |

All other standard HTML button props are fully forwarded.

## Accessibility

- Full semantic `<button>` attributes supported.
- Clear outline indicator on focus state.
