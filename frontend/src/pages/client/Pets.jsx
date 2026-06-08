import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  PawPrint,
  Dog,
  Cat,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import { getPets } from "../../api/petApi";

export default function Pets() {
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPets();
  }, []);

  const loadPets = async () => {
    try {
      setLoading(true);

      const data = await getPets();

      setPets(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load pets. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredPets = useMemo(() => {
    return pets.filter(
      (pet) =>
        pet.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        pet.breed
          ?.toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [pets, search]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              My Pets
            </h1>

            <p className="text-slate-500 mt-2">
              Manage your pets and their medical information.
            </p>
          </div>

          <Link
            to="/pets/add"
            className="
              inline-flex items-center gap-2
              bg-emerald-600 hover:bg-emerald-700
              text-white px-5 py-3 rounded-xl
              font-medium transition
            "
          >
            <Plus size={18} />
            Add Pet
          </Link>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 mb-8">
          <div className="relative">
            <Search
              size={18}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2 text-slate-400
              "
            />

            <input
              type="text"
              placeholder="Search pets..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
                w-full pl-11 pr-4 py-3
                rounded-xl border border-slate-200
                focus:outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 mb-8">
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl h-96 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading &&
          filteredPets.length === 0 && (
            <div className="bg-white rounded-3xl p-14 text-center border border-slate-100 shadow-sm">
              <PawPrint
                size={60}
                className="mx-auto text-slate-300"
              />

              <h3 className="text-2xl font-bold mt-5">
                No Pets Found
              </h3>

              <p className="text-slate-500 mt-2">
                Add your first pet to start booking
                appointments.
              </p>

              <Link
                to="/pets/add"
                className="
                  inline-flex items-center gap-2
                  mt-6 bg-emerald-600
                  hover:bg-emerald-700
                  text-white px-5 py-3 rounded-xl
                "
              >
                <Plus size={18} />
                Add Pet
              </Link>
            </div>
          )}

        {/* PET GRID */}
        {!loading &&
          filteredPets.length > 0 && (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPets.map((pet) => (
                <div
                  key={pet.id}
                  className="
                    bg-white rounded-3xl
                    overflow-hidden
                    border border-slate-100
                    shadow-sm
                    hover:shadow-xl
                    transition
                  "
                >
                  {/* IMAGE */}
                  <div className="h-52 overflow-hidden bg-slate-100">
                    <img
                      src={
                        pet.image ||
                        "https://via.placeholder.com/600x400"
                      }
                      alt={pet.name}
                      className="
                        w-full h-full object-cover
                        hover:scale-105 transition
                      "
                    />
                  </div>

                  {/* BODY */}
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">
                        {pet.name}
                      </h3>

                      {pet.type === "Dog" ? (
                        <Dog
                          size={22}
                          className="text-emerald-600"
                        />
                      ) : (
                        <Cat
                          size={22}
                          className="text-emerald-600"
                        />
                      )}
                    </div>

                    <p className="text-slate-500 mt-1">
                      {pet.breed}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-5">
                      <div className="bg-slate-50 rounded-xl p-3">
                        <p className="text-xs text-slate-500">
                          Age
                        </p>

                        <p className="font-semibold">
                          {pet.age} Years
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3">
                        <p className="text-xs text-slate-500">
                          Weight
                        </p>

                        <p className="font-semibold">
                          {pet.weight} Kg
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/pets/${pet.id}`}
                      className="
                        mt-6 flex items-center
                        justify-center gap-2
                        bg-slate-900 hover:bg-black
                        text-white rounded-xl py-3
                        transition
                      "
                    >
                      View Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}