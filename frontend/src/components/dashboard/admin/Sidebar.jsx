import { useState, useEffect } from "react";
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
  Menu,
  X,
} from "lucide-react";

const menu = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Veterinary Centers", icon: Building2 },
  { label: "Managers", icon: Users },
  { label: "Veterinarians", icon: Stethoscope },
  { label: "Appointments", icon: Calendar },
  { label: "Products", icon: Package },
  { label: "Orders", icon: ShoppingCart },
  { label: "Reviews", icon: Star },
  { label: "Messages", icon: MessageSquare, badge: 2 },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close drawer when resizing back to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (label) => {
    setActive(label);
    setMobileOpen(false);   // auto-close on mobile after selecting
  };

  /* ── Shared sidebar panel ─────────────────────────────────── */
  const Panel = () => (
    <aside className="h-full w-56 bg-gradient-to-b from-teal-900 to-teal-950 text-white flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-teal-800 shrink-0">
        <h1 className="text-lg font-bold text-emerald-400 tracking-tight">VetCare Admin</h1>
        {/* Close button — only visible inside the mobile drawer */}
        <button
          className="lg:hidden text-teal-300 hover:text-white transition-colors"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5 scrollbar-thin">
        {menu.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium
                ${isActive
                  ? "bg-emerald-600 text-white shadow-md"
                  : "text-teal-100 hover:bg-teal-800/70"
                }`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="flex-1 text-left truncate">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shrink-0">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4 shrink-0">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-teal-100 hover:bg-teal-800/70 transition-all duration-200 text-sm font-medium">
          <LogOut size={18} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* ── Desktop: fixed sidebar, always visible ─────────────── */}
      <div className="hidden lg:block fixed left-0 top-0 h-screen w-56 z-50">
        <Panel />
      </div>

      {/* ── Mobile: floating hamburger button ──────────────────── */}
      <button
        className="lg:hidden fixed top-3 left-3 z-50 p-2 rounded-xl bg-teal-900 text-emerald-400 shadow-lg"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* ── Mobile: semi-transparent backdrop ──────────────────── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile: slide-in drawer ─────────────────────────────── */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-screen w-56 z-50
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Panel />
      </div>
    </>
  );
}
