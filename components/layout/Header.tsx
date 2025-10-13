"use client"; // This component uses state, so it must be a client component

import { useState } from 'react';
import { Search, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="text-2xl font-serif italic font-bold">
            Ashion
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-sm font-medium hover:text-red-600 transition-colors border-b-2 border-black pb-1">
              HOME
            </a>
            <a href="/shop" className="text-sm font-medium hover:text-red-600 transition-colors">
              SHOP
            </a>
            <a href="/blog" className="text-sm font-medium hover:text-red-600 transition-colors">
              BLOG
            </a>
            <a href="/contact" className="text-sm font-medium hover:text-red-600 transition-colors">
              CONTACT
            </a>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <button className="hover:text-red-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-red-600 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <a href="/cart" className="hover:text-red-600 transition-colors flex items-center">
              <ShoppingCart className="w-5 h-5" />
              <span className="ml-2 text-sm hidden sm:inline">$0.00</span>
            </a>
            <a href="/login" className="text-sm hover:text-red-600 transition-colors hidden sm:inline">
              Login / Register
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2">
            <div className="flex flex-col space-y-3">
              <a 
                href="/" 
                className="text-sm font-medium hover:text-red-600 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                HOME
              </a>
              <a 
                href="/shop" 
                className="text-sm font-medium hover:text-red-600 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                SHOP
              </a>
              <a 
                href="/blog" 
                className="text-sm font-medium hover:text-red-600 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                BLOG
              </a>
              <a 
                href="/contact" 
                className="text-sm font-medium hover:text-red-600 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACT
              </a>
              <a 
                href="/login" 
                className="text-sm font-medium hover:text-red-600 transition-colors py-2 sm:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login / Register
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

