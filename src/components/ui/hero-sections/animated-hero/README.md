# Animated Hero Section

A premium, full-width landing page Hero Section component featuring ambient glowing background gradient meshes, responsive dot overlay reflections, staggered title fades, and customizable CTA anchors.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | **Required** | Large typography bold title |
| `highlightText` | `string` | `undefined` | Colorful gradient highlighted text |
| `description` | `string` | `undefined` | Narrative paragraph text |
| `primaryCtaText` | `string` | `undefined` | Primary action button text |
| `onPrimaryCtaClick` | `() => void` | `undefined` | Primary action trigger callback |
| `secondaryCtaText` | `string` | `undefined` | Secondary outline button text |
| `onSecondaryCtaClick` | `() => void` | `undefined` | Secondary action trigger callback |

All other standard div layout props are forwarded.

## Accessibility

- Staggered animations use a single trigger to reduce page motion shifts.
- Correct headers tags (`<h1>`) are rendered to map browser sections.
- CTA targets are configured with standard focus styles.
