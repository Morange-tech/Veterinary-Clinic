import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  // État pour ouvrir/fermer la sidebar sur mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex relative overflow-x-hidden">
      
      {/* 1. La Sidebar reçoit l'état et la fonction de fermeture */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {/* 2. ml-0 sur mobile, ml-56 uniquement sur grand écran (md:) */}
      <div className="flex-1 md:ml-56 flex flex-col min-w-0 transition-all duration-300">
        
        {/* 3. Le Topbar reçoit la fonction pour ouvrir le menu mobile */}
        <Topbar onMenuClick={() => setIsSidebarOpen(true)} />
        
        {/* Padding réduit sur mobile (p-4) et normal sur ordinateur (md:p-6) */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* 4. Voile noir transparent en arrière-plan quand la sidebar est ouverte sur mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
