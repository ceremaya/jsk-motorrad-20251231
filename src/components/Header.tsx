import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingCart, User, Shield, Lightbulb, Smartphone, Package } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, signOut } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-black text-white border-b border-gray-800">
      {/* Top Bar */}
      <div className="bg-gray-900 text-gray-300 text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>Free shipping on orders over $200</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">Quality guaranteed</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Email: info@jskmotorrad.com</span>
            <span>|</span>
            <span>Phone: +86-400-XXX-XXXX</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="/images/logo.png" 
                alt="JSK MOTORRAD" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 
                className="text-2xl font-bold"
                style={{
                  background: 'linear-gradient(to right, #ff6b00, #ffffff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                JSK MOTORRAD
              </h1>
              <p className="text-xs text-gray-400">Professional Motorcycle Accessories</p>
            </div>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search accessories, parts, or compatible models..."
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <Button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 bg-orange-600 hover:bg-orange-700 rounded-r-lg border-orange-600"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/account" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                  <User className="w-5 h-5" />
                  <span className="text-sm">Account</span>
                </Link>
                <Button
                  variant="ghost"
                  onClick={handleSignOut}
                  className="text-gray-300 hover:text-white"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost" className="text-gray-300 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
            
            <Link to="/cart" className="relative flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
              <span className="text-sm hidden lg:inline">Cart</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center justify-center mt-6 space-x-8">
          <Link
            to="/category/riding-gear"
            className="flex items-center space-x-2 text-gray-300 hover:text-orange-500 transition-colors"
          >
            <Shield className="w-5 h-5" />
            <span className="font-medium">Riding Gear</span>
          </Link>
          <Link
            to="/category/lighting-systems"
            className="flex items-center space-x-2 text-gray-300 hover:text-orange-500 transition-colors"
          >
            <Lightbulb className="w-5 h-5" />
            <span className="font-medium">Lighting Systems</span>
          </Link>
          <Link
            to="/category/smart-devices"
            className="flex items-center space-x-2 text-gray-300 hover:text-orange-500 transition-colors"
          >
            <Smartphone className="w-5 h-5" />
            <span className="font-medium">Smart Devices</span>
          </Link>
          <Link
            to="/category/accessories-protection"
            className="flex items-center space-x-2 text-gray-300 hover:text-orange-500 transition-colors"
          >
            <Package className="w-5 h-5" />
            <span className="font-medium">Accessories & Protection</span>
          </Link>
          <Link
            to="/featured"
            className="text-gray-300 hover:text-orange-500 transition-colors font-medium"
          >
            Featured Products
          </Link>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          {/* Mobile Search */}
          <div className="p-4 border-b border-gray-800">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search accessories..."
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <Button
                type="submit"
                className="px-4 bg-orange-600 hover:bg-orange-700 rounded-r"
              >
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Mobile Navigation */}
          <nav className="p-4 space-y-4">
            <Link
              to="/category/riding-gear"
              className="flex items-center space-x-3 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <Shield className="w-5 h-5" />
              <span>Riding Gear</span>
            </Link>
            <Link
              to="/category/lighting-systems"
              className="flex items-center space-x-3 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <Lightbulb className="w-5 h-5" />
              <span>Lighting Systems</span>
            </Link>
            <Link
              to="/category/smart-devices"
              className="flex items-center space-x-3 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <Smartphone className="w-5 h-5" />
              <span>Smart Devices</span>
            </Link>
            <Link
              to="/category/accessories-protection"
              className="flex items-center space-x-3 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <Package className="w-5 h-5" />
              <span>Accessories & Protection</span>
            </Link>
            <Link
              to="/featured"
              className="block text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Featured Products
            </Link>
          </nav>

          {/* Mobile Actions */}
          <div className="p-4 border-t border-gray-800 space-y-4">
            {user ? (
              <div className="space-y-2">
                <Link
                  to="/account"
                  className="flex items-center space-x-3 text-gray-300 hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-5 h-5" />
                  <span>Account</span>
                </Link>
                <Button
                  variant="ghost"
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start text-gray-300 hover:text-white"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
            
            <Link
              to="/cart"
              className="flex items-center space-x-3 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Cart {getTotalItems() > 0 && `(${getTotalItems()})`}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
