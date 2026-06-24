import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <Sidebar />
      
      <div className="lg:ml-64">
        <Topbar />
        
        {/* Main Content */}
        <main className="p-4 sm:p-6 lg:p-8 bg-green-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 bg-white/50 backdrop-blur-sm py-7 px-4 sm:px-6 lg:px-8 mt-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-gray-500">
            <p>&copy; 2026 Vet Manager. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}