import type React from 'react';

export type PropControl =
  | {
      type: 'select';
      name: string;
      label: string;
      options: string[];
      defaultValue: string;
    }
  | {
      type: 'boolean';
      name: string;
      label: string;
      defaultValue: boolean;
    }
  | {
      type: 'text';
      name: string;
      label: string;
      defaultValue: string;
    };

export interface RegistryComponent {
  id: string;
  name: string;
  description: string;
  category: 'Buttons' | 'Cards' | 'Forms' | 'Navbars' | 'Hero Sections' | 'Loaders' | 'Modals' | 'Backgrounds' | 'Animations' | 'Dashboards' | 'Inputs' | 'Pricing Sections' | 'Testimonials' | 'Toggles' | 'Progress Indicators';
  code: string;
  exampleCode: string;
  propsSchema: PropControl[];
  // Dynamic component that takes props
  component: React.ComponentType<any>;
  // Static wrapper/demonstration for grid preview
  previewComponent: React.ComponentType<any>;
  // Example usage visualization
  exampleComponent: React.ComponentType<any>;
  // Additional documentation
  docs: {
    installation?: string;
    usage?: string;
    customization?: string;
  };
}
