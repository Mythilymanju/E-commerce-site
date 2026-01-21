import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
              <li><a href="#" className="hover:text-white">Shipping</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Our Story</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Press</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400 mb-2">Email: support@example.com</p>
            <p className="text-gray-400 mb-2">Phone: +1 (123) 456-7890</p>
            <p className="text-gray-400">Address: 123 Main Street, City</p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Subscribe to our Newsletter</h3>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-600 flex-1"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Social Media */}
        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-700 pt-6">
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">&copy; 2026 YourCompany. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557a9.93 9.93 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.95.555-2 .959-3.127 1.184a4.916 4.916 0 00-8.38 4.482A13.934 13.934 0 011.671 3.149a4.916 4.916 0 001.523 6.573 4.902 4.902 0 01-2.229-.616c-.054 2.28 1.581 4.415 3.949 4.89a4.935 4.935 0 01-2.224.084 4.918 4.918 0 004.59 3.417A9.867 9.867 0 010 19.54a13.934 13.934 0 007.548 2.212c9.056 0 14.009-7.496 14.009-13.986 0-.21-.004-.423-.014-.634A9.936 9.936 0 0024 4.557z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12.072c0-5.514-4.486-10-10-10S2 6.558 2 12.072c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.891h2.54V9.845c0-2.507 1.492-3.891 3.777-3.891 1.094 0 2.238.196 2.238.196v2.462h-1.26c-1.242 0-1.63.772-1.63 1.562v1.875h2.773l-.443 2.891h-2.33v6.987C18.343 21.2 22 17.063 22 12.072z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c-5.46 0-9.837 4.377-9.837 9.837 0 4.349 3.125 7.978 7.275 9.184.531.098.726-.23.726-.512v-1.86c-2.962.644-3.584-1.427-3.584-1.427-.484-1.233-1.18-1.562-1.18-1.562-.965-.66.073-.647.073-.647 1.065.076 1.625 1.093 1.625 1.093.947 1.623 2.485 1.154 3.09.882.096-.687.37-1.154.674-1.419-2.364-.27-4.847-1.182-4.847-5.262 0-1.163.415-2.116 1.093-2.862-.109-.269-.473-1.354.104-2.824 0 0 .892-.286 2.923 1.093a10.18 10.18 0 015.323 0c2.03-1.379 2.921-1.093 2.921-1.093.578 1.47.215 2.555.106 2.824.68.746 1.092 1.699 1.092 2.862 0 4.089-2.486 4.989-4.857 5.253.381.33.72.985.72 1.986v2.946c0 .283.194.615.732.512 4.15-1.206 7.274-4.835 7.274-9.184 0-5.46-4.378-9.837-9.837-9.837z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
