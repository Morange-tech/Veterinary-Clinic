import { CalendarDays, Building2, PawPrint, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

export default function UpcomingAppointment({ appointment, loading }) {
  
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 mt-8 mb-8">
        <h2 className="text-xl font-semibold text-gray-800">
          Upcoming Appointment
        </h2>
        
        <p className="text-slate-500 mt-4">
          No upcoming appointments found.
        </p>
      </div>
    );
  }

  // Fallback protection handler for naming anomalies across database iterations
  const cleanPeriod = appointment.preferred_period || appointment.PrefferedPeriod || "Scheduled Slot";

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8 mt-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Upcoming Appointment
        </h2>

        <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
          {appointment.status}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        
        {/* Date & Time Segment */}
        <div className="flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-xl">
            <CalendarDays className="text-green-600" size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Date & Time</p>
            <p className="font-semibold text-gray-800 capitalize">
              {appointment.appointmentDate} • {cleanPeriod}
            </p>
          </div>
        </div>

        {/* Clinic Unit */}
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Building2 className="text-blue-600" size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Clinic Code</p>
            <p className="font-semibold text-gray-800">
              Center #{appointment.centerId || appointment.center_id}
            </p>
          </div>
        </div>

        {/* Patient Variant */}
        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-xl">
            <PawPrint className="text-purple-600" size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pet & Breed</p>
            <p className="font-semibold text-gray-800">
              {appointment.petType || appointment.pet_type} <span className="text-xs text-gray-500 font-normal">({appointment.breed})</span>
            </p>
          </div>
        </div>

        {/* Operation Pipeline */}
        <div className="flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-xl">
            <Stethoscope className="text-orange-600" size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Requested Service</p>
            <p className="font-semibold text-gray-800">
              {Array.isArray(appointment.services) ? appointment.services[0] : "General Consultation"}
            </p>
          </div>
        </div>

      </div>

      <div className="mt-8">
        <Link
          to="/appointments"
          className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl transition"
        >
          View All Appointments
        </Link>
      </div>
    </div>
  );
}
