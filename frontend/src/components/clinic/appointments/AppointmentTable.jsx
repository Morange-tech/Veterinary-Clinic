import AppointmentStatusBadge
from "./AppointmentStatusBadge";

export default function AppointmentTable({
  appointments,
  onView,
}) {
  return (
    <div
      className="
        bg-white
        rounded-2xl
        border
        border-gray-100
        overflow-hidden
      "
    >
      <table className="w-full">
        <thead>
          <tr
            className="
              bg-gray-50
              text-left
            "
          >
            <th className="p-4">
              Pet
            </th>

            <th className="p-4">
              Owner
            </th>

            <th className="p-4">
              Date
            </th>

            <th className="p-4">
              Time
            </th>

            <th className="p-4">
              Status
            </th>

            <th className="p-4">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {appointments.map(
            (appointment) => (
              <tr
                key={appointment.id}
                className="
                  border-t
                  hover:bg-gray-50
                "
              >
                <td className="p-4 font-medium">
                  {
                    appointment.petName
                  }
                </td>

                <td className="p-4">
                  {
                    appointment.ownerName
                  }
                </td>

                <td className="p-4">
                  {
                    appointment.date
                  }
                </td>

                <td className="p-4">
                  {
                    appointment.time
                  }
                </td>

                <td className="p-4">
                  <AppointmentStatusBadge
                    status={
                      appointment.status
                    }
                  />
                </td>

                <td className="p-4">
                  <button
                    onClick={() =>
                      onView(
                        appointment
                      )
                    }
                    className="
                      text-emerald-600
                      font-medium
                    "
                  >
                    View
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}