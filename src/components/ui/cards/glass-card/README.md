# Glass Card

A premium, translucent container component built using glassmorphic styling directives, border reflection shines, title/description slots, action hooks, and Framer Motion lift transformations.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `hoverLift` | `boolean` | `true` | Elevates the card and highlights the borders on hover |
| `title` | `string` | `undefined` | Header title |
| `description` | `string` | `undefined` | Subtitle description |
| `headerAction` | `React.ReactNode` | `undefined` | Layout slot for action components in the upper right |

All other standard div properties can be passed down.

## Accessibility

- Semantic headers (`<h3>`) are rendered for component titles.
- Focusable items inside the card maintain standard tab routing.
