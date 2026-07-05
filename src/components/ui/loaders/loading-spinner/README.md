# Loading Spinner

A highly polished, customizable SVG-based loading spinner. Animates infinitely using linear rotation curves, supporting color profiles, border widths, sizing variations, and pulsing labels.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'accent' \| 'rainbow'` | `'primary'` | Gradient style of the spinner |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Layout diameter dimensions |
| `thickness` | `'thin' \| 'normal' \| 'thick'` | `'normal'` | Border line width |
| `label` | `string` | `undefined` | Subtitle status text to display below the spinner |

All standard div wrapper attributes are supported.

## Accessibility

- The loader includes proper screen reader alerts if customized.
- High contrast borders support clear visibility.
