import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-emerald-400 text-white py-6 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="flex items-center justify-center gap-2">
          © {new Date().getFullYear()} VetCare.
          Made with <Heart size={16} />
        </p>
      </div>
    </footer>
  );
};

export default Footer;