export default function AppointmentTable({ appointments }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-slate-800">Appointment History</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr className="text-slate-500 font-medium text-sm">
              <th className="p-4 text-left">ID / Code</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Clinic Code</th>
              <th className="p-4 text-left">Pet & Breed</th>
              <th className="p-4 text-left">Service</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          
          <tbody>
            {!Array.isArray(appointments) || appointments.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-6 text-center text-slate-500 text-sm font-medium">
                  No appointments found
                </td>
              </tr>
            ) : (
              appointments.map((appointment, index) => {
                // Gestion sécurisée de la période préférée
                const period = appointment.preferred_period || appointment.PrefferedPeriod || "Slot";
                
                return (
                  /* Clé composite unique absolue pour éviter tout conflit React */
                  <tr 
                    key={`history-row-${appointment.id || index}`} 
                    className="border-t hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4 font-semibold text-slate-700">
                      #{appointment.id}
                    </td>
                    
                    <td className="p-4 text-slate-600">
                      {appointment.appointmentDate || appointment.appointment_date}{" "}
                      <span className="text-xs text-slate-400 capitalize">({period})</span>
                    </td>
                    
                    <td className="p-4 text-slate-600">
                      Center #{appointment.centerId || appointment.center_id}
                    </td>
                    
                    <td className="p-4 text-slate-600">
                      <span className="font-semibold">{appointment.petType || appointment.pet_type}</span>{" "}
                      <span className="text-xs text-slate-400">({appointment.breed})</span>
                    </td>
                    
                    <td className="p-4 text-slate-600 text-sm font-medium">
                      {Array.isArray(appointment.services) 
                        ? appointment.services.join(", ") 
                        : appointment.service || "General Care"}
                    </td>
                    
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide
                          ${appointment.status === "Approved" ? "bg-green-50 text-green-700" : ""}
                          ${appointment.status === "Pending" ? "bg-amber-50 text-amber-700" : ""}
                          ${appointment.status === "Cancelled" ? "bg-red-50 text-red-700" : ""}
                        `}
                      >
                        {appointment.status}
                      </span>
                    </td>
                    
                    <td className="p-4">
                      <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm transition-colors cursor-pointer">
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
