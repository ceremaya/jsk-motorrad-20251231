import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/toast';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const { addItem } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();
    
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login?redirect=' + encodeURIComponent(window.location.pathname);
      return;
    }

    try {
      await addItem(product.id, 1);
      showToast(`${product.name} added to cart`, 'success');
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('Failed to add item to cart', 'error');
    }
  };

  // Default placeholder as inline SVG data URI
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Crect fill="%231f2937" width="400" height="400"/%3E%3Crect fill="%23374151" x="100" y="100" width="200" height="200" rx="10"/%3E%3Cg fill="%236b7280" transform="translate(150, 150)"%3E%3Crect x="10" y="0" width="80" height="60" rx="4"/%3E%3Ccircle cx="30" cy="70" r="12"/%3E%3Ccircle cx="70" cy="70" r="12"/%3E%3C/g%3E%3Ctext x="200" y="280" text-anchor="middle" fill="%239ca3af" font-family="sans-serif" font-size="14"%3EProduct Image%3C/text%3E%3C/svg%3E';
  const mainImage = product.images_urls?.[0] || placeholderImage;
  const compatibilityText = product.compatibility_info?.compatible_models?.join(', ') || 'Universal';

  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-orange-500 transition-all duration-300 group ${className}`}>
      <Link to={`/product/${product.slug}`} className="block">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-800">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = placeholderImage;
            }}
          />
          {product.is_featured && (
            <div className="absolute top-2 left-2 bg-orange-600 text-white text-xs px-2 py-1 rounded">
              Featured
            </div>
          )}
          {product.stock_quantity !== undefined && product.stock_quantity <= 5 && product.stock_quantity > 0 && (
            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
              Low Stock
            </div>
          )}
          {product.stock_quantity !== undefined && product.stock_quantity === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
          
          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Button size="sm" variant="secondary" className="bg-white text-black hover:bg-gray-200">
                <Eye className="w-4 h-4 mr-1" />
                View
              </Button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="mb-2">
            <h3 className="text-white font-semibold text-lg group-hover:text-orange-500 transition-colors line-clamp-2">
              {product.name}
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              SKU: {product.sku}
            </p>
          </div>

          <p className="text-gray-300 text-sm mb-3 line-clamp-2">
            {product.short_description}
          </p>

          {/* Compatibility */}
          <div className="mb-3">
            <p className="text-xs text-orange-400 font-medium">Compatible with:</p>
            <p className="text-xs text-gray-400 truncate">{compatibilityText}</p>
          </div>

          {/* Rating (placeholder) */}
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-gray-400 text-xs ml-2">(24 reviews)</span>
          </div>

          {/* Price and Actions */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-orange-500 font-bold text-xl">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </Link>
      
      {/* Add to Cart Button */}
      <div className="px-4 pb-4">
        <Button
          onClick={handleAddToCart}
          disabled={product.stock_quantity !== undefined && product.stock_quantity === 0}
          className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.stock_quantity !== undefined && product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}