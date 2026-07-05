import type { RegistryComponent } from '../types/registry';

// Component imports
import { GlassButton } from '../components/ui/buttons/glass-button/GlassButton';
import { GlassButtonPreview } from '../components/ui/buttons/glass-button/GlassButton.preview';
import { GlassButtonExample } from '../components/ui/buttons/glass-button/GlassButton.example';
import GlassButtonCode from '../components/ui/buttons/glass-button/GlassButton.tsx?raw';
import GlassButtonExampleCode from '../components/ui/buttons/glass-button/GlassButton.example.tsx?raw';

import { GradientButton } from '../components/ui/buttons/gradient-button/GradientButton';
import { GradientButtonPreview } from '../components/ui/buttons/gradient-button/GradientButton.preview';
import { GradientButtonExample } from '../components/ui/buttons/gradient-button/GradientButton.example';
import GradientButtonCode from '../components/ui/buttons/gradient-button/GradientButton.tsx?raw';
import GradientButtonExampleCode from '../components/ui/buttons/gradient-button/GradientButton.example.tsx?raw';

import { NeonButton } from '../components/ui/buttons/neon-button/NeonButton';
import { NeonButtonPreview } from '../components/ui/buttons/neon-button/NeonButton.preview';
import { NeonButtonExample } from '../components/ui/buttons/neon-button/NeonButton.example';
import NeonButtonCode from '../components/ui/buttons/neon-button/NeonButton.tsx?raw';
import NeonButtonExampleCode from '../components/ui/buttons/neon-button/NeonButton.example.tsx?raw';

import { GlassCard } from '../components/ui/cards/glass-card/GlassCard';
import { GlassCardPreview } from '../components/ui/cards/glass-card/GlassCard.preview';
import { GlassCardExample } from '../components/ui/cards/glass-card/GlassCard.example';
import GlassCardCode from '../components/ui/cards/glass-card/GlassCard.tsx?raw';
import GlassCardExampleCode from '../components/ui/cards/glass-card/GlassCard.example.tsx?raw';

import { PricingCard } from '../components/ui/cards/pricing-card/PricingCard';
import { PricingCardPreview } from '../components/ui/cards/pricing-card/PricingCard.preview';
import { PricingCardExample } from '../components/ui/cards/pricing-card/PricingCard.example';
import PricingCardCode from '../components/ui/cards/pricing-card/PricingCard.tsx?raw';
import PricingCardExampleCode from '../components/ui/cards/pricing-card/PricingCard.example.tsx?raw';

import { AnimatedNavbar } from '../components/ui/navbars/animated-navbar/AnimatedNavbar';
import { AnimatedNavbarPreview } from '../components/ui/navbars/animated-navbar/AnimatedNavbar.preview';
import { AnimatedNavbarExample } from '../components/ui/navbars/animated-navbar/AnimatedNavbar.example';
import AnimatedNavbarCode from '../components/ui/navbars/animated-navbar/AnimatedNavbar.tsx?raw';
import AnimatedNavbarExampleCode from '../components/ui/navbars/animated-navbar/AnimatedNavbar.example.tsx?raw';

import { LoginForm } from '../components/ui/forms/login-form/LoginForm';
import { LoginFormPreview } from '../components/ui/forms/login-form/LoginForm.preview';
import { LoginFormExample } from '../components/ui/forms/login-form/LoginForm.example';
import LoginFormCode from '../components/ui/forms/login-form/LoginForm.tsx?raw';
import LoginFormExampleCode from '../components/ui/forms/login-form/LoginForm.example.tsx?raw';

import { LoadingSpinner } from '../components/ui/loaders/loading-spinner/LoadingSpinner';
import { LoadingSpinnerPreview } from '../components/ui/loaders/loading-spinner/LoadingSpinner.preview';
import { LoadingSpinnerExample } from '../components/ui/loaders/loading-spinner/LoadingSpinner.example';
import LoadingSpinnerCode from '../components/ui/loaders/loading-spinner/LoadingSpinner.tsx?raw';
import LoadingSpinnerExampleCode from '../components/ui/loaders/loading-spinner/LoadingSpinner.example.tsx?raw';

