import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Edit,
  CalendarPlus,
  PawPrint,
  Heart,
  Weight,
  Calendar,
  FileText,
  Trash2,
} from "lucide-react";

import {
  getPetById,
  deletePet,
} from "../../api/petApi";

export default function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const loadPet = async () => {
    try {
      setLoading(true);

      const data =
        await getPetById(id);

      setPet(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load pet information."
      );
    } finally {
      setLoading(false);
    }
  };
  
    loadPet();
  }, [id]);


  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete this pet?"
    );

    if (!confirmed) return;

    try {
      await deletePet(id);

      navigate("/pets");
    } catch (err) {
      console.error(err);

      alert(
        "Unable to delete pet."
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center">
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl">
          {error}
        </div>
      </div>
    );
  }

  if (!pet) return null;

  const appointments =
    pet.appointments || [];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        <Link
          to="/pets"
          className="
            inline-flex items-center gap-2
            text-slate-600 hover:text-slate-900
            mb-6
          "
        >
          <ArrowLeft size={18} />
          Back to Pets
        </Link>

        {/* PET CARD */}

        <div
          className="
            bg-white
            rounded-3xl
            shadow-sm
            border border-slate-100
            overflow-hidden
          "
        >
          <div className="grid lg:grid-cols-3">

            <div className="h-80 lg:h-full">
              <img
                src={
                  pet.imageUrl ||
                  "/images/pet-placeholder.jpg"
                }
                alt={pet.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-2 p-8">

              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                <div>
                  <h1 className="text-4xl font-bold">
                    {pet.name}
                  </h1>

                  <p className="text-slate-500 mt-2">
                    {pet.type} • {pet.breed}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">

                  <Link
                    to={`/pets/edit/${pet.id}`}
                    className="
                      inline-flex items-center gap-2
                      px-5 py-3 rounded-xl border
                    "
                  >
                    <Edit size={18} />
                    Edit
                  </Link>

                  <button
                    onClick={handleDelete}
                    className="
                      inline-flex items-center gap-2
                      px-5 py-3 rounded-xl
                      border border-red-200
                      text-red-600
                    "
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>

                  <Link
                    to="/appointments/book"
                    className="
                      inline-flex items-center gap-2
                      px-5 py-3 rounded-xl
                      bg-emerald-600
                      hover:bg-emerald-700
                      text-white
                    "
                  >
                    <CalendarPlus size={18} />
                    Book Appointment
                  </Link>

                </div>
              </div>

              {/* STATS */}

              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">

                <div className="bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <PawPrint size={18} />
                    Type
                  </div>

                  <p className="font-semibold">
                    {pet.type}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Heart size={18} />
                    Gender
                  </div>

                  <p className="font-semibold">
                    {pet.gender}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Calendar size={18} />
                    Age
                  </div>

                  <p className="font-semibold">
                    {pet.age} Years
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Weight size={18} />
                    Weight
                  </div>

                  <p className="font-semibold">
                    {pet.weight} Kg
                  </p>
                </div>

              </div>

              {/* NOTES */}

              <div className="mt-8">

                <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
                  <FileText size={20} />
                  Medical Notes
                </h2>

                <div className="bg-slate-50 rounded-2xl p-5">
                  <p className="text-slate-600 leading-relaxed">
                    {pet.notes ||
                      "No notes available."}
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* APPOINTMENTS */}

        <div
          className="
            bg-white
            rounded-3xl
            shadow-sm
            border border-slate-100
            mt-8
            overflow-hidden
          "
        >
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">
              Appointment History
            </h2>
          </div>

          {appointments.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No appointments found.
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-4 text-left">
                      Date
                    </th>

                    <th className="p-4 text-left">
                      Service
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {appointments.map(
                    (appointment) => (
                      <tr
                        key={appointment.id}
                        className="border-t"
                      >
                        <td className="p-4">
                          {appointment.date}
                        </td>

                        <td className="p-4">
                          {appointment.service}
                        </td>

                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                            {
                              appointment.status
                            }
                          </span>
                        </td>
                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}