# Skeleton Loader

A highly configurable placeholder element designed to mock incoming data layouts, utilizing linear gradient shimmer overlays or standard pulsing opacities.

## Installation

No external runtime dependencies are required besides Tailwind CSS.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'text' \| 'avatar' \| 'card' \| 'rectangular'` | `'rectangular'` | Visual shape layout structure |
| `animation` | `'pulse' \| 'shimmer' \| 'none'` | `'shimmer'` | Motion animation type |
| `height` | `string \| number` | `undefined` | Height override CSS value |
| `width` | `string \| number` | `undefined` | Width override CSS value |

All standard div container props can be passed directly.

## Accessibility

- Automatically configured with screen reader friendly hints.
- Adds `aria-busy="true"` container contexts during active loading routines.
