import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Search as SearchIcon } from 'lucide-react';
import { searchProducts, Product } from '@/lib/supabase';
import { ProductGrid } from '@/components/ProductGrid';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function performSearch() {
      if (!query.trim()) {
        setProducts([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        console.log('SearchPage: Starting search:', query);
        const results = await searchProducts(query);
        console.log('SearchPage: Search results:', results.length, ' Products');
        setProducts(results);
      } catch (err: any) {
        console.error('SearchPage: Search failed:', err);
        setError(err.message || 'Search failed, please try again');
      } finally {
        setLoading(false);
      }
    }

    performSearch();
  }, [query]);

  return (
    <div className="min-h-screen bg-black">
      {/* Search Header */}
      <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-6">
            <Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <ArrowRight className="w-4 h-4 text-gray-600" />
            <span className="text-orange-500">Search Results</span>
          </nav>

          <div className="flex items-center space-x-4 mb-4">
            <SearchIcon className="w-8 h-8 text-orange-500" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">
                Search Results
              </h1>
              {query && (
                <p className="text-xl text-gray-300 mt-2">
                  Search: <span className="text-orange-500 font-medium">"{query}"</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-6 text-sm">
            <div className="text-gray-400">
              <span className="text-white font-semibold">{products.length}</span>  Products
            </div>
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {error ? (
            <div className="bg-red-900/20 border border-red-600/50 rounded-lg p-8 text-center max-w-2xl mx-auto">
              <div className="text-red-400 mb-4">
                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Search Error</h3>
              <p className="text-red-400 mb-6">{error}</p>
              <Link to="/" className="text-orange-500 hover:text-orange-400">
                Return to Home
              </Link>
            </div>
          ) : !query.trim() ? (
            <div className="text-center py-16">
              <SearchIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-white mb-2">Please enter search keywords</h2>
              <p className="text-gray-400">Use the search bar above to find products.</p>
            </div>
          ) : (
            <ProductGrid
              products={products}
              loading={loading}
              emptyMessage={`No products found for "${query}". Please try other keywords.`}
            />
          )}

          {!loading && products.length === 0 && query.trim() && (
            <div className="text-center mt-8">
              <h3 className="text-lg font-medium text-white mb-4">Search suggestions:</h3>
              <ul className="text-gray-400 space-y-2">
                <li>Try different keywords</li>
                <li>Check spelling of search terms</li>
                <li>Try searching by product category or type</li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/"
                  className="inline-flex items-center text-orange-500 hover:text-orange-400"
                >
                  <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                  Browse All Products
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
