export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">403 - Unauthorized</h1>
        <p className="text-gray-600 text-lg mb-6">You do not have permission to access this resource.</p>
        <a href="/" className="bg-[#5cb895] text-white px-6 py-3 rounded-lg hover:bg-[#4ba382] transition">
          Go to Home
        </a>
      </div>
    </div>
  )
}
