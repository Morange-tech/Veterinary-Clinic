import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PawPrint,
  Save,
  ArrowLeft,
} from "lucide-react";

import { createPet } from "../../api/petApi";

export default function AddPet() {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      type: "",
      breed: "",
      age: "",
      weight: "",
      gender: "",
      color: "",
      notes: "",
    });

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
      setLoading(true);
      setError("");

      await createPet(formData);

      navigate("/pets");
    } catch (err) {
      console.error(err);

      setError(
        "Unable to save pet. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* HEADER */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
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
            Add New Pet
          </h1>

          <p className="text-slate-500 mt-2">
            Register your pet for appointments,
            treatments and medical records.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8">

          {/* ERROR */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* BASIC INFO */}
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
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                />

                <select
                  required
                  value={formData.type}
                  onChange={(e) =>
                    handleChange(
                      "type",
                      e.target.value
                    )
                  }
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                >
                  <option value="">
                    Select Pet Type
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
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                />

                <select
                  value={formData.gender}
                  onChange={(e) =>
                    handleChange(
                      "gender",
                      e.target.value
                    )
                  }
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                >
                  <option value="">
                    Select Gender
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
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                />

                <input
                  type="number"
                  placeholder="Weight (kg)"
                  value={formData.weight}
                  onChange={(e) =>
                    handleChange(
                      "weight",
                      e.target.value
                    )
                  }
                  className="
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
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
                    border border-slate-200
                    rounded-xl px-4 py-3
                    focus:ring-2
                    focus:ring-emerald-500
                    outline-none
                  "
                />
              </div>
            </div>

            {/* NOTES */}
            <div>
              <h2 className="font-semibold text-lg mb-4">
                Additional Notes
              </h2>

              <textarea
                rows={5}
                placeholder="Medical history, allergies, special conditions..."
                value={formData.notes}
                onChange={(e) =>
                  handleChange(
                    "notes",
                    e.target.value
                  )
                }
                className="
                  w-full
                  border border-slate-200
                  rounded-2xl
                  p-4
                  resize-none
                  focus:ring-2
                  focus:ring-emerald-500
                  outline-none
                "
              />
            </div>

            {/* ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-end border-t pt-6">

              <button
                type="button"
                onClick={() =>
                  navigate("/pets")
                }
                className="
                  px-6 py-3
                  rounded-xl
                  border
                  hover:bg-slate-50
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="
                  inline-flex items-center justify-center gap-2
                  px-6 py-3
                  rounded-xl
                  bg-emerald-600
                  hover:bg-emerald-700
                  text-white
                  transition
                  disabled:opacity-50
                "
              >
                <Save size={18} />

                {loading
                  ? "Saving..."
                  : "Save Pet"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}