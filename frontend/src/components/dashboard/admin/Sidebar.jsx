import {
  LayoutDashboard,
  Building2,
  Users,
  Stethoscope,
  Calendar,
  Package,
  ShoppingCart,
  Star,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  X,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { label: "Veterinary Centers", icon: Building2, path: "/admin/clinics" },
  { label: "Managers", icon: Users, path: "/admin/users" },
  { label: "Veterinarians", icon: Stethoscope, path: "admin/veterinarians" },
  { label: "Appointments", icon: Calendar, path: "/admin/appointments" },
  { label: "Products", icon: Package, path: "/admin/products" },
  { label: "Orders", icon: ShoppingCart, path: "/admin/orders" },
  { label: "Reviews", icon: Star, path: "admin/reviews" },
  { label: "Messages", icon: MessageSquare, badge: 2, path: "admin/messages" },
  { label: "Reports", icon: BarChart3, path: "/admin/reports" },
  { label: "Settings", icon: Settings, path: "/admin/settings" },
];

export default function Sidebar({ isOpen, isMobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-100 hidden lg:flex flex-col shadow-sm z-40 transition-all duration-300 ease-in-out ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Logo Section */}
        <div className="px-6 py-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-200 flex-shrink-0">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
              }`}
            >
              <h1 className="text-lg font-bold text-slate-900 tracking-tight whitespace-nowrap">VetCare Admin</h1>
              <p className="text-xs text-slate-500 font-medium whitespace-nowrap">System Console</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-5 overflow-y-auto">
          <div className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  title={item.label}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isActive
                        ? "bg-teal-50 text-teal-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    } ${isOpen ? "" : "justify-center"}`
                  }
                >
                  <Icon size={20} strokeWidth={2} className="flex-shrink-0" />
                  <span
                    className={`overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap ${
                      isOpen ? "opacity-100 w-auto ml-0" : "opacity-0 w-0 ml-0"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.badge && isOpen && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shrink-0">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-100">
          <button
            title="Logout"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
              isOpen ? "w-full" : "w-full justify-center"
            }`}
          >
            <LogOut size={20} strokeWidth={2} className="flex-shrink-0" />
            <span
              className={`overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap ${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
              }`}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white border-r border-slate-100 flex lg:hidden flex-col shadow-sm z-40 transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-200">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">VetCare Admin</h1>
              <p className="text-xs text-slate-500 font-medium">System Console</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="p-2 rounded-xl hover:bg-slate-100 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <X size={20} className="text-slate-600" strokeWidth={2} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-5 overflow-y-auto">
          <div className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isActive
                        ? "bg-teal-50 text-teal-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={20} strokeWidth={2} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shrink-0">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-red-500">
            <LogOut size={20} strokeWidth={2} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
