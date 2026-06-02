export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">404 - Page Not Found</h1>
        <p className="text-gray-600 text-lg mb-6">The page you are looking for does not exist.</p>
        <a href="/" className="bg-[#5cb895] text-white px-6 py-3 rounded-lg hover:bg-[#4ba382] transition">
          Go to Home
        </a>
      </div>
    </div>
  )
}
