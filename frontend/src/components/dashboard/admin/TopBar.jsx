import { Search, Bell, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6 sticky top-0 z-40 shadow-sm">
      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200 mr-4">
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          placeholder="Search anything..."
          className="bg-transparent outline-none text-sm w-44 placeholder-gray-400 text-gray-700"
        />
        <span className="text-xs text-gray-400 font-mono shrink-0">Ctrl /</span>
      </div>

      {/* Notifications */}
      <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-all mr-3">
        <Bell size={20} className="text-gray-600" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
      </button>

      {/* User Profile */}
      <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
        <img
          src="https://i.pravatar.cc/48?img=12"
          alt="Admin"
          className="w-9 h-9 rounded-full object-cover"
        />
        <button className="flex items-center gap-1 hover:bg-gray-100 px-2 py-1 rounded-lg transition-all">
          <span className="font-semibold text-gray-900 text-sm">Admin</span>
          <ChevronDown size={15} className="text-gray-500" />
        </button>
      </div>
    </header>
  );
}
