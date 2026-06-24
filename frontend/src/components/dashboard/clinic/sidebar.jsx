import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Package,
  ShoppingCart,
  Star,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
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
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-emerald-50 to-white border-r border-emerald-100 hidden lg:flex flex-col shadow-lg">
      {/* Logo Section */}
      <div className="px-6 py-8 border-b border-emerald-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
            <Stethoscope className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Vet Manager</h1>
            <p className="text-xs text-emerald-600 font-medium">Clinic Pro</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="space-y-2">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium text-sm ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md hover:shadow-lg"
                      : "text-gray-700 hover:bg-emerald-100/50 hover:text-emerald-700"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-emerald-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-300 font-medium text-sm">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}