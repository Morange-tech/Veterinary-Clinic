import { Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="bg-white border-b border-gray-100 h-20 px-8 flex items-center justify-between shadow-sm">
      <div>
        <h2 className="font-bold text-2xl text-gray-900">Clinic Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">Welcome back, Clinic Manager</p>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <button className="relative p-3 rounded-xl hover:bg-gray-100 transition-all duration-300 group">
          <Bell size={22} className="text-gray-700 group-hover:text-emerald-600" />
          <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">CM</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-semibold text-gray-900">Clinic Manager</p>
            <p className="text-xs text-gray-500">Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}