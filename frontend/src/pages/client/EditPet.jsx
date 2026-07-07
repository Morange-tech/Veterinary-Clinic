import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PawPrint, Save, ArrowLeft, Image as ImageIcon, X } from "lucide-react";
import { getPetById, updatePet } from "../../api/petApi";

export default function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  
  const [formData, setFormData] = useState({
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
    const loadPetData = async () => {
      try {
        setLoading(true);
        const p = await getPetById(id);
        if (p) {
          setFormData({
            name: p.name || "",
            type: p.type || "",
            breed: p.breed || "",
            gender: p.gender || "",
            age: p.age || "",
            weight: p.weight || "",
            color: p.color || "",
            notes: p.notes || "",
          });
          if (p.image) {
            setImagePreview(p.image);
          }
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load pet data.");
      } finally {
        setLoading(false);
      }
    };

    loadPetData();
  }, [id]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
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
    setSaving(true);
    setError("");

    const d = new FormData();
    d.append("_method", "PUT"); // Tells Laravel to treat this POST request as a PUT request

    // Append every value explicitly to guarantee alignment
    d.append("name", formData.name);
    d.append("type", formData.type); // Change to "species" or "pet_type" if your backend requires it
    d.append("breed", formData.breed || "");
    d.append("gender", formData.gender || "");
    d.append("color", formData.color || "");
    d.append("notes", formData.notes || ""); // Explicitly appends your text notes column

    if (formData.age !== "") d.append("age", Number(formData.age));
    if (formData.weight !== "") d.append("weight", Number(formData.weight));
    if (imageFile) d.append("image", imageFile);

    await updatePet(id, d);
    navigate(`/pets/${id}`);
  } catch (err) {
    setError(err.response?.data?.message || err.message || "Unable to update pet.");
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

  const inputClass = "border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 w-full";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:py-8">
      <div className="max-w-4xl mx-auto">
        
        {/* BACK LINK */}
        <div className="mb-6">
          <Link
            to="/pets"
            className="group inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-300"
          >
            <ArrowLeft 
              size={16} 
              className="transform group-hover:-translate-x-1 transition-transform duration-300 ease-out" 
            />
            <span>Back to Inventory</span>
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          Edit Pet: {formData.name}
        </h1>
        <p className="text-slate-500 mt-2">
          Update your pet information.
        </p>

        {/* CARD CONTAINER */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 mt-8">
          
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* AVATAR FIELD */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Pet Photo
              </label>
              
              {imagePreview ? (
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover" 
                  />
                  <button 
                    type="button" 
                    onClick={removeImage} 
                    className="absolute top-2 right-2 bg-rose-500 text-white p-1.5 rounded-xl shadow opacity-90 hover:opacity-100 transition"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-40 h-40 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-emerald-500 hover:bg-slate-50/50 transition group">
                  <ImageIcon 
                    size={28} 
                    className="text-slate-400 group-hover:text-emerald-500 mb-2 transition" 
                  />
                  <p className="text-xs font-medium text-slate-500 group-hover:text-emerald-600 transition">
                    Upload Photo
                  </p>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange} 
                    className="hidden" 
                  />
                </label>
              )}
            </div>

            {/* DETAILS MATRIX FIELDS */}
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
                  className={inputClass} 
                />

                <select 
                  required 
                  value={formData.type} 
                  onChange={(e) => handleChange("type", e.target.value)} 
                  className={inputClass}
                >
                  <option value="">Select Type</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Bird">Bird</option>
                </select>

                <input 
                  type="text" 
                  placeholder="Breed" 
                  value={formData.breed} 
                  onChange={(e) => handleChange("breed", e.target.value)} 
                  className={inputClass} 
                />

                <select 
                  value={formData.gender} 
                  onChange={(e) => handleChange("gender", e.target.value)} 
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>

                <input 
                  type="number" 
                  min="0" 
                  placeholder="Age" 
                  value={formData.age} 
                  onChange={(e) => handleChange("age", e.target.value)} 
                  className={inputClass} 
                />

                <input 
                  type="number" 
                  min="0" 
                  step="0.01" 
                  placeholder="Weight (kg)" 
                  value={formData.weight} 
                  onChange={(e) => handleChange("weight", e.target.value)} 
                  className={inputClass} 
                />

                <input 
                  type="text" 
                  placeholder="Color" 
                  value={formData.color} 
                  onChange={(e) => handleChange("color", e.target.value)} 
                  className={`${inputClass} md:col-span-2`} 
                />
              </div>
            </div>

            {/* TEXTAREA NOTES CONTAINER */}
            <div>
              <h2 className="font-semibold text-lg mb-4 text-slate-800">
                Medical Notes
              </h2>
              <textarea 
                rows={4} 
                value={formData.notes} 
                onChange={(e) => handleChange("notes", e.target.value)} 
                className="w-full border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 resize-none" 
                placeholder="Allergies, chronic issues, or behavioral advice..." 
              />
            </div>

                        {/* FOOTER ACTIONS GROUP */}
            <div className="flex justify-end gap-3 border-t pt-6">
              <button 
                type="button" 
                onClick={() => navigate(`/pets/${id}`)} 
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition"
              >
                Cancel
              </button>

              <button 
                type="submit" 
                disabled={saving} 
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-6 py-3 rounded-xl font-semibold shadow transition duration-150 cursor-pointer"
              >
                <Save size={18} />
                {saving ? "Updating..." : "Update Pet Record"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
