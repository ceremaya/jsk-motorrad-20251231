import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Share2, CheckCircle, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { getProductBySlug, addToCart, getCurrentUser, Product } from '@/lib/supabase';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const { refreshCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    async function loadProduct() {
      if (!slug) return;
      
      try {
        setLoading(true);
        const productData = await getProductBySlug(slug);
        setProduct(productData);
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    
    try {
      setAddingToCart(true);
      const user = await getCurrentUser();
      
      if (!user) {
        // Redirect to login if not authenticated
        window.location.href = '/login';
        return;
      }
      
      await addToCart(user.id, product.id, quantity);
      await refreshCart();
      showToast(`Added ${quantity} ${product.name} to cart`, 'success');
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('Failed to add item to cart', 'error');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Product not found</h1>
          <p className="text-gray-400 mb-6">The product you are looking for does not exist.</p>
          <Link to="/">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Breadcrumb */}
      <section className="bg-gray-950 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/featured" className="text-gray-400 hover:text-orange-500 transition-colors">
              Products
            </Link>
            <span className="text-gray-600">•</span>
            <span className="text-orange-500">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              {/* Main Image */}
              <div className="mb-4">
                <img
                  src={product.images_urls?.[selectedImageIndex] || '/images/placeholder-product.jpg'}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg bg-gray-800"
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder-product.jpg';
                  }}
                />
              </div>
              
              {/* Thumbnail Images */}
              {product.images_urls && product.images_urls.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto">
                  {product.images_urls.map((imageUrl, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index ? 'border-orange-500' : 'border-gray-700'
                      }`}
                    >
                      <img
                        src={imageUrl}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/images/placeholder-product.jpg';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {product.name}
                </h1>
                <p className="text-gray-400 text-lg mb-4">
                  SKU: {product.sku}
                </p>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl font-bold text-orange-500">
                    {formatPrice(product.price)}
                  </div>
                  {product.is_featured && (
                    <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}
                </div>
              </div>

              {/* Short Description */}
              <div className="mb-6">
                <p className="text-gray-300 text-lg leading-relaxed">
                  {product.short_description}
                </p>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {(product.stock_quantity === undefined || product.stock_quantity > 0) ? (
                  <div className="flex items-center text-green-400">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>{product.stock_quantity !== undefined ? `In Stock (${product.stock_quantity} available)` : 'In Stock'}</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-400">
                    <span>Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              {(product.stock_quantity === undefined || product.stock_quantity > 0) && (
                <div className="mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <label className="text-white font-medium">Quantity:</label>
                    <div className="flex items-center border border-gray-700 rounded">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 text-white hover:bg-gray-800 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 text-white bg-gray-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stock_quantity || 99, quantity + 1))}
                        className="px-3 py-2 text-white hover:bg-gray-800 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                    <Button
                      onClick={handleAddToCart}
                      disabled={addingToCart}
                      className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 text-lg"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      {addingToCart ? 'Adding...' : 'Add to Cart'}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-600 text-white hover:bg-gray-800 px-6 py-3"
                    >
                      <Heart className="w-5 h-5 mr-2" />
                      Wishlist
                    </Button>
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center text-gray-300">
                  <Truck className="w-5 h-5 mr-2 text-orange-500" />
                  <span className="text-sm">Free Shipping</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-2 text-orange-500" />
                  <span className="text-sm">Warranty Included</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <RotateCcw className="w-5 h-5 mr-2 text-orange-500" />
                  <span className="text-sm">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Description and Specifications */}
          <div className="mt-16 grid lg:grid-cols-2 gap-12">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Product Description</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>{product.description}</p>
              </div>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Specifications</h2>
              <div className="bg-gray-900 rounded-lg p-6">
                {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-800 last:border-b-0">
                    <span className="text-gray-400 capitalize">
                      {key.replace(/_/g, ' ')}
                    </span>
                    <span className="text-white">
                      {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compatibility Information */}
          {product.compatibility_info && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-white mb-6">Compatibility</h2>
              <div className="bg-gray-900 rounded-lg p-6">
                {product.compatibility_info.compatible_models && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">Compatible Models:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.compatibility_info.compatible_models.map((model, index) => (
                        <span key={index} className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm">
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {product.compatibility_info.years && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Model Years:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.compatibility_info.years.map((year, index) => (
                        <span key={index} className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
                          {year}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}