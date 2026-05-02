'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Our Story', href: '/about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Book', href: '/booking' },
  { label: 'Cart', href: '/cart' },
];

interface HeaderProps {
  variant?: 'transparent' | 'solid';
}

export default function Header({ variant = 'transparent' }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const isSolid = variant === 'solid' || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-[#1A0A0C]/95 backdrop-blur-md border-b border-white/10 py-4'
            : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo
              size={36}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className="font-display text-xl font-black tracking-tighter text-white uppercase"
            >
              FLAIR
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center pill-nav gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/cart"
              aria-label="View cart"
              className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
            >
              <Icon name="ShoppingBagIcon" size={18} variant="outline" className="text-white" />
            </Link>
            <Link
              href="/booking"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-colors duration-300"
            >
              Book Consult
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 -mr-2"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon
              name={isMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
              variant="outline"
              className="text-white"
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1A0A0C]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-10"
          onClick={() => setIsMenuOpen(false)}
        >
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/booking"
            onClick={() => setIsMenuOpen(false)}
            className="bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest hover:bg-accent transition-colors"
          >
            Book Consult
          </Link>
        </div>
      )}
    </>
  );
}