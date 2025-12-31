import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ToastProvider } from './components/ui/toast';
import { CheckoutPage } from './pages/CheckoutPage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CartPage } from './pages/CartPage';
import { AccountPage } from './pages/AccountPage';
import { SearchPage } from './pages/SearchPage';
import { FeaturedPage } from './pages/FeaturedPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ToastProvider>
          <div className="min-h-screen bg-black text-white flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/featured" element={<FeaturedPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                {/* Placeholder routes for other pages */}
                <Route path="/contact" element={<PlaceholderPage title="Contact Us" />} />
                <Route path="/shipping" element={<PlaceholderPage title="Shipping Information" />} />
                <Route path="/returns" element={<PlaceholderPage title="Returns & Exchanges" />} />
                <Route path="/warranty" element={<PlaceholderPage title="Warranty Information" />} />
                <Route path="/faq" element={<PlaceholderPage title="Frequently Asked Questions" />} />
                <Route path="/compatibility" element={<PlaceholderPage title="Compatibility Guide" />} />
                <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
                <Route path="/terms" element={<PlaceholderPage title="Terms of Service" />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

// Placeholder component for unimplemented pages
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">{title}</h1>
        <p className="text-gray-400 mb-6">This page is under construction.</p>
        <a href="/" className="text-orange-500 hover:text-orange-400 transition-colors">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}

// 404 page
function NotFoundPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-6">Page not found</p>
        <a href="/" className="text-orange-500 hover:text-orange-400 transition-colors text-lg">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}

export default App