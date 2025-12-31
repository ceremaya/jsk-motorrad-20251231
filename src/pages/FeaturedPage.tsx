import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Filter, SortDesc } from 'lucide-react';
import { getFeaturedProducts, Product } from '@/lib/supabase';
import { ProductGrid } from '@/components/ProductGrid';

export function FeaturedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    async function loadFeaturedProducts() {
      try {
        setLoading(true);
        const productsData = await getFeaturedProducts();
        setProducts(productsData);
      } catch (error) {
        console.error('Error loading featured products:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFeaturedProducts();
  }, []);

  const sortedProducts = React.useMemo(() => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  }, [products, sortBy]);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <ArrowRight className="w-4 h-4 text-gray-600" />
            <span className="text-orange-500">Featured Products</span>
          </nav>
          
          <div className="flex items-center space-x-4 mb-8">
            <Star className="w-10 h-10 text-orange-500" />
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Featured Products
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl">
                Discover our handpicked selection of premium motorcycle accessories
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <div className="text-gray-400">
              <span className="text-white font-semibold">{products.length}</span> Products Available
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <span>Free shipping on orders over $200</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 sticky top-4">
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Sort Options
                </h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A-Z</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="lg:w-3/4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">
                  Showing {sortedProducts.length} Products
                </h2>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <SortDesc className="w-4 h-4" />
                  <span>Sort: {sortBy === 'featured' ? 'Featured' : sortBy === 'price-low' ? 'Price (Low)' : sortBy === 'price-high' ? 'Price (High)' : 'Name'}</span>
                </div>
              </div>
              
              <ProductGrid 
                products={sortedProducts} 
                loading={loading}
                emptyMessage="No featured products available at the moment"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
