# Contributing to UI Lab

We are thrilled that you want to contribute! To maintain a high level of code quality, structural alignment, and premium visual standards, all new components must adhere to the folder contract defined below.

---

## Component Folder Contract

Every component added to UI Lab must reside in its own subdirectory inside `src/components/ui/` grouped by category (e.g. `src/components/ui/buttons/my-new-button/`).

The folder must contain the following files:

```
my-new-button/
├── MyNewButton.tsx        # Reusable component source code
├── MyNewButton.types.ts   # TypeScript Interfaces & Exported Types
├── MyNewButton.preview.tsx# Mini isolated layout used in grid previews
├── MyNewButton.example.tsx# Real-world usage examples shown in the playground
├── README.md              # Documentation: installation, usage, API, accessibility notes
└── index.ts               # Public entry point for clean imports
```

### 1. Types Contract (`MyNewButton.types.ts`)
- Explicitly define and export the component's props interface.
- Ensure the interface extends standard HTML element attributes where appropriate (e.g. `React.ButtonHTMLAttributes<HTMLButtonElement>`).

### 2. Implementation Contract (`MyNewButton.tsx`)
- Write modular, readable code.
- Avoid hardcoded values; use theme variables or props.
- Accept a `className` prop and merge classes using the `cn()` utility.
- Ensure accessibility tags (`aria-*`, correct roles, focus styling) are active.

### 3. Preview Contract (`MyNewButton.preview.tsx`)
- Provide a default, visually representative render of the component.
- Keep the preview layout clean and centered, suitable for grid sizing.

### 4. Example Contract (`MyNewButton.example.tsx`)
- Show multiple variants or rich configurations of the component.
- This snippet is displayed on the playground detail view under the "Example Usage" section.

### 5. Index Entry Point (`index.ts`)
- Export both the component and its types:
  ```typescript
  export { MyNewButton } from './MyNewButton';
  export type { MyNewButtonProps } from './MyNewButton.types';
  ```

---

## Steps to Register the Component

To make the component appear in the visual library interface, you must add it to the central registry file:

1. Open `src/data/components-registry.ts`.
2. Add your component to the `COMPONENTS_REGISTRY` array:
   ```typescript
   import { MyNewButton } from '@/components/ui/buttons/my-new-button';
   import { MyNewButtonPreview } from '@/components/ui/buttons/my-new-button/MyNewButton.preview';
   import { MyNewButtonExample } from '@/components/ui/buttons/my-new-button/MyNewButton.example';
   import rawSourceCode from '@/components/ui/buttons/my-new-button/MyNewButton.tsx?raw';
   import rawExampleCode from '@/components/ui/buttons/my-new-button/MyNewButton.example.tsx?raw';

   export const COMPONENTS_REGISTRY = [
     // ... existing components
     {
       id: 'my-new-button',
       name: 'My New Button',
       description: 'Short description of what My New Button does.',
       category: 'Buttons',
       code: rawSourceCode,
       exampleCode: rawExampleCode,
       propsSchema: [
         {
           type: 'select',
           name: 'variant',
           label: 'Variant',
           options: ['default', 'outline'],
           defaultValue: 'default'
         }
       ],
       component: MyNewButton,
       previewComponent: MyNewButtonPreview,
       docs: {
         installation: 'npm install framer-motion lucide-react',
         usage: 'import { MyNewButton } from "@/components/ui/buttons/my-new-button";',
         customization: 'Customize variants using Tailwind utility classes.'
       }
     }
   ];
   ```
