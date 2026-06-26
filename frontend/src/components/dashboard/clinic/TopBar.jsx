import { Bell, ChevronDown, Menu, PanelLeft } from "lucide-react";

export default function Topbar({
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
          className="hidden lg:flex items-center justify-center p-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <PanelLeft size={22} className="text-slate-600" strokeWidth={2} />
        </button>

        <button
          onClick={onToggleMobile}
          aria-label="Open mobile menu"
          className="lg:hidden flex items-center justify-center p-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Menu size={22} className="text-slate-600" strokeWidth={2} />
        </button>

        <div>
          <h2 className="font-bold text-xl text-slate-900 tracking-tight">Clinic Dashboard</h2>
          <p className="text-xs text-slate-500">Welcome back, Clinic Manager</p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        {/* Notification Bell */}
        <button
          aria-label="Notifications"
          className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-all duration-200 group outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Bell size={20} className="text-slate-600 group-hover:text-emerald-600 transition-colors" strokeWidth={2} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 pl-3 sm:pl-5 border-l border-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg">
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
            <span className="text-emerald-700 font-bold text-sm">CM</span>
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-900 leading-tight">Clinic Manager</p>
            <p className="text-xs text-slate-500 leading-tight">Manager</p>
          </div>
          <ChevronDown size={16} className="hidden sm:block text-slate-400" />
        </button>
      </div>
    </header>
  );
}