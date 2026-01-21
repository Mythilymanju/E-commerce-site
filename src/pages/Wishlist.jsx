import { useState } from "react";

export default function Wishlist() {
  // Sample wishlist items
  const [wishlist, setWishlist] = useState([
    { id: 1, name: "Wireless Headphones", price: 49.99, rating: 4, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Smart Watch", price: 79.99, rating: 5, image: "https://via.placeholder.com/150" },
  ]);

  const removeItem = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const addToCart = (item) => {
    console.log("Added to cart:", item);
    // You can integrate with your cart logic here
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Wishlist</h1>
        <p className="mt-4 text-lg text-gray-600">Your saved items</p>
      </div>

      {wishlist.length === 0 ? (
        <p className="text-center text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className="border rounded shadow hover:shadow-lg p-4 bg-white flex flex-col">
              <img src={item.image} alt={item.name} className="w-full h-40 object-cover mb-4 rounded" />
              <h3 className="text-gray-900 font-semibold mb-1">{item.name}</h3>
              <p className="text-gray-700 font-medium mb-1">${item.price.toFixed(2)}</p>
              <p className="text-yellow-500 mb-2">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</p>
              <div className="mt-auto flex gap-2">
                <button
                  onClick={() => addToCart(item)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white py-2 px-2 rounded hover:bg-red-700 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
