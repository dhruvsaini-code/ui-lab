# Glass Button

A sleek glassmorphic button component featuring backdrop blur, subtle borders, reflective shine, custom variants, sizes, loading indicators, and tap/hover micro-animations.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'accent' \| 'danger'` | `'primary'` | Visual style of the glass button |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sizing layout |
| `loading` | `boolean` | `false` | Disables button and displays a spinning loader |
| `icon` | `React.ReactNode` | `undefined` | Icon prepended before the children text |

Any other standard HTML button props are fully forwarded.

## Accessibility

- Semantic `<button>` element is used.
- `disabled` state correctly updates visual properties and blocks input.
- Clear `:focus-visible` styling (outline ring) for keyboard navigation.
