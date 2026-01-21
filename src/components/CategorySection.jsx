import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'

function CategorySection({ title, category, products, viewAllLink = "/products", onAddToCart }) {
  return (
    <div className="mb-8">
      {/* Category Header */}
      <div className="flex items-center justify-between mb-4 px-4 md:px-0">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
        <Link
          to={viewAllLink}
          className="text-sm md:text-base text-blue-600 hover:text-blue-800 hover:underline"
        >
          See more →
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4 px-4 md:px-0">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  )
}

export default CategorySection
