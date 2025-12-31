import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Lightbulb, Smartphone, Package, Star, ChevronRight, Truck, Award, Clock } from 'lucide-react';
import { getFeaturedProducts, getCategories, Product, Category } from '@/lib/supabase';
import { ProductGrid } from '@/components/ProductGrid';
import { Button } from '@/components/ui/button';

export function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (loading) {
        setError('Data loading timeout. Please check your connection or refresh the page.');
        setLoading(false);
      }
    }, 15000); // 15秒超时

    async function loadData() {
      try {
        console.log('Loading homepage data...');
        console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
        console.log('Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_ANON_KEY);
        
        const [productsData, categoriesData] = await Promise.all([
          getFeaturedProducts(),
          getCategories()
        ]);
        
        console.log('Products loaded:', productsData);
        console.log('Categories loaded:', categoriesData);
        
        setFeaturedProducts(productsData);
        setCategories(categoriesData);
        setError(null);
      } catch (error: any) {
        console.error('Failed to load homepage data:', error);
        console.error('Error details:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint
        });
        
        let errorMessage = 'Failed to load data';
        if (error.message) {
          errorMessage += ': ' + error.message;
        }
        if (error.hint) {
          errorMessage += ' (' + error.hint + ')';
        }
        setError(errorMessage);
      } finally {
        clearTimeout(timeoutId);
        setLoading(false);
      }
    }

    loadData();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'riding-gear':
        return Shield;
      case 'lighting-systems':
        return Lightbulb;
      case 'smart-devices':
        return Smartphone;
      case 'accessories-protection':
        return Package;
      default:
        return Package;
    }
  };

  const getCategoryGradient = (index: number) => {
    const gradients = [
      'from-blue-500 to-blue-600',
      'from-yellow-500 to-orange-600',
      'from-purple-500 to-purple-600',
      'from-green-500 to-green-600'
    ];
    return gradients[index] || gradients[0];
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 via-black to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-orange-600/10 border border-orange-600/20 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-orange-500 mr-2" />
                <span className="text-orange-400 text-sm font-medium">Premium Motorcycle Accessories & Gear</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Enhance Your Ride
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                  with Premium
                </span>
                Accessories
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 max-w-lg">
                Professional motorcycle accessories and gear designed for performance, safety, and style.
                Quality engineered solutions for every riding adventure.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/featured">
                  <Button className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg">
                    Shop Featured Products
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/category/riding-gear">
                  <Button variant="outline" className="w-full sm:w-auto border-gray-600 text-white hover:bg-gray-800 px-8 py-3 text-lg">
                    Explore Categories
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center space-x-6 mt-8 pt-8 border-t border-gray-800">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">15,000+</div>
                  <div className="text-sm text-gray-400">Happy Riders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">1,000+</div>
                  <div className="text-sm text-gray-400">Quality Products</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-2xl font-bold text-white ml-1">4.9</span>
                  </div>
                  <div className="text-sm text-gray-400">Customer Rating</div>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-2xl p-8">
                <img
                  src="/images/hero-motorcycle.jpg"
                  alt="Premium motorcycle accessories and gear"
                  className="w-full h-auto rounded-xl shadow-2xl"
                  onError={(e) => {
                    // Fallback to a placeholder or gradient background
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `
                      <div class="w-full h-96 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                        <div class="text-center text-white">
                          <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                            </svg>
                          </div>
                          <h3 class="text-xl font-bold mb-2">Premium Accessories</h3>
                          <p class="text-white/80">Quality & Performance</p>
                        </div>
                      </div>
                    `;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Explore Our Product Categories
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Professional accessories and gear designed to enhance your motorcycle experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => {
              const IconComponent = getCategoryIcon(category.slug);
              const gradient = getCategoryGradient(index);
              
              return (
                <Link
                  key={category.id}
                  to={`/category/${category.slug}`}
                  className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-orange-500 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="p-6">
                    <div className={`w-12 h-12 bg-gradient-to-r ${gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                      {category.name}
                    </h3>
                    
                    <p className="text-gray-400 text-sm mb-4">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center text-orange-500 font-medium group-hover:text-orange-400 transition-colors">
                      <span className="text-sm">Explore Products</span>
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Hand-picked premium accessories for ultimate performance and reliability
            </p>
          </div>
          
          {error ? (
            <div className="bg-red-900/20 border border-red-600/50 rounded-lg p-8 text-center max-w-2xl mx-auto">
              <div className="text-red-400 mb-4">
                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Loading Failed</h3>
              <p className="text-red-400 mb-6">{error}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => window.location.reload()} 
                  className="bg-orange-600 hover:bg-orange-700 text-white"
                >
                  Refresh Page
                </Button>
                <Button 
                  variant="outline" 
                  className="border-gray-600 text-white hover:bg-gray-800"
                  onClick={() => {
                    setError(null);
                    setLoading(true);
                    window.location.reload();
                  }}
                >
                  Retry
                </Button>
              </div>
              <div className="mt-6 text-sm text-gray-400">
                <p>If the problem persists, please check:</p>
                <ul className="mt-2 space-y-1">
                  <li>1. Your network connection</li>
                  <li>2. Browser console for errors</li>
                  <li>3. Try clearing browser cache</li>
                </ul>
              </div>
            </div>
          ) : (
            <>
              <ProductGrid 
                products={featuredProducts} 
                loading={loading}
                emptyMessage="No featured products available"
              />
              
              {!loading && featuredProducts.length > 0 && (
                <div className="text-center mt-12">
                  <Link to="/featured">
                    <Button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg">
                      View All Featured Products
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Why Choose JSK MOTORRAD?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Quality, Performance, Style - Perfectly Combined
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-900 border border-gray-800 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Premium Quality</h3>
              <p className="text-gray-400 text-sm">Professional-grade accessories built to last</p>
            </div>
            
            <div className="text-center p-6 bg-gray-900 border border-gray-800 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Fast Shipping</h3>
              <p className="text-gray-400 text-sm">Free shipping on orders over $200</p>
            </div>
            
            <div className="text-center p-6 bg-gray-900 border border-gray-800 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Expert Support</h3>
              <p className="text-gray-400 text-sm">Professional guidance and customer service</p>
            </div>
            
            <div className="text-center p-6 bg-gray-900 border border-gray-800 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Trusted Brand</h3>
              <p className="text-gray-400 text-sm">Years of experience in motorcycle accessories</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Enhance Your Ride?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover our complete range of premium motorcycle accessories and gear
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/featured">
              <Button className="w-full sm:w-auto bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                Shop Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}