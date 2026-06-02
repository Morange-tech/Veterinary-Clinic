import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-emerald-400 fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-white text-2xl font-bold">
            VetCare
          </h1>

          <div className="hidden md:flex items-center gap-8 text-white font-medium">
            <a href="#">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>

            <button className="bg-white text-emerald-500 px-5 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
              Login
            </button>
          </div>

          <button className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;