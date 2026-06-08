export default function AppointmentTable({ appointments }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">
          Appointment History
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Code</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Clinic</th>
              <th className="p-4 text-left">Pet</th>
              <th className="p-4 text-left">Service</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr
                key={appointment.code}
                className="border-t hover:bg-slate-50"
              >
                <td className="p-4 font-medium">
                  {appointment.code}
                </td>

                <td className="p-4">
                  {appointment.date}
                </td>

                <td className="p-4">
                  {appointment.clinic}
                </td>

                <td className="p-4">
                  {appointment.pet}
                </td>

                <td className="p-4">
                  {appointment.service}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      appointment.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : appointment.status === "Pending"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-emerald-600 hover:text-emerald-700 font-medium">
                    View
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