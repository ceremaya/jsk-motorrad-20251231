import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Filter, SortDesc } from 'lucide-react';
import { getProducts, getCategories, Product, Category } from '@/lib/supabase';
import { ProductGrid } from '@/components/ProductGrid';
import { Button } from '@/components/ui/button';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);

  useEffect(() => {
    async function loadCategoryData() {
      if (!slug) return;
      
      try {
        setLoading(true);
        const categories = await getCategories();
        const currentCategory = categories.find(cat => cat.slug === slug);
        
        if (currentCategory) {
          setCategory(currentCategory);
          const productsData = await getProducts(currentCategory.id);
          setProducts(productsData);
        }
      } catch (error) {
        console.error('Error loading category:', error);
      } finally {
        setLoading(false);
      }
    }

    loadCategoryData();
  }, [slug]);

  const sortedAndFilteredProducts = React.useMemo(() => {
    let filtered = products.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'name':
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      case 'featured':
      default:
        return filtered.sort((a, b) => {
          if (a.is_featured && !b.is_featured) return -1;
          if (!a.is_featured && b.is_featured) return 1;
          return 0;
        });
    }
  }, [products, sortBy, priceRange]);

  if (!category && !loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Category Not Found</h1>
          <p className="text-gray-400 mb-6">The category you are looking for does not exist.</p>
          <Link to="/">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (categorySlug: string) => {
    switch (categorySlug) {
      case 'riding-gear':
        return '🛡️';
      case 'lighting-systems':
        return '💡';
      case 'smart-devices':
        return '📱';
      case 'accessories-protection':
        return '🛡️';
      default:
        return '📦';
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Category Header */}
      <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <ArrowRight className="w-4 h-4 text-gray-600" />
            <span className="text-orange-500">{category?.name || 'Loading...'}</span>
          </nav>
          
          {category && (
            <div className="flex items-center space-x-4 mb-8">
              <div className="text-4xl">{getCategoryIcon(category.slug)}</div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                  {category.name}
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl">
                  {category.description}
                </p>
              </div>
            </div>
          )}
          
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

      {/* Filters and Products */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="lg:w-1/4">
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 sticky top-4">
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter
                </h3>
                
                {/* Sort Options */}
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
                
                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="50"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="50"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
                
                {/* Quick Filters */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Quick Filter
                  </label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSortBy('featured')}
                      className="w-full text-left px-3 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded text-gray-300 hover:text-white transition-colors"
                    >
                      Featured Products
                    </button>
                    <button
                      onClick={() => setPriceRange([0, 100])}
                      className="w-full text-left px-3 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded text-gray-300 hover:text-white transition-colors"
                    >
                      Under $100
                    </button>
                    <button
                      onClick={() => setPriceRange([0, 2000])}
                      className="w-full text-left px-3 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded text-gray-300 hover:text-white transition-colors"
                    >
                      Show All
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="lg:w-3/4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">
                  Showing {sortedAndFilteredProducts.length} / {products.length} Products
                </h2>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <SortDesc className="w-4 h-4" />
                  <span>Sort: {sortBy === 'featured' ? 'Featured' : sortBy === 'price-low' ? 'Price (Low)' : sortBy === 'price-high' ? 'Price (High)' : 'Name'}</span>
                </div>
              </div>
              
              <ProductGrid 
                products={sortedAndFilteredProducts} 
                loading={loading}
                emptyMessage={`No products in ${category?.name || 'this category'}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}