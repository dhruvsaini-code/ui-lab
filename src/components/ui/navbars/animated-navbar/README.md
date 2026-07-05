# Animated Navbar

A sticky header navigation bar that automatically adds glassmorphism on scroll, handles sliding background pill transitions for selected items, and features an animated mobile menu drawer.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `brandName` | `string` | `'UI Lab'` | Logo text title |
| `links` | `NavbarLink[]` | **Required** | List of links displaying label and target href |
| `activeLink` | `string` | `undefined` | Target link active state |
| `onLinkClick` | `(href: string) => void` | `undefined` | Click callback containing selected route string |
| `ctaText` | `string` | `'Get Started'` | Text label inside the CTA button |
| `onCtaClick` | `() => void` | `undefined` | Callback hook for CTA click |

All standard header tag attributes are forwarded.

## Accessibility

- Hamburger button renders `aria-label` attribute.
- Menu drawer handles keyboard focus and can be easily closed.
- Outlines render correctly on focused nav items.
