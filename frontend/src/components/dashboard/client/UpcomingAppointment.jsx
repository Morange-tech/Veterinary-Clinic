import { CalendarDays, Building2, PawPrint, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getUpcomingAppointment } from "../../../api/appointmentApi";
export default function UpcomingAppointment() {
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadUpcomingAppointment = async () => {
  try {
    const data =
      await getUpcomingAppointment();

    setAppointment(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  loadUpcomingAppointment();
  
}, []);

if (loading) {
  return (
    <div className="flex justify-center py-20">
      <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

if (!appointment) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
      <h2 className="text-xl font-semibold">
        Upcoming Appointment
      </h2>

      <p className="text-slate-500 mt-2 mb-2">
        No upcoming appointments found.
      </p>
    </div>
  );
}

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="flex items-center justify-between mb-20 ">
        <h2 className="text-2xl font-bold text-gray-800">
          Upcoming Appointment
        </h2>

        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
          {appointment.status}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-xl">
            <CalendarDays className="text-green-600" size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Date & Time</p>
            <p className="font-semibold text-gray-800">
              {appointment.date} • {appointment.time}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Building2 className="text-blue-600" size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Clinic</p>
            <p className="font-semibold text-gray-800">
              {appointment.clinic}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-xl">
            <PawPrint className="text-purple-600" size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Pet</p>
            <p className="font-semibold text-gray-800">
              {appointment.pet}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-xl">
            <Stethoscope className="text-orange-600" size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Service</p>
            <p className="font-semibold text-gray-800">
              {appointment.service}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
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