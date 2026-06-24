import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import VeterinarianStats from "../../components/clinic/veterinarians/VeterinarianStats";

import VeterinarianFilters from "../../components/clinic/veterinarians/VeterinarianFilters";

import VeterinarianCard from "../../components/clinic/veterinarians/VeterinarianCard";

import { getVeterinarians, } from "../../api/clinic/veterinarianApi";
import VeterinarianFormModal from "../../components/clinic/veterinarians/VeterinarianFormModal";

export default function Veterinarians() {
  const [vets, setVets] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVet, setSelectedVet] = useState(null);

  useEffect(() => {
    loadVeterinarians();
  }, []);

  const loadVeterinarians =
    async () => {
      try {
        const data =
          await getVeterinarians();

        setVets(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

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
const handleCreate =
(data) => {
  console.log(data);

  setIsModalOpen(false);
};

const handleEdit =
(vet) => {
  setSelectedVet(vet);

  setIsModalOpen(true);
};

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Veterinarians
        </h1>

        <p className="text-slate-500 mt-2">
          Manage clinic staff
        </p>
      </div>

           
      <div className="space-y-6">
        <VeterinarianStats
          vets={vets}
        />
        <div className="flex justify-end">
        <button
          onClick={() => {
          setSelectedVet(null);
          setIsModalOpen(true);
          }}
          className=" bg-emerald-600 text-white px-5 py-3 rounded-xl "
        >
         Add Veterinarian
        </button>
      </div> 
        <VeterinarianFilters
          search={search}
          setSearch={setSearch}
        />

        <div
          className="
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
        >
          {filtered.map((vet) => (
            <VeterinarianCard
              veterinarian={vet}
              onEdit={handleEdit}
              onDelete={() => {}}
            />
          ))}
        </div>
        <VeterinarianFormModal
          isOpen={isModalOpen}
          onClose={() =>
            setIsModalOpen(false)
          }
          onSubmit={handleCreate}
          veterinarian={selectedVet}
        />
      </div>
    </DashboardLayout>
  );
}