import { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Reusable ProductCard Component
 * 
 * @param {Object} product - Product object with the following properties:
 *   - id: unique identifier
 *   - name or title: product name
 *   - price: current price (e.g., "$79.99")
 *   - originalPrice: optional original price (shows as strikethrough)
 *   - discount: optional discount text (e.g., "Save 38%")
 *   - rating: number between 0-5
 *   - reviews: number of reviews
 *   - image: product image (emoji or image URL/component)
 *   - prime: optional boolean to show Prime badge
 * @param {Function} onAddToCart - Optional callback function when "Add to Cart" is clicked
 * 
 * Features:
 * - Product image with hover zoom effect
 * - Product name/title
 * - Star rating display
 * - Price with optional original price and discount
 * - Add to Cart button with hover effects
 * - Smooth hover animations
 * - Clickable card that links to product detail page
 */
function ProductCard({ product, onAddToCart }) {
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onAddToCart) {
      onAddToCart(product)
    } else {
      // Default behavior - can be customized
      console.log('Added to cart:', product)
    }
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
            className="w-4 h-4 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`half-${product.id}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#half-${product.id})`}
              d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"
            />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg
            key={`empty-${i}`}
            className="w-4 h-4 text-gray-300 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
        <span className="ml-2 text-sm text-blue-600">
          {rating.toFixed(1)} ({product.reviews?.toLocaleString() || 0})
        </span>
      </div>
    )
  }

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-lg hover:border-indigo-300 transition-all duration-300 group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.id}`} className="block">
        {/* Product Image */}
        <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden relative">
          <div
            className={`text-6xl transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          >
            {product.image}
          </div>
          {product.discount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {product.discount}
            </div>
          )}
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-200">
          {product.name || product.title}
        </h3>

        {/* Star Rating */}
        <div className="mb-2">{renderStars(product.rating)}</div>

        {/* Price */}
        <div className="flex items-baseline space-x-2 mb-3">
          <span className="text-lg font-bold text-gray-900">{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
          )}
        </div>

        {/* Prime Badge */}
        {product.prime && (
          <div className="mb-3">
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-medium">
              Prime
            </span>
          </div>
        )}
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className={`w-full py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 ${
          isHovered
            ? 'bg-indigo-600 text-white hover:bg-indigo-700 transform translate-y-0 opacity-100'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 opacity-90'
        }`}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
