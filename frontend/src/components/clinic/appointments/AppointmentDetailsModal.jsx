export default function AppointmentDetailsModal({
  appointment,
  onClose,
}) {
  if (!appointment) return null;

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/40
        flex
        items-center
        justify-center
        z-50
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          p-8
          w-full
          max-w-xl
        "
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-2xl font-bold">
            Appointment Details
          </h2>

          <button
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <p>
            <strong>Pet:</strong>{" "}
            {
              appointment.petName
            }
          </p>

          <p>
            <strong>Owner:</strong>{" "}
            {
              appointment.ownerName
            }
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {
              appointment.date
            }
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {
              appointment.time
            }
          </p>

          <p>
            <strong>Reason:</strong>{" "}
            {
              appointment.reason
            }
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {
              appointment.status
            }
          </p>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            className=" bg-blue-600 text-white px-4 py-2 rounded-xl "
            onClick={() =>
            onApprove(appointment.id)
            }
            >
            Approve
          </button>

          <button
            className=" bg-red-600 text-white px-4 py-2 rounded-xl "
            onClick={() =>
            onCancel(appointment.id)
            }
            >
            Cancel
          </button>

          <button
            className=" bg-emerald-600 text-white px-4 py-2 rounded-xl "
            onClick={() =>
            onComplete(appointment.id)
            }
            >
            Complete
          </button>
        </div>
      </div>
    </div>
  );
}