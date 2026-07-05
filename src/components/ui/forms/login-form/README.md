# Login Form

A highly-polished card-based Login Form containing semantic input layouts, validation checks, custom loading indicators, hide/show password utilities, and slide-in entrance animations.

## Installation

Ensure you have the required dependencies installed:

```bash
npm install framer-motion lucide-react
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSubmitSuccess` | `(data: { email: string }) => void` | `undefined` | Callback function triggered upon successful authentication validation |
| `loading` | `boolean` | `false` | Sets initial state values for processing indicators |

All standard form tag attributes are supported.

## Accessibility

- Semantic labels associated correctly to respective input tags.
- Support keypress `Enter` submissions.
- Focused outlines visible during tab selection.
