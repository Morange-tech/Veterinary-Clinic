import {
  CalendarPlus,
  Building2,
  Siren,
} from "lucide-react";
import { Link } from "react-router-dom";

const QuickServices = () => {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-linear-to-br from-white to-emerald-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition">
          <CalendarPlus
            size={50}
            className="text-emerald-400"
          />

          <h3 className="text-2xl font-bold text-emerald-700 mt-4">
            Book Appointment
          </h3>

          <p className="text-gray-600 mt-3">
            Schedule your pet's visit quickly using our
            online booking system.
          </p>

          <Link to="/appointments/book"><button className="mt-5 bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-3 rounded-full">
            Book Now
          </button></Link>
        </div>

        <div className="bg-linear-to-br from-white to-emerald-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition">
          <Building2
            size={50}
            className="text-emerald-400"
          />

          <h3 className="text-2xl font-bold text-emerald-700 mt-4">
            Veterinary Center
          </h3>

          <p className="text-gray-600 mt-3">
            Explore our clinic, facilities and experienced
            veterinary staff.
          </p>

          <Link to="/centers"><button className="mt-5 bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-3 rounded-full">
            View Center
          </button></Link>
        </div>

        <div className="bg-linear-to-br from-white to-red-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition">
          <Siren
            size={50}
            className="text-red-500"
          />

          <h3 className="text-2xl font-bold text-red-600 mt-4">
            Emergency Care
          </h3>

          <p className="text-gray-600 mt-3">
            For critical conditions, please contact our
            veterinary center immediately.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("emergencyModal")
                .showModal()
            }
            className="mt-5 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full"
          >
            Call Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default QuickServices;