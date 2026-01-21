import { useState } from "react";

export default function Products() {
  const [products] = useState([
    { id: 1, name: "Wireless Headphones", price: 29.99, description: "High-quality product with great features.", image: "https://via.placeholder.com/150", rating: 4 },
    { id: 2, name: "Smart Watch", price: 39.99, description: "Premium design and excellent performance.", image: "https://via.placeholder.com/150", rating: 5 },
    { id: 3, name: "Running Shoes", price: 49.99, description: "Latest technology and modern aesthetics.", image: "https://via.placeholder.com/150", rating: 4 },
    { id: 4, name: "Laptop Bag", price: 59.99, description: "Durable construction and reliable quality.", image: "https://via.placeholder.com/150", rating: 3 },
  ]);

  const addToCart = (product) => {
    console.log("Added to cart:", product);
    // You can integrate your cart logic here
  };

  const addToWishlist = (product) => {
    console.log("Added to wishlist:", product);
    // You can integrate wishlist logic here
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Products</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <img src={product.image} alt={product.name} className="h-48 w-full object-cover" />
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2 flex-1">{product.description}</p>
              <p className="text-yellow-500 mb-4">
                {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-indigo-600 text-white px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => addToWishlist(product)}
                    className="bg-gray-200 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    ♥
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
