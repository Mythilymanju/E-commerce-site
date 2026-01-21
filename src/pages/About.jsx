function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">About Us</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          We are a modern e-commerce platform dedicated to providing the best shopping experience.
        </p>
      </div>
      
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To make online shopping accessible, convenient, and enjoyable for everyone. We strive to offer
            high-quality products at competitive prices while maintaining excellent customer service.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Values</h2>
          <ul className="text-gray-600 space-y-2">
            <li>• Customer satisfaction is our top priority</li>
            <li>• Quality products at fair prices</li>
            <li>• Transparent and honest business practices</li>
            <li>• Continuous innovation and improvement</li>
             <li>• Customer feedback is </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default About