import { SkeletonLoader } from '../components/ui/loaders/skeleton-loader/SkeletonLoader';
import { SkeletonLoaderPreview } from '../components/ui/loaders/skeleton-loader/SkeletonLoader.preview';
import { SkeletonLoaderExample } from '../components/ui/loaders/skeleton-loader/SkeletonLoader.example';
import SkeletonLoaderCode from '../components/ui/loaders/skeleton-loader/SkeletonLoader.tsx?raw';
import SkeletonLoaderExampleCode from '../components/ui/loaders/skeleton-loader/SkeletonLoader.example.tsx?raw';

import { AnimatedHero } from '../components/ui/hero-sections/animated-hero/AnimatedHero';
import { AnimatedHeroPreview } from '../components/ui/hero-sections/animated-hero/AnimatedHero.preview';
import { AnimatedHeroExample } from '../components/ui/hero-sections/animated-hero/AnimatedHero.example';
import AnimatedHeroCode from '../components/ui/hero-sections/animated-hero/AnimatedHero.tsx?raw';
import AnimatedHeroExampleCode from '../components/ui/hero-sections/animated-hero/AnimatedHero.example.tsx?raw';

export const COMPONENTS_REGISTRY: RegistryComponent[] = [
  {
    id: 'glass-button',
    name: 'Glass Button',
    description: 'A beautiful glassmorphic button with backdrop blur, borders, reflective shine, and tap/hover micro-animations.',
    category: 'Buttons',
    code: GlassButtonCode,
    exampleCode: GlassButtonExampleCode,
    propsSchema: [
      {
        type: 'select',
        name: 'variant',
        label: 'Variant',
        options: ['primary', 'secondary', 'accent', 'danger'],
        defaultValue: 'primary',
      },
      {
        type: 'select',
        name: 'size',
        label: 'Size',
        options: ['sm', 'md', 'lg'],
        defaultValue: 'md',
      },
      {
        type: 'boolean',
        name: 'loading',
        label: 'Loading',
        defaultValue: false,
      },
      {
        type: 'boolean',
        name: 'disabled',
        label: 'Disabled',
        defaultValue: false,
      },
      {
        type: 'text',
        name: 'children',
        label: 'Button Text',
        defaultValue: 'Glass Button',
      },
    ],
    component: GlassButton,
    previewComponent: GlassButtonPreview,
    exampleComponent: GlassButtonExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { GlassButton } from "@/components/ui/buttons/glass-button";',
      customization: 'Customize color highlights by editing the `variants` mapping in `GlassButton.tsx` or styling via custom classes.',
    },
  },
  {
    id: 'gradient-button',
    name: 'Gradient Button',
    description: 'A button with animated shifting gradients, subtle shine overlay on hover, custom shadow glows, and tap scaling.',
    category: 'Buttons',
    code: GradientButtonCode,
    exampleCode: GradientButtonExampleCode,
    propsSchema: [
      {
        type: 'select',
        name: 'variant',
        label: 'Variant',
        options: ['sunset', 'ocean', 'neon', 'cosmic'],
        defaultValue: 'sunset',
      },
      {
        type: 'select',
        name: 'size',
        label: 'Size',
        options: ['sm', 'md', 'lg'],
        defaultValue: 'md',
      },
      {
        type: 'boolean',
        name: 'loading',
        label: 'Loading',
        defaultValue: false,
      },
      {
        type: 'boolean',
        name: 'disabled',
        label: 'Disabled',
        defaultValue: false,
      },
      {
        type: 'text',
        name: 'children',
        label: 'Button Text',
        defaultValue: 'Gradient Button',
      },
    ],
    component: GradientButton,
    previewComponent: GradientButtonPreview,
    exampleComponent: GradientButtonExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { GradientButton } from "@/components/ui/buttons/gradient-button";',
      customization: 'Gradients are constructed using Tailwind CSS color gradients. Add options inside the `gradients` schema object.',
    },
  },
  {
    id: 'neon-button',
    name: 'Neon Button',
    description: 'A dark-mode optimized cyberpunk button with glowing outer borders, neon box shadows, pulsing animations, and tap scaling.',
    category: 'Buttons',
    code: NeonButtonCode,
    exampleCode: NeonButtonExampleCode,
    propsSchema: [
      {
        type: 'select',
        name: 'variant',
        label: 'Variant',
        options: ['purple', 'cyan', 'green', 'rose'],
        defaultValue: 'purple',
      },
      {
        type: 'select',
        name: 'size',
        label: 'Size',
        options: ['sm', 'md', 'lg'],
        defaultValue: 'md',
      },
      {
        type: 'boolean',
        name: 'pulse',
        label: 'Pulse Glow',
        defaultValue: true,
      },
      {
        type: 'boolean',
        name: 'loading',
        label: 'Loading',
        defaultValue: false,
      },
      {
        type: 'boolean',
        name: 'disabled',
        label: 'Disabled',
        defaultValue: false,
      },
      {
        type: 'text',
        name: 'children',
        label: 'Button Text',
        defaultValue: 'Neon Button',
      },
    ],
    component: NeonButton,
    previewComponent: NeonButtonPreview,
    exampleComponent: NeonButtonExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { NeonButton } from "@/components/ui/buttons/neon-button";',
      customization: 'Customize the keyframe animations inside `tailwind.config.js` (`glow-neon` definitions) to tweak pulse frequency or glow range.',
    },
  },
  {
    id: 'glass-card',
    name: 'Glass Card',
    description: 'A translucent container card designed with glassmorphic backdrop filters, border reflections, customizable headings, and hover translation lifts.',
    category: 'Cards',
    code: GlassCardCode,
    exampleCode: GlassCardExampleCode,
    propsSchema: [
      {
        type: 'text',
        name: 'title',
        label: 'Title',
        defaultValue: 'Glass Card Element',
      },
      {
        type: 'text',
        name: 'description',
        label: 'Description',
        defaultValue: 'Custom content displays dynamically inside standard slots.',
      },
      {
        type: 'boolean',
        name: 'hoverLift',
        label: 'Hover Lift',
        defaultValue: true,
      },
    ],
    component: GlassCard,
    previewComponent: GlassCardPreview,
    exampleComponent: GlassCardExample,
    docs: {
      installation: 'npm install framer-motion clsx tailwind-merge',
      usage: 'import { GlassCard } from "@/components/ui/cards/glass-card";',
      customization: 'Ensure the `.glass-morphic` utility is defined inside your core stylesheet. Modify blur intensities using Tailwind classes.',
    },
  },
  {
    id: 'pricing-card',
    name: 'Pricing Card',
    description: 'A structured pricing card component displaying subscription rates, highlight states, floating badges, check list tags, and loading anchors.',
    category: 'Pricing Sections',
    code: PricingCardCode,
    exampleCode: PricingCardExampleCode,
    propsSchema: [
      {
        type: 'text',
        name: 'title',
        label: 'Plan Title',
        defaultValue: 'Creator Tier',
      },
      {
        type: 'text',
        name: 'price',
        label: 'Price Label',
        defaultValue: '$29',
      },
      {
        type: 'text',
        name: 'period',
        label: 'Period Duration',
        defaultValue: '/month',
      },
      {
        type: 'text',
        name: 'description',
        label: 'Description',
        defaultValue: 'Best package for growing teams and startups.',
      },
      {
        type: 'boolean',
        name: 'highlighted',
        label: 'Highlighted Border',
        defaultValue: true,
      },
      {
        type: 'text',
        name: 'badge',
        label: 'Floating Badge',
        defaultValue: 'RECOMMENDED',
      },
      {
        type: 'text',
        name: 'buttonText',
        label: 'CTA Button Label',
        defaultValue: 'Get Started Today',
      },
      {
        type: 'boolean',
        name: 'loading',
        label: 'CTA Loading',
        defaultValue: false,
      },
    ],
    // Custom wrapper to feed dummy pricing features into the interactive viewer
    component: (props: any) => {
      const features = [
        { text: 'All base layouts and themes', included: true },
        { text: 'Unlimited project exports', included: true },
        { text: 'Custom domains configurations', included: true },
        { text: '24/7 technical chat support', included: props.highlighted },
      ];
      return <PricingCard {...props} features={features} />;
    },
    previewComponent: PricingCardPreview,
    exampleComponent: PricingCardExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { PricingCard } from "@/components/ui/cards/pricing-card";',
      customization: 'The card maps features using an array format. Highlight state adds a colored shadow glowing effect to highlight popular options.',
    },
  },
  {
    id: 'animated-navbar',
    name: 'Animated Navbar',
    description: 'A sticky header navigation bar that fades backdrop filters on scroll, slides active nav pills, and supports responsive mobile menus.',
    category: 'Navbars',
    code: AnimatedNavbarCode,
    exampleCode: AnimatedNavbarExampleCode,
    propsSchema: [
      {
        type: 'text',
        name: 'brandName',
        label: 'Brand Title',
        defaultValue: 'UI Lab',
      },
      {
        type: 'text',
        name: 'ctaText',
        label: 'CTA Label',
        defaultValue: 'Launch Console',
      },
    ],
    component: (props: any) => {
      const links = [
        { label: 'Explore', href: '#explore' },
        { label: 'Integrations', href: '#integrations' },
        { label: 'Changelog', href: '#changelog' },
      ];
      return (
        <div className="w-full relative min-h-[60px] flex items-center justify-center p-4 bg-zinc-950/60 border border-white/5 rounded-2xl">
          <AnimatedNavbar {...props} links={links} className="!position-relative !fixed-none !py-0 flex-grow" />
        </div>
      );
    },
    previewComponent: AnimatedNavbarPreview,
    exampleComponent: AnimatedNavbarExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { AnimatedNavbar } from "@/components/ui/navbars/animated-navbar";',
      customization: 'Modify layout spring dynamics in the active-pill Framer motion tag. Mobile menu handles state via internal toggle switches.',
    },
  },
  {
    id: 'login-form',
    name: 'Login Form',
    description: 'A polished authentication layout card presenting email validation warnings, show/hide password buttons, and submit animations.',
    category: 'Forms',
    code: LoginFormCode,
    exampleCode: LoginFormExampleCode,
    propsSchema: [
      {
        type: 'boolean',
        name: 'loading',
        label: 'Simulate Processing',
        defaultValue: false,
      },
    ],
    component: LoginForm,
    previewComponent: LoginFormPreview,
    exampleComponent: LoginFormExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { LoginForm } from "@/components/ui/forms/login-form";',
      customization: 'Customize form submission delays or validations directly. Text input fields display error styles upon receiving errors object tags.',
    },
  },
  {
    id: 'loading-spinner',
    name: 'Loading Spinner',
    description: 'A premium circular progress spinner built with customizable line widths, rotating gradients, status labels, and slow spin details.',
    category: 'Loaders',
    code: LoadingSpinnerCode,
    exampleCode: LoadingSpinnerExampleCode,
    propsSchema: [
      {
        type: 'select',
        name: 'variant',
        label: 'Gradient Theme',
        options: ['primary', 'secondary', 'accent', 'rainbow'],
        defaultValue: 'rainbow',
      },
      {
        type: 'select',
        name: 'size',
        label: 'Dimension Size',
        options: ['sm', 'md', 'lg', 'xl'],
        defaultValue: 'lg',
      },
      {
        type: 'select',
        name: 'thickness',
        label: 'Line Thickness',
        options: ['thin', 'normal', 'thick'],
        defaultValue: 'normal',
      },
      {
        type: 'text',
        name: 'label',
        label: 'Loading Label',
        defaultValue: 'Retrieving Server Core...',
      },
    ],
    component: LoadingSpinner,
    previewComponent: LoadingSpinnerPreview,
    exampleComponent: LoadingSpinnerExample,
    docs: {
      installation: 'npm install framer-motion clsx tailwind-merge',
      usage: 'import { LoadingSpinner } from "@/components/ui/loaders/loading-spinner";',
      customization: 'Gradients are constructed using border configurations. Edit spinner rotation velocities directly inside the transition settings.',
    },
  },
  {
    id: 'skeleton-loader',
    name: 'Skeleton Loader',
    description: 'A structural pulsing/shimmering loading screen placeholder representing avatar circles, text block items, or dashboard grid sections.',
    category: 'Loaders',
    code: SkeletonLoaderCode,
    exampleCode: SkeletonLoaderExampleCode,
    propsSchema: [
      {
        type: 'select',
        name: 'variant',
        label: 'Shape Structure',
        options: ['rectangular', 'avatar', 'text', 'card'],
        defaultValue: 'rectangular',
      },
      {
        type: 'select',
        name: 'animation',
        label: 'Animation Motion',
        options: ['shimmer', 'pulse', 'none'],
        defaultValue: 'shimmer',
      },
      {
        type: 'text',
        name: 'width',
        label: 'Width Overrides',
        defaultValue: '100%',
      },
      {
        type: 'text',
        name: 'height',
        label: 'Height Overrides',
        defaultValue: '80px',
      },
    ],
    component: SkeletonLoader,
    previewComponent: SkeletonLoaderPreview,
    exampleComponent: SkeletonLoaderExample,
    docs: {
      installation: 'npm install clsx tailwind-merge',
      usage: 'import { SkeletonLoader } from "@/components/ui/loaders/skeleton-loader";',
      customization: 'Shimmer animations are executed using custom CSS translation keyframes. Ensure index/global styles support custom translations.',
    },
  },
  {
    id: 'animated-hero',
    name: 'Animated Hero',
    description: 'A hero landing section containing responsive dot overlay grids, ambient pulsing background gradient blobs, and staggered title animation entries.',
    category: 'Hero Sections',
    code: AnimatedHeroCode,
    exampleCode: AnimatedHeroExampleCode,
    propsSchema: [
      {
        type: 'text',
        name: 'title',
        label: 'Headline Title',
        defaultValue: 'Welcome to the Next',
      },
      {
        type: 'text',
        name: 'highlightText',
        label: 'Gradient Highlight',
        defaultValue: 'Design Space',
      },
      {
        type: 'text',
        name: 'description',
        label: 'Description Subhead',
        defaultValue: 'Interact with breathtaking dark themes, custom Framer Motion variants, and clean layout patterns built for real applications.',
      },
      {
        type: 'text',
        name: 'primaryCtaText',
        label: 'Primary CTA Label',
        defaultValue: 'Get Free Access',
      },
      {
        type: 'text',
        name: 'secondaryCtaText',
        label: 'Secondary CTA Label',
        defaultValue: 'Browse Primitives',
      },
    ],
    component: AnimatedHero,
    previewComponent: AnimatedHeroPreview,
    exampleComponent: AnimatedHeroExample,
    docs: {
      installation: 'npm install framer-motion lucide-react clsx tailwind-merge',
      usage: 'import { AnimatedHero } from "@/components/ui/hero-sections/animated-hero";',
      customization: 'Modify radial mask overlays to resize the grid focus fields. Update background gradient opacity settings inside the orb elements.',
    },
  },
];
