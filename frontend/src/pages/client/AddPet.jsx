import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PawPrint, Save, ArrowLeft, Image as ImageIcon, X } from "lucide-react";
import { createPet } from "../../api/petApi";

export default function AddPet() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null); 
  const [imagePreview, setImagePreview] = useState(""); 

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    breed: "",
    age: "",
    weight: "",
    gender: "",
    color: "",
    notes: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0]; // Correction ici : lecture du premier fichier [0]
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const uploadData = new FormData();
      
      uploadData.append("name", formData.name);
      uploadData.append("type", formData.type);
      uploadData.append("breed", formData.breed);
      uploadData.append("gender", formData.gender);
      uploadData.append("color", formData.color);
      uploadData.append("notes", formData.notes);
      
      if (formData.age !== "") uploadData.append("age", Number(formData.age));
      if (formData.weight !== "") uploadData.append("weight", Number(formData.weight));

      if (imageFile) {
        uploadData.append("image", imageFile);
      }

      await createPet(uploadData);
      navigate("/pets");
    } catch (err) {
      console.error(err);
      const apiMessage = err.response?.data?.message || err.message;
      setError(apiMessage || "Unable to save pet. Please try again.");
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
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="text-3xl font-bold text-slate-900">
            Add New Pet
          </h1>

          <p className="text-slate-500 mt-2">
            Register your pet for appointments, treatments and medical records.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8">

          {/* ERROR DISPLAY */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* DIRECT IMAGE FIELD */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Pet Photo
              </label>
              
              {imagePreview ? (
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
                  <img src={imagePreview} alt="Pet Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-rose-500 text-white p-1.5 rounded-xl opacity-90 hover:opacity-100 transition shadow"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-40 h-40 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-emerald-500 hover:bg-slate-50/50 transition duration-200 group">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-2">
                    <ImageIcon size={28} className="text-slate-400 group-hover:text-emerald-500 transition mb-2" />
                    <p className="text-xs font-medium text-slate-500 group-hover:text-emerald-600 transition">
                      Upload Image
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* BASIC INFO */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <PawPrint size={20} className="text-emerald-600" />
                <h2 className="font-semibold text-lg text-slate-800">
                  Pet Information
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Pet Name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                />

                <select
                  required
                  value={formData.type}
                  onChange={(e) => handleChange("type", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                >
                  <option value="">Select Pet Type</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Bird">Bird</option>
                </select>

                <input
                  type="text"
                  placeholder="Breed (e.g. German Shepard)"
                  value={formData.breed}
                  onChange={(e) => handleChange("breed", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                />

                <select
                  value={formData.gender}
                  onChange={(e) => handleChange("gender", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>

                <input
                  type="number"
                  min="0"
                  placeholder="Age (Years)"
                  value={formData.age}
                  onChange={(e) => handleChange("age", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                />

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Weight (kg)"
                  value={formData.weight}
                  onChange={(e) => handleChange("weight", e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                />

                <input
                  type="text"
                  placeholder="Color"
                  value={formData.color}
                  onChange={(e) => handleChange("color", e.target.value)}
                  className="md:col-span-2 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full"
                />

                <textarea
                  placeholder="Medical history notes, allergies, or behaviors..."
                  value={formData.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  rows="4"
                  className="md:col-span-2 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-700 w-full resize-none"
                />
              </div>
            </div>

            {/* FORM SUBMISSION */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition duration-200 cursor-pointer"
              >
                <Save size={18} />
                {loading ? "Saving Pet..." : "Save Pet Record"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
