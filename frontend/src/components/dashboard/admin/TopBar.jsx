import { useState, useRef, useEffect } from "react";
import { Search, Bell, ChevronDown, Menu, PanelLeft, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ADMIN = {
  name:      "System Administrator",
  firstName: "System",
  email:     "admin@vetcare.cm",
  role:      "Administrator",
  avatar:    null,
};

function AdminDropdown({ onClose }) {
  const navigate = useNavigate();

  const handleSettings = () => {
    onClose();
    navigate("/admin/settings");
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-slate-100 shadow-xl z-50 overflow-hidden">
      {/* Admin identity */}
      <div className="px-4 py-3.5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
            <span className="text-teal-700 font-bold text-sm">AD</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 leading-tight truncate">{ADMIN.name}</p>
            <p className="text-xs text-slate-400 leading-tight truncate">{ADMIN.email}</p>
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="p-2">
        <button
          onClick={handleSettings}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition-colors group"
        >
          <div className="p-1.5 rounded-lg bg-slate-100 group-hover:bg-teal-100 transition-colors">
            <Settings size={15} strokeWidth={2} className="text-slate-500 group-hover:text-teal-600" />
          </div>
          Account Settings
        </button>

        <button
          onClick={() => { onClose(); navigate("/admin-login"); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors group mt-1"
        >
          <div className="p-1.5 rounded-lg bg-red-50 group-hover:bg-red-100 transition-colors">
            <LogOut size={15} strokeWidth={2} className="text-red-500" />
          </div>
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default function TopBar({ onToggleSidebar, onToggleMobile, isSidebarOpen }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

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
          <h2 className="font-bold text-slate-900 tracking-tight">Admin Dashboard</h2>
          <p className="text-xs text-slate-500">Administrator</p>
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

        {/* User Profile Dropdown */}
        <div ref={dropdownRef} className="relative pl-3 sm:pl-5 border-l border-slate-100">
          <button
            onClick={() => setDropdownOpen((p) => !p)}
            className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
          >
            <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <span className="text-teal-700 font-bold text-sm">AD</span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-slate-900 leading-tight">{ADMIN.firstName}</p>
              <p className="text-xs text-slate-500 leading-tight">{ADMIN.role}</p>
            </div>
            <ChevronDown
              size={16}
              strokeWidth={2}
              className={`hidden sm:block text-slate-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {dropdownOpen && <AdminDropdown onClose={() => setDropdownOpen(false)} />}
        </div>
      </div>
    </header>
  );
}
