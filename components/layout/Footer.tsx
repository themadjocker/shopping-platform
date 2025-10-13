import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-gray-50 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-lg font-bold mb-4">Ashion</h3>
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/about" className="hover:text-red-600 transition-colors">About</a></li>
              <li><a href="/blog" className="hover:text-red-600 transition-colors">Blogs</a></li>
              <li><a href="/contact" className="hover:text-red-600 transition-colors">Contact</a></li>
              <li><a href="/faq" className="hover:text-red-600 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-lg font-bold mb-4">ACCOUNT</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/account" className="hover:text-red-600 transition-colors">My Account</a></li>
              <li><a href="/orders" className="hover:text-red-600 transition-colors">Orders Tracking</a></li>
              <li><a href="/checkout" className="hover:text-red-600 transition-colors">Checkout</a></li>
              <li><a href="/wishlist" className="hover:text-red-600 transition-colors">Wishlist</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">NEWSLETTER</h3>
            <p className="text-sm text-gray-600 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col space-y-2">
              <input type="email" placeholder="Email" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-600 text-sm" />
              <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white w-full">
                SUBSCRIBE
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>Copyright © {new Date().getFullYear()} All rights reserved | This template is made with ❤️ by Colorlib</p>
        </div>
      </div>
    </footer>
  )
}

