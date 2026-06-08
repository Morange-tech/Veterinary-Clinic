import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import ClinicCard from "../../components/vets/ClinicCard";
import { getClinics } from "../../api/vetApi";

export default function FindVet() {
  const [clinics, setClinics] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    const loadClinics = async () => {
      try {
        const data =
          await getClinics();

        setClinics(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadClinics();
  }, []);

  const filteredClinics =
    clinics.filter((clinic) =>
      clinic.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">
            Find A Veterinarian
          </h1>

          <p className="text-slate-500 mt-4">
            Choose a clinic and book
            an appointment with a
            qualified veterinarian.
          </p>
        </div>

        <div className="relative max-w-xl mx-auto mb-10">

          <Search
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            type="text"
            placeholder="Search clinic..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
              w-full
              pl-12
              pr-4
              py-4
              rounded-2xl
              border
            "
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredClinics.map(
            (clinic) => (
              <ClinicCard
                key={clinic.id}
                clinic={clinic}
              />
            )
          )}

        </div>

      </div>

    </div>
  );
}