import {
  Heart,
  PawPrint,
  CalendarDays,
  ShoppingBag,
  Bell,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PawPrint
                size={24}
                className="text-emerald-400"
              />

              <h2 className="text-xl font-bold text-white">
                VetCare
              </h2>
            </div>

            <p className="text-sm leading-relaxed">
              Your trusted veterinary care platform.
              Manage pets, schedule appointments,
              receive notifications, and shop for
              pet products all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/dashboard"
                className="hover:text-emerald-400 transition"
              >
                Dashboard
              </Link>

              <Link
                to="/pets"
                className="hover:text-emerald-400 transition"
              >
                My Pets
              </Link>

              <Link
                to="/appointments"
                className="hover:text-emerald-400 transition"
              >
                Appointments
              </Link>

              <Link
                to="/notifications"
                className="hover:text-emerald-400 transition"
              >
                Notifications
              </Link>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Services
            </h3>

            <div className="space-y-3">

              <div className="flex items-center gap-2">
                <CalendarDays size={16} />
                Appointments
              </div>

              <div className="flex items-center gap-2">
                <PawPrint size={16} />
                Pet Records
              </div>

              <div className="flex items-center gap-2">
                <Bell size={16} />
                Notifications
              </div>

              <div className="flex items-center gap-2">
                <ShoppingBag size={16} />
                Pet Shop
              </div>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Contact
            </h3>

            <div className="space-y-3">

              <div className="flex items-center gap-2">
                <Phone size={16} />
                +237 699 123 456
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} />
                support@vetcare.cm
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                Douala, Cameroon
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm">
            © {new Date().getFullYear()} VetCare.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm">
            Made with
            <Heart
              size={14}
              className="text-red-500 fill-red-500"
            />
            for pets and their owners
          </p>

        </div>

      </div>
    </footer>
  );
}