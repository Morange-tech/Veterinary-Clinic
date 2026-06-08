import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  PawPrint,
  Save,
  ArrowLeft,
} from "lucide-react";

import {
  getPetById,
  updatePet,
} from "../../api/petApi";

export default function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      type: "",
      breed: "",
      gender: "",
      age: "",
      weight: "",
      color: "",
      notes: "",
    });

  useEffect(() => {
    const loadPet = async () => {
      try {
        setLoading(true);

        const pet =
          await getPetById(id);

        setFormData({
          name: pet.name || "",
          type: pet.type || "",
          breed: pet.breed || "",
          gender: pet.gender || "",
          age: pet.age || "",
          weight: pet.weight || "",
          color: pet.color || "",
          notes: pet.notes || "",
        });
      } catch (err) {
        console.error(err);

        setError(
          "Unable to load pet."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPet();
  }, [id]);

  const handleChange = (
    field,
    value
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await updatePet(
        id,
        formData
      );

      navigate(`/pets/${id}`);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to update pet."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* HEADER */}

        <button
          onClick={() =>
            navigate(`/pets/${id}`)
          }
          className="
            flex items-center gap-2
            text-slate-600 hover:text-slate-900
            mb-4
          "
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h1 className="text-3xl font-bold">
          Edit Pet
        </h1>

        <p className="text-slate-500 mt-2">
          Update your pet information.
        </p>

        {/* CARD */}

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 mt-8">

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            <div>
              <div className="flex items-center gap-2 mb-5">
                <PawPrint
                  size={20}
                  className="text-emerald-600"
                />

                <h2 className="font-semibold text-lg">
                  Pet Information
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-5">

                <input
                  type="text"
                  required
                  placeholder="Pet Name"
                  value={formData.name}
                  onChange={(e) =>
                    handleChange(
                      "name",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                />

                <select
                  value={formData.type}
                  onChange={(e) =>
                    handleChange(
                      "type",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                >
                  <option value="">
                    Select Type
                  </option>

                  <option value="Dog">
                    Dog
                  </option>

                  <option value="Cat">
                    Cat
                  </option>

                  <option value="Rabbit">
                    Rabbit
                  </option>

                  <option value="Bird">
                    Bird
                  </option>
                </select>

                <input
                  type="text"
                  placeholder="Breed"
                  value={formData.breed}
                  onChange={(e) =>
                    handleChange(
                      "breed",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                />

                <select
                  value={formData.gender}
                  onChange={(e) =>
                    handleChange(
                      "gender",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                >
                  <option value="">
                    Gender
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>
                </select>

                <input
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={(e) =>
                    handleChange(
                      "age",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                />

                <input
                  type="number"
                  placeholder="Weight"
                  value={formData.weight}
                  onChange={(e) =>
                    handleChange(
                      "weight",
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-3"
                />

                <input
                  type="text"
                  placeholder="Color"
                  value={formData.color}
                  onChange={(e) =>
                    handleChange(
                      "color",
                      e.target.value
                    )
                  }
                  className="
                    md:col-span-2
                    border rounded-xl
                    px-4 py-3
                  "
                />

              </div>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-4">
                Medical Notes
              </h2>

              <textarea
                rows={5}
                value={formData.notes}
                onChange={(e) =>
                  handleChange(
                    "notes",
                    e.target.value
                  )
                }
                className="
                  w-full border
                  rounded-2xl p-4
                  resize-none
                "
              />
            </div>

            <div className="flex justify-end gap-3 border-t pt-6">

              <button
                type="button"
                onClick={() =>
                  navigate(`/pets/${id}`)
                }
                className="
                  px-6 py-3
                  rounded-xl
                  border
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="
                  inline-flex items-center gap-2
                  px-6 py-3
                  rounded-xl
                  bg-emerald-600
                  hover:bg-emerald-700
                  text-white
                "
              >
                <Save size={18} />

                {saving
                  ? "Updating..."
                  : "Update Pet"}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}