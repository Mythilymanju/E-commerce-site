import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Cart() {
  const navigate = useNavigate()
  
  // Mock cart data - in a real app, this would come from context/state management
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Wireless Bluetooth Headphones - Noise Cancelling",
      price: 79.99,
      image: "🎧",
      quantity: 2,
      prime: true
    },
    {
      id: 2,
      name: "Smart Watch Fitness Tracker with Heart Rate Monitor",
      price: 149.99,
      image: "⌚",
      quantity: 1,
      prime: true
    },
    {
      id: 3,
      name: "Gaming Laptop - RTX 4060, 16GB RAM",
      price: 1299.99,
      image: "💻",
      quantity: 1,
      prime: true
    }
  ])


  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id)
      return
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ))
  }

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const incrementQuantity = (id) => {
    const item = cartItems.find(item => item.id === id)
    if (item) {
      updateQuantity(id, item.quantity + 1)
    }
  }

  const decrementQuantity = (id) => {
    const item = cartItems.find(item => item.id === id)
    if (item) {
      updateQuantity(id, item.quantity - 1)
    }
  }

  const handleQuantityChange = (id, value) => {
    const numValue = parseInt(value) || 1
    updateQuantity(id, Math.max(1, numValue))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  
  // Calculate shipping - free for Prime items or orders over $35
  const hasPrime = cartItems.some(item => item.prime)
  const qualifiesForFreeShipping = hasPrime || subtotal >= 35
  const shipping = qualifiesForFreeShipping ? 0 : 5.99
  const shippingDisplay = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`

  const total = subtotal + shipping

  const handleCheckout = () => {
    navigate('/checkout')
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add some items to your cart to get started!</p>
            <Link
              to="/products"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Cart Header */}
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 hidden sm:grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center">
                      {/* Product Image and Name */}
                      <div className="flex items-center space-x-4 col-span-5 w-full sm:w-auto">
                        <Link
                          to={`/products/${item.id}`}
                          className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg flex items-center justify-center text-4xl sm:text-5xl hover:opacity-80 transition-opacity"
                        >
                          {item.image}
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/products/${item.id}`}
                            className="text-sm sm:text-base font-medium text-gray-900 hover:text-indigo-600 line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          {item.prime && (
                            <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                              Prime
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center w-full sm:w-auto">
                        <div className="text-sm sm:text-base font-semibold text-gray-900">
                          ${item.price.toFixed(2)}
                        </div>
                        <div className="text-xs text-gray-500 mt-1 sm:hidden">Price</div>
                      </div>

                      {/* Quantity Selector */}
                      <div className="col-span-3 flex items-center justify-center space-x-2 w-full sm:w-auto">
                        <button
                          onClick={() => decrementQuantity(item.id)}
                          className="w-8 h-8 sm:w-10 sm:h-10 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                          className="w-16 sm:w-20 h-8 sm:h-10 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
                        />
                        <button
                          onClick={() => incrementQuantity(item.id)}
                          className="w-8 h-8 sm:w-10 sm:h-10 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="col-span-2 flex items-center justify-between sm:justify-end w-full sm:w-auto">
                        <div className="text-left sm:text-right">
                          <div className="text-base sm:text-lg font-bold text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-500 mt-1 sm:hidden">Subtotal</div>
                        </div>
                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-4 p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                          aria-label="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Link */}
              <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
                <Link
                  to="/products"
                  className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {/* Subtotal */}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                    {shippingDisplay}
                  </span>
                </div>

                {shipping === 0 && subtotal < 35 && (
                  <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
                    ✓ Free shipping with Prime
                  </div>
                )}

                {shipping > 0 && (
                  <div className="text-xs text-gray-500">
                    Spend ${(35 - subtotal).toFixed(2)} more for free shipping
                  </div>
                )}

                {/* Divider */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors mb-4"
              >
                Proceed to Checkout
              </button>

              {/* Security Message */}
              <p className="text-xs text-gray-500 text-center">
                🔒 Secure checkout with SSL encryption
              </p>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-2 text-sm text-gray-600">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Free shipping on orders over $35</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
