import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const footerLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Our Story', href: '/about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Book', href: '/booking' },
  { label: 'Contact', href: '#contact' },
];

const legalLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <AppLogo size={32} />
            <span className="font-display text-lg font-black tracking-tighter text-foreground uppercase">
              HairBrand
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {footerLinks?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {[
              { icon: 'instagram', label: 'Instagram' },
              { icon: 'tiktok', label: 'TikTok' },
              { icon: 'twitter', label: 'Twitter' },
            ]?.map(({ icon, label }) => (
              <a
                key={icon}
                href="#"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200"
              >
                <Icon name="HeartIcon" size={16} variant="outline" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-medium">
            © 2026 HairBrand. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}