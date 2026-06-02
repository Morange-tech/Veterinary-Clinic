import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const ServiceCard = ({ service }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center"
      >
        <h3 className="font-semibold text-xl">
          {service.name}
        </h3>

        {open ? (
          <Minus className="text-emerald-500" />
        ) : (
          <Plus className="text-emerald-500" />
        )}
      </button>

      <p className="text-sm text-gray-500 mt-2">
        {service.categories.join(", ")}
      </p>

      {open && (
        <div className="mt-5 border-t pt-4">
          <p className="text-gray-600">
            {service.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;