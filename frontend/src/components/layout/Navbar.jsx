import { useState } from "react";
import {
  Menu,
  X,
  Home,
  LayoutDashboard,
  Stethoscope,
  ShoppingCart,
  Package,
  LogOut,
  Info,
  Mail,
  LogIn,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../../auth/useAuth";
import { useCart } from "../../context/CartContext";
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  const navLinks = [
  { label: "Home", href: "/", icon: Home },
  isAuthenticated ? { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard } : null,
  { label: "Services", href: "/services", icon: Stethoscope },
  { label: "Shop", href: "/shop", icon: ShoppingCart },
  { label: "Orders", href: "/orders", icon: Package },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Mail },
].filter(Boolean);

    // 🟢 Extraction de itemCount et renommage local en count
  const { itemCount } = useCart();
  const count = itemCount || 0; 

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  // Cap displayed number so the badge doesn't grow forever.
  const badgeLabel = count > 99 ? "99+" : count;

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-linear-to-r from-emerald-500 to-emerald-600 fixed top-0 left-0 w-full z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo & Brand */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white flex items-center justify-center shadow-md">
                <Stethoscope className="text-emerald-600 w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white text-xl md:text-2xl font-bold leading-tight">
                  VetCare
                </h1>
                <p className="text-emerald-100 text-xs md:text-sm">
                  Pet Care Solutions
                </p>
              </div>
              <h1 className="sm:hidden text-white text-xl font-bold">
                VetCare
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium text-sm transition-all duration-300 hover:bg-white/20 hover:shadow-md"
                  >
                    <Icon size={18} />
                    {link.label}
                  </Link>
                );
              })}

              {/* Cart with live badge */}
              <Link
                to="/cart"
                aria-label={`Cart${
                  count > 0 ? `, ${count} item${count === 1 ? "" : "s"}` : ""
                }`}
                className="relative ml-2 p-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
              >
                <ShoppingCart size={22} />
                {count > 0 && (
                  <span
                    key={count}
                    className="absolute -top-1 -right-1 min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold animate-in zoom-in duration-200"
                  >
                    {badgeLabel}
                  </span>
                )}
              </Link>
            </div>

            {/* Desktop Login / Logout */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <button
                  onClick={logout}
                  className="flex items-center gap-2 bg-white text-red-600 px-6 py-2 rounded-full font-semibold border border-red-50 hover:bg-red-50 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              ) : (
                <Link to="/login">
                  <button className="flex items-center gap-2 bg-white text-emerald-600 px-6 py-2 rounded-full font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5">
                    <LogIn size={18} />
                    <span>Login</span>
                  </button>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 w-full bg-white shadow-xl z-40 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 font-medium transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-600 active:bg-emerald-100"
                >
                  <Icon size={20} />
                  {link.label}
                </Link>
              );
            })}

            {/* Mobile Cart row with badge */}
            <Link
              to="/cart"
              onClick={closeMobileMenu}
              className="flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 font-medium transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-600"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart size={20} />
                Cart
              </span>
              {count > 0 && (
                <span className="min-w-6.5 h-6 px-2 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
                  {badgeLabel}
                </span>
              )}
            </Link>

            {/* Mobile Login / Logout */}
            <div className="pt-4 border-t border-gray-200 mt-4">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    closeMobileMenu();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-red-100 hover:-translate-y-0.5"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="block w-full"
                  onClick={closeMobileMenu}
                >
                  <button className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100 hover:-translate-y-0.5">
                    <LogIn size={20} />
                    <span>Login</span>
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop for Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Spacer to prevent content overlap with the fixed navbar */}
      <div className="h-16 md:h-20" />
    </>
  );
};

export default Navbar;
