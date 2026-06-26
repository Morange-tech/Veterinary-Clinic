import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Package,
  ShoppingCart,
  Star,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar({
  isOpen,
  isMobileOpen,
  onCloseMobile,
}) {
  const links = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/clinic/dashboard" },
    { name: "Appointments", icon: CalendarDays, path: "/clinic/appointments" },
    { name: "Veterinarians", icon: Stethoscope, path: "/clinic/veterinarians" },
    { name: "Products", icon: Package, path: "/clinic/products" },
    { name: "Orders", icon: ShoppingCart, path: "/clinic/orders" },
    { name: "Reviews", icon: Star, path: "/clinic/reviews" },
    { name: "Settings", icon: Settings, path: "/clinic/settings" },
  ];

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
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-200 flex-shrink-0">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
              }`}
            >
              <h1 className="text-lg font-bold text-slate-900 tracking-tight whitespace-nowrap">Vet Manager</h1>
              <p className="text-xs text-slate-500 font-medium whitespace-nowrap">Clinic Pro</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-5 overflow-y-auto">
          <div className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  title={item.name}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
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
                    {item.name}
                  </span>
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
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-200">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">Vet Manager</h1>
              <p className="text-xs text-slate-500 font-medium">Clinic Pro</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="p-2 rounded-xl hover:bg-slate-100 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X size={20} className="text-slate-600" strokeWidth={2} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-5 overflow-y-auto">
          <div className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={20} strokeWidth={2} />
                  {item.name}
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