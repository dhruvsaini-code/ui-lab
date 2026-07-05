import React from 'react';

export interface NavbarLink {
  label: string;
  href: string;
}

export interface AnimatedNavbarProps extends React.HTMLAttributes<HTMLElement> {
  brandName?: string;
  links: NavbarLink[];
  activeLink?: string;
  onLinkClick?: (href: string) => void;
  ctaText?: string;
  onCtaClick?: () => void;
}
