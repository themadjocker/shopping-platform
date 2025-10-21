"use client"; // This component uses state, so it must be a client component

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Search, Heart, ShoppingCart, Menu, X } from 'lucide-react';
// FIX: Using relative paths to ensure modules are found correctly.
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/shop', label: 'SHOP' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

    const NavLink = ({ href, label, isMobile = false }: { href: string; label: string; isMobile?: boolean }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium hover:text-red-600 transition-colors",
        isMobile ? "py-2 block" : `pb-1 ${pathname === href ? 'border-b-2 border-black' : 'border-b-2 border-transparent'}`,
      )}
      onClick={() => isMobile && setIsMobileMenuOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
             <Image src="/img/logo.png" alt="Ashion Logo" width={119} height={30} priority />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hover:text-red-600">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:text-red-600">
              <Heart className="w-5 h-5" />
            </Button>
            <Link href="/cart" className="hover:text-red-600 transition-colors flex items-center">
              <ShoppingCart className="w-5 h-5" />
              <span className="ml-2 text-sm hidden sm:inline">$0.00</span>
            </Link>
            <Link href="/login" className="text-sm hover:text-red-600 transition-colors hidden sm:inline">
              Login / Register
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* FEATURE: Animated Mobile Navigation */}
        <div className={cn(
          "md:hidden transition-all duration-300 ease-in-out overflow-hidden",
          isMobileMenuOpen ? "max-h-96 opacity-100 pt-4 pb-2" : "max-h-0 opacity-0"
        )}>
          <nav>
            <div className="flex flex-col space-y-3">
               {navLinks.map((link) => (
                <NavLink key={link.href} {...link} isMobile />
              ))}
              <Link
                href="/login"
                className="text-sm font-medium hover:text-red-600 transition-colors py-2 sm:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login / Register
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

