import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductImageCarousel from '../components/ProductImageCarousel'
import RelatedProductsCarousel from '../components/RelatedProductsCarousel'

function ProductDetail() {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)

  // Mock product data - in a real app, this would come from an API
  const mockProducts = {
    1: {
      id: 1,
      name: "Wireless Bluetooth Headphones - Noise Cancelling",
      price: "$79.99",
      originalPrice: "$129.99",
      discount: "Save 38%",
      rating: 4.5,
      reviews: 3241,
      images: ["🎧", "🎵", "📱", "🔊"],
      prime: true,
      inStock: true,
      category: "Electronics"
    },
    2: {
      id: 2,
      name: "Smart Watch Fitness Tracker with Heart Rate Monitor",
      price: "$149.99",
      originalPrice: "$199.99",
      discount: "Save 25%",
      rating: 4.3,
      reviews: 2156,
      images: ["⌚", "📊", "💪", "❤️"],
      prime: true,
      inStock: true,
      category: "Electronics"
    },
    3: {
      id: 3,
      name: "4K Ultra HD Smart TV 55 Inch",
      price: "$449.99",
      originalPrice: "$599.99",
      discount: "Save 25%",
      rating: 4.7,
      reviews: 892,
      images: ["📺", "🎬", "🎮", "📡"],
      prime: true,
      inStock: true,
      category: "Electronics"
    }
  }

  const product = mockProducts[id] || mockProducts[1]

  const handleAddToCart = (product) => {
    console.log(`Added ${quantity} x ${product.name} to cart`)
    // In a real app, this would update the cart state
  }

  const handleBuyNow = () => {
    console.log(`Buy now: ${quantity} x ${product.name}`)
    // In a real app, this would navigate to checkout
  }

  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  const decrementQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1
    setQuantity(Math.max(1, value))
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg
            key={`full-${i}`}
            className="w-5 h-5 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`half-detail-${product.id}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#half-detail-${product.id})`}
              d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"
            />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg
            key={`empty-${i}`}
            className="w-5 h-5 text-gray-300 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
        <Link
          to="#reviews"
          className="ml-3 text-blue-600 hover:text-blue-800 hover:underline text-sm"
        >
          {product.rating.toFixed(1)} ({product.reviews.toLocaleString()} reviews)
        </Link>
      </div>
    )
  }

  // Mock related products
  const relatedProducts = [
    {
      id: 4,
      name: "Gaming Laptop - RTX 4060, 16GB RAM",
      price: "$1,299.99",
      originalPrice: "$1,599.99",
      discount: "Save 19%",
      rating: 4.6,
      reviews: 456,
      image: "💻",
      prime: true
    },
    {
      id: 5,
      name: "Wireless Earbuds with Charging Case",
      price: "$49.99",
      originalPrice: "$79.99",
      discount: "Save 38%",
      rating: 4.4,
      reviews: 5678,
      image: "🎵",
      prime: true
    },
    {
      id: 6,
      name: "Portable Bluetooth Speaker Waterproof",
      price: "$39.99",
      originalPrice: "$59.99",
      discount: "Save 33%",
      rating: 4.2,
      reviews: 3421,
      image: "🔊",
      prime: true
    },
    {
      id: 7,
      name: "USB-C Cable - Fast Charging 6ft",
      price: "$9.99",
      originalPrice: "$19.99",
      discount: "Save 50%",
      rating: 4.3,
      reviews: 7890,
      image: "🔌",
      prime: true
    },
    {
      id: 8,
      name: "Wireless Mouse - Ergonomic Design",
      price: "$19.99",
      originalPrice: "$39.99",
      discount: "Save 50%",
      rating: 4.4,
      reviews: 5432,
      image: "🖱️",
      prime: true
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li><Link to="/" className="hover:text-indigo-600">Home</Link></li>
            <li>/</li>
            <li><Link to="/products" className="hover:text-indigo-600">Products</Link></li>
            <li>/</li>
            <li><Link to={`/products?category=${product.category}`} className="hover:text-indigo-600">{product.category}</Link></li>
            <li>/</li>
            <li className="text-gray-900">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left Column - Product Images */}
          <div>
            <ProductImageCarousel images={product.images} productName={product.name} />
          </div>

          {/* Right Column - Product Info */}
          <div>
            {/* Product Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mb-4">
              {renderStars(product.rating)}
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">{product.originalPrice}</span>
                    <span className="text-lg font-semibold text-green-600">{product.discount}</span>
                  </>
                )}
              </div>
              {product.prime && (
                <div className="flex items-center mt-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded font-medium">
                    Prime Eligible
                  </span>
                  <span className="ml-2 text-sm text-gray-600">Free delivery on eligible orders</span>
                </div>
              )}
            </div>

            {/* Product Description */}
            <div className="mb-6 border-t border-b border-gray-200 py-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">About this item</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>High-quality materials for long-lasting durability</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Advanced features for enhanced user experience</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Compatible with all major devices and platforms</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>1-year manufacturer warranty included</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Eco-friendly packaging and sustainable manufacturing process</span>
                </li>
              </ul>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.inStock ? (
                <p className="text-green-600 font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  In Stock
                </p>
              ) : (
                <p className="text-red-600 font-medium">Out of Stock</p>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity:
              </label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={decrementQuantity}
                  className="w-10 h-10 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Decrease quantity"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-20 h-10 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={incrementQuantity}
                  className="w-10 h-10 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Increase quantity"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mb-8">
              <button
                onClick={() => handleAddToCart(product)}
                disabled={!product.inStock}
                className={`w-full py-3 px-6 rounded-md font-semibold text-lg transition-all ${
                  product.inStock
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`w-full py-3 px-6 rounded-md font-semibold text-lg transition-all ${
                  product.inStock
                    ? 'bg-orange-500 text-white hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Buy Now
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">Ships from:</span> United States</p>
                <p><span className="font-medium">Sold by:</span> E-Commerce Store</p>
                <p><span className="font-medium">Return policy:</span> Eligible for return within 30 days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Carousel */}
        <RelatedProductsCarousel
          products={relatedProducts}
          title="You may also like"
          onAddToCart={handleAddToCart}
        />
      </div>
    </div>
  )
}

export default ProductDetail
