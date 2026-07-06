import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import VeterinarianStats from "../../components/clinic/veterinarians/VeterinarianStats";

import VeterinarianFilters from "../../components/clinic/veterinarians/VeterinarianFilters";

import VeterinarianCard from "../../components/clinic/veterinarians/VeterinarianCard";

import {
  getVeterinarians,
  createVeterinarian,
  updateVeterinarian,
  deleteVeterinarian,
} from "../../api/clinic/veterinarianApi";
import VeterinarianFormModal from "../../components/clinic/veterinarians/VeterinarianFormModal";

export default function Veterinarians() {
  const [vets, setVets] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVet, setSelectedVet] = useState(null);

  const fetchVeterinarians = async () => {
    try {
      const data = await getVeterinarians();
      setVets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVeterinarians();
  }, []);

  const filtered =
    vets.filter((vet) =>
      `${vet.first_name} ${vet.last_name}`
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div
          className="
          w-10 h-10
          border-4
          border-emerald-500
          border-t-transparent
          rounded-full
          animate-spin
        "
        />
      </div>
    );
  }
const handleCreate = async (data) => {
  try {
    if (selectedVet) {
      await updateVeterinarian(selectedVet.id, data);
    } else {
      await createVeterinarian(data);
    }
    setIsModalOpen(false);
    await fetchVeterinarians();
  } catch (error) {
    console.error(error);
  }
};

const handleEdit = (vet) => {
  setSelectedVet(vet);

  setIsModalOpen(true);
};

const handleDelete = async (id) => {
  try {
    await deleteVeterinarian(id);
    await fetchVeterinarians();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Veterinarians</h1>
          <p className="text-slate-500 mt-1">Manage clinic staff</p>
        </div>

        <button
          onClick={() => {
            setSelectedVet(null);
            setIsModalOpen(true);
          }}
          className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <span>+</span>
          Add Veterinarian
        </button>
      </div>

      <div className="space-y-6">
        <VeterinarianStats vets={vets} />

        <VeterinarianFilters search={search} setSearch={setSearch} />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-slate-500 font-medium text-sm">No veterinarians found</p>
              <p className="text-slate-400 text-xs mt-1">Try adjusting your search</p>
            </div>
          ) : (
            filtered.map((vet) => (
              <VeterinarianCard
                key={vet.id}
                veterinarian={vet}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        <VeterinarianFormModal
          key={selectedVet ? `vet-${selectedVet.id}` : "new-vet"}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreate}
          veterinarian={selectedVet}
        />
      </div>
    </DashboardLayout>
  );
}