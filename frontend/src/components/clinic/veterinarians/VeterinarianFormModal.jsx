import { useState, useEffect } from "react";

export default function VeterinarianFormModal({
  isOpen,
  onClose,
  onSubmit,
  veterinarian,
}) {
  const [form, setForm] =
    useState({
      first_name: "",
      last_name: "",
      specialty: "",
      years_experience: "",
      phone: "",
      image_url: "",
      bio: "",
      is_available: true,
    });

  useEffect(() => {
    if (veterinarian) {
      setForm(veterinarian);
    }
  }, [veterinarian]);

  if (!isOpen) return null;

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    onSubmit(form);
  };

  return (
    <div
      className="
      fixed inset-0
      bg-black/40
      flex
      justify-center
      items-center
      z-50
    "
    >
      <div
        className="
        bg-white
        rounded-3xl
        w-full
        max-w-3xl
        p-8
      "
      >
        <div className="flex justify-between mb-8">
          <h2 className="text-3xl font-bold">
            {veterinarian
              ? "Edit Veterinarian"
              : "Add Veterinarian"}
          </h2>

          <button
            onClick={onClose}
            className="text-xl"
          >
            ×
          </button>
        </div>

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={
                form.first_name
              }
              onChange={
                handleChange
              }
              className="border rounded-xl p-3"
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={
                form.last_name
              }
              onChange={
                handleChange
              }
              className="border rounded-xl p-3"
            />
          </div>

          <input
            type="text"
            name="specialty"
            placeholder="Specialty"
            value={
              form.specialty
            }
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="number"
              name="years_experience"
              placeholder="Years Experience"
              value={
                form.years_experience
              }
              onChange={
                handleChange
              }
              className="border rounded-xl p-3"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={
                form.phone
              }
              onChange={
                handleChange
              }
              className="border rounded-xl p-3"
            />
          </div>

          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={
              form.image_url
            }
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <textarea
            rows="4"
            name="bio"
            placeholder="Biography"
            value={form.bio}
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={
                form.is_available
              }
              onChange={() =>
                setForm({
                  ...form,
                  is_available:
                    !form.is_available,
                })
              }
            />

            <span>
              Available
            </span>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="
              px-5 py-3
              border
              rounded-xl
            "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
              px-5 py-3
              bg-emerald-600
              text-white
              rounded-xl
            "
            >
              Save Veterinarian
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}