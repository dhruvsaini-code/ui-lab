# Pricing Card

An Apple-styled product catalog pricing plan card supporting active highlight glow structures, check/cross inclusion indices, customizable button states, and badge elements.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | **Required** | Plan layout header title |
| `price` | `string` | **Required** | Large typography price string |
| `period` | `string` | `'/month'` | Price duration suffix |
| `description` | `string` | `undefined` | Subtitle description |
| `features` | `PricingFeature[]` | **Required** | List of features showing checked or missing state |
| `buttonText` | `string` | `'Get Started'` | Text inside the primary button |
| `highlighted` | `boolean` | `false` | Apply violet-gradient borders and shadow glow |
| `badge` | `string` | `undefined` | Float a customizable badge on top of the card |

## Accessibility

- Semantic icons are labelled or hidden from screens to avoid duplicate reads.
- Plan lists are rendered inside lists (`<ul>`/`<li>`) for clear browser structure reading.
