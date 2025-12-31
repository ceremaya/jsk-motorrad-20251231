import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center">
                <img 
                  src="/images/logo.png" 
                  alt="JSK MOTORRAD" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold">JSK MOTORRAD</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Premium motorcycle accessories and gear for riders who demand quality, performance, and style. Professional solutions designed to enhance your motorcycle experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/wearable-gear" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Riding Gear
                </Link>
              </li>
              <li>
                <Link to="/category/lighting-systems" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Lighting Systems
                </Link>
              </li>
              <li>
                <Link to="/category/smart-devices" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Smart Devices
                </Link>
              </li>
              <li>
                <Link to="/category/decorative-protective" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Accessories & Protection
                </Link>
              </li>
              <li>
                <Link to="/featured" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Featured Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/warranty" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Warranty Information
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-orange-500 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/compatibility" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Compatibility Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+1-555-PARTS (72787)</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>info@jskmotorrad.com</span>
              </div>
              <div className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5" />
                <div>
                  <p>1234 Motorcycle Drive</p>
                  <p>Performance City, PC 12345</p>
                  <p>United States</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-900 rounded-lg border border-gray-800">
              <p className="text-xs text-gray-400 mb-2">Business Hours:</p>
              <p className="text-xs text-white">Mon-Fri: 8:00 AM - 6:00 PM</p>
              <p className="text-xs text-white">Saturday: 9:00 AM - 4:00 PM</p>
              <p className="text-xs text-white">Sunday: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2025 JSK MOTORRAD. All rights reserved. | 
              <Link to="/privacy" className="hover:text-orange-500 transition-colors ml-2">
                Privacy Policy
              </Link>
              {' | '}
              <Link to="/terms" className="hover:text-orange-500 transition-colors">
                Terms of Service
              </Link>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Secure Payments</span>
              <div className="flex space-x-2">
                <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-white">VISA</div>
                <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-white">MC</div>
                <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-white">AMEX</div>
                <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-white">PP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}