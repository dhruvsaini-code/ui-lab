# UI Lab 🧪

UI Lab is an open-source-style component showcase and registry built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. It serves as a beautiful collection of production-ready UI components and animations inspired by premium Apple aesthetics.

---

## 🚀 Getting Started

Follow these steps to run the UI Lab project locally.

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **pnpm** or **yarn**

### Installation

Clone the repository and install the dependencies:

```bash
# Install dependencies
npm install
```

### Running Locally

To launch the local development server:

```bash
# Run local dev server
npm run dev
```

The site will be available at `http://localhost:5173`.

---

## 🛠 Tech Stack

- **Framework**: React 19 (TypeScript)
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Router**: React Router DOM (v6)

---

## 📂 Project Structure

The project has been organized to support rapid scaling and clean code structures:

```
ui-lab/
├── DESIGN_SYSTEM.md        # Color, typography, and spacing tokens
├── CONTRIBUTING.md         # Component Folder Contract & registration guide
├── src/
│   ├── app/                # Global Layouts, Routes, and Context Providers
│   ├── components/
│   │   ├── ui/             # Reusable UI component folders (organized by category)
│   │   ├── site/           # Showcase/Landing page elements (Navbar, Footer, Cards)
│   │   └── shared/         # Common primitive wrappers
│   ├── data/
│   │   └── components-registry.ts # Unified registration metadata
│   ├── lib/
│   │   ├── motion.ts       # Shared Framer Motion variant configuration
│   │   └── utils.ts        # Helper functions (cn helper, etc.)
│   ├── pages/
│   │   ├── HomePage.tsx    # Showcase gallery
│   │   └── ComponentDetailPage.tsx # Interactive playground and docs page
│   ├── styles/
│   │   └── globals.css     # Global styles and CSS variables
│   ├── App.tsx             # Routing configuration
│   └── main.tsx            # React DOM mounting
```

---

## 🤝 Component Folder Contract

Every component in the library satisfies a strict contract for modularity and isolation:
1. `ComponentName.types.ts`: Strictly typed prop interfaces.
2. `ComponentName.tsx`: Implementation logic.
3. `ComponentName.preview.tsx`: Lightweight layout used for grid cards.
4. `ComponentName.example.tsx`: Realistic multi-variant usage configurations.
5. `README.md`: Explaining usage and accessibility notes.
6. `index.ts`: Clear export statements.

For instructions on adding new components, check [CONTRIBUTING.md](file:///Users/dhruvsaini/Desktop/all%20files/ui-lab/CONTRIBUTING.md).
