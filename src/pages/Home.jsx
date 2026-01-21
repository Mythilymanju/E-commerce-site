import HeroCarousel from '../components/HeroCarousel'
import CategorySection from '../components/CategorySection'

function Home() {
  // Electronics Products
  const electronicsProducts = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones - Noise Cancelling",
      price: "$79.99",
      originalPrice: "$129.99",
      discount: "Save 38%",
      rating: 4.5,
      reviews: 3241,
      image: "🎧",
      prime: true
    },
    {
      id: 2,
      title: "Smart Watch Fitness Tracker with Heart Rate Monitor",
      price: "$149.99",
      originalPrice: "$199.99",
      discount: "Save 25%",
      rating: 4.3,
      reviews: 2156,
      image: "⌚",
      prime: true
    },
    {
      id: 3,
      title: "4K Ultra HD Smart TV 55 Inch",
      price: "$449.99",
      originalPrice: "$599.99",
      discount: "Save 25%",
      rating: 4.7,
      reviews: 892,
      image: "📺",
      prime: true
    },
    {
      id: 4,
      title: "Gaming Laptop - RTX 4060, 16GB RAM",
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
      title: "Wireless Earbuds with Charging Case",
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
      title: "Portable Bluetooth Speaker Waterproof",
      price: "$39.99",
      originalPrice: "$59.99",
      discount: "Save 33%",
      rating: 4.2,
      reviews: 3421,
      image: "🔊",
      prime: true
    }
  ]

  // Fashion Products
  const fashionProducts = [
    {
      id: 7,
      title: "Men's Casual Sneakers - Comfortable Walking Shoes",
      price: "$59.99",
      originalPrice: "$89.99",
      discount: "Save 33%",
      rating: 4.5,
      reviews: 1234,
      image: "👟",
      prime: true
    },
    {
      id: 8,
      title: "Women's Summer Dress - Floral Print",
      price: "$34.99",
      originalPrice: "$49.99",
      discount: "Save 30%",
      rating: 4.4,
      reviews: 987,
      image: "👗",
      prime: true
    },
    {
      id: 9,
      title: "Men's Leather Jacket - Classic Style",
      price: "$129.99",
      originalPrice: "$179.99",
      discount: "Save 28%",
      rating: 4.6,
      reviews: 567,
      image: "🧥",
      prime: true
    },
    {
      id: 10,
      title: "Designer Handbag - Leather Crossbody",
      price: "$79.99",
      originalPrice: "$119.99",
      discount: "Save 33%",
      rating: 4.3,
      reviews: 234,
      image: "👜",
      prime: true
    },
    {
      id: 11,
      title: "Men's Dress Shirt - Slim Fit",
      price: "$24.99",
      originalPrice: "$39.99",
      discount: "Save 38%",
      rating: 4.5,
      reviews: 1890,
      image: "👔",
      prime: true
    },
    {
      id: 12,
      title: "Women's Running Shoes - Athletic Sneakers",
      price: "$64.99",
      originalPrice: "$89.99",
      discount: "Save 28%",
      rating: 4.4,
      reviews: 1456,
      image: "🏃",
      prime: true
    }
  ]

  // Home & Kitchen Products
  const homeProducts = [
    {
      id: 13,
      title: "Air Fryer - 5.5 Quart Capacity",
      price: "$79.99",
      originalPrice: "$119.99",
      discount: "Save 33%",
      rating: 4.6,
      reviews: 3456,
      image: "🍳",
      prime: true
    },
    {
      id: 14,
      title: "Coffee Maker - Programmable Drip",
      price: "$49.99",
      originalPrice: "$79.99",
      discount: "Save 38%",
      rating: 4.5,
      reviews: 2341,
      image: "☕",
      prime: true
    },
    {
      id: 15,
      title: "Robot Vacuum Cleaner - Wi-Fi Enabled",
      price: "$199.99",
      originalPrice: "$299.99",
      discount: "Save 33%",
      rating: 4.4,
      reviews: 987,
      image: "🤖",
      prime: true
    },
    {
      id: 16,
      title: "Bed Sheet Set - 100% Cotton",
      price: "$34.99",
      originalPrice: "$49.99",
      discount: "Save 30%",
      rating: 4.5,
      reviews: 4567,
      image: "🛏️",
      prime: true
    },
    {
      id: 17,
      title: "Kitchen Knife Set - 15 Piece Block",
      price: "$89.99",
      originalPrice: "$129.99",
      discount: "Save 31%",
      rating: 4.7,
      reviews: 1234,
      image: "🔪",
      prime: true
    },
    {
      id: 18,
      title: "Throw Pillow Set - Decorative Cushions",
      price: "$24.99",
      originalPrice: "$39.99",
      discount: "Save 38%",
      rating: 4.3,
      reviews: 876,
      image: "🛋️",
      prime: true
    }
  ]

  // Deals of the Day
  const dealsProducts = [
    {
      id: 19,
      title: "Wireless Mouse - Ergonomic Design",
      price: "$19.99",
      originalPrice: "$39.99",
      discount: "Save 50%",
      rating: 4.4,
      reviews: 5432,
      image: "🖱️",
      prime: true
    },
    {
      id: 20,
      title: "Phone Case - Protective Clear Cover",
      price: "$12.99",
      originalPrice: "$24.99",
      discount: "Save 48%",
      rating: 4.5,
      reviews: 9876,
      image: "📱",
      prime: true
    },
    {
      id: 21,
      title: "Yoga Mat - Extra Thick Non-Slip",
      price: "$24.99",
      originalPrice: "$44.99",
      discount: "Save 44%",
      rating: 4.6,
      reviews: 3456,
      image: "🧘",
      prime: true
    },
    {
      id: 22,
      title: "USB-C Cable - Fast Charging 6ft",
      price: "$9.99",
      originalPrice: "$19.99",
      discount: "Save 50%",
      rating: 4.3,
      reviews: 7890,
      image: "🔌",
      prime: true
    },
    {
      id: 23,
      title: "Sunglasses - UV Protection",
      price: "$14.99",
      originalPrice: "$29.99",
      discount: "Save 50%",
      rating: 4.4,
      reviews: 2345,
      image: "🕶️",
      prime: true
    },
    {
      id: 24,
      title: "Backpack - Waterproof Laptop Bag",
      price: "$39.99",
      originalPrice: "$69.99",
      discount: "Save 43%",
      rating: 4.5,
      reviews: 4567,
      image: "🎒",
      prime: true
    }
  ]

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Carousel */}
      <div className="relative -mt-4 md:-mt-0">
        <HeroCarousel />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-0 py-4 md:py-8">
        {/* Deals of the Day */}
        <CategorySection
          title="Today's Deals"
          category="deals"
          products={dealsProducts}
          viewAllLink="/products?category=deals"
        />

        {/* Electronics Section */}
        <CategorySection
          title="Electronics"
          category="electronics"
          products={electronicsProducts}
          viewAllLink="/products?category=electronics"
        />

        {/* Fashion Section */}
        <CategorySection
          title="Fashion"
          category="fashion"
          products={fashionProducts}
          viewAllLink="/products?category=fashion"
        />

        {/* Home & Kitchen Section */}
        <CategorySection
          title="Home & Kitchen"
          category="home"
          products={homeProducts}
          viewAllLink="/products?category=home"
        />
      </div>
    </div>
  )
}

export default Home
