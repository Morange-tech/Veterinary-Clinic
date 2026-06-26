import { Search, Bell, ChevronDown, Menu, PanelLeft } from "lucide-react";

export default function TopBar({
  onToggleSidebar,
  onToggleMobile,
  isSidebarOpen,
}) {
  return (
    <header className="bg-white border-b border-slate-100 h-16 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={isSidebarOpen}
          className="hidden lg:flex items-center justify-center p-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <PanelLeft size={22} className="text-slate-600" strokeWidth={2} />
        </button>

        <button
          onClick={onToggleMobile}
          aria-label="Open mobile menu"
          className="lg:hidden flex items-center justify-center p-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <Menu size={22} className="text-slate-600" strokeWidth={2} />
        </button>

        <div>
          <h2 className="font-bold text-xl text-slate-900 tracking-tight">Admin Dashboard</h2>
          <p className="text-xs text-slate-500">Welcome back, System Administrator</p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search Bar */}
        <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2 border border-slate-200">
          <Search size={16} className="text-slate-400 shrink-0" strokeWidth={2} />
          <input
            placeholder="Search anything..."
            className="bg-transparent outline-none text-sm w-44 placeholder-slate-400 text-slate-700"
          />
          <span className="text-xs text-slate-400 font-mono shrink-0">Ctrl /</span>
        </div>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-all duration-200 group outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <Bell size={20} className="text-slate-600 group-hover:text-teal-600 transition-colors" strokeWidth={2} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 pl-3 sm:pl-5 border-l border-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg">
          <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
            <span className="text-teal-700 font-bold text-sm">AD</span>
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-900 leading-tight">System Administrator</p>
            <p className="text-xs text-slate-500 leading-tight">Admin</p>
          </div>
          <ChevronDown size={16} className="hidden sm:block text-slate-400" />
        </button>
      </div>
    </header>
  );
}
