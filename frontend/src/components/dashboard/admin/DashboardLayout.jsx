import { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const toggleMobile = () => setIsMobileOpen((prev) => !prev);
  const closeMobile = () => setIsMobileOpen(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        isOpen={isSidebarOpen}
        isMobileOpen={isMobileOpen}
        onCloseMobile={closeMobile}
      />

      <div
        className={`min-h-screen flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "lg:ml-64" : "lg:ml-20"
        }`}
      >
        <TopBar
          onToggleSidebar={toggleSidebar}
          onToggleMobile={toggleMobile}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>

        <footer className="border-t border-slate-100 bg-white py-5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1400px] mx-auto text-sm text-slate-500">
            <p>&copy; 2026 VetCare Admin. All rights reserved.</p>
          </div>
        </footer>
      </div>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
