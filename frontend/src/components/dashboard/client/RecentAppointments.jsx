import { Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { getAppointments } from "../../../api/appointmentApi";
import { Link } from "react-router-dom";

export default function RecentAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const data = await getAppointments();
        setAppointments(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    loadAppointments();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mt-8 mb-8">
      <div className="flex justify-between items-center mt-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Recent Appointments
        </h2>

        <Link to="/appointments">
          <button className="text-green-600 hover:text-green-700 font-medium">
            View All
          </button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-4 text-gray-500 font-medium">ID / Code</th>
              <th className="pb-4 text-gray-500 font-medium">Pet & Breed</th>
              <th className="pb-4 text-gray-500 font-medium">Date (Period)</th>
              <th className="pb-4 text-gray-500 font-medium">Status</th>
              <th className="pb-4 text-gray-500 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(appointments) &&
              appointments.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50 transition"
              >
                {/* 1. Correction Code : Remplacé par # + id */}
                <td className="py-4 font-medium text-gray-800">
                  #{item.id}
                </td>

                {/* Ajout utile : Type d'animal et race présents dans votre JSON */}
                <td className="py-4 text-gray-600">
                  <span className="font-semibold">{item.petType}</span> ({item.breed})
                </td>

                {/* 2. Correction Date : Remplacé par appointmentDate + PrefferedPeriod */}
                <td className="py-4 text-gray-600">
                  {item.appointmentDate} <span className="text-xs text-gray-400 capitalize">({item.PrefferedPeriod})</span>
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="py-4">
                  <button className="flex items-center gap-2 text-green-600 hover:text-green-700">
                    <Eye size={18} />
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
