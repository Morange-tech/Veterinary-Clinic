import { Building2, Users, Package, BarChart3, Plus, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      icon: Building2,
      title: "Add Veterinary Center",
      description: "Register a new veterinary center in the system.",
      buttonText: "Add Center",
      iconBg: "bg-teal-100",
      iconColor: "text-teal-700",
      buttonColor: "bg-teal-600 hover:bg-teal-700 focus-visible:ring-teal-500",
      onClick: () => navigate("/admin/clinics?action=add"),
    },
    {
      icon: Users,
      title: "Add Manager",
      description: "Add a new manager for a veterinary center.",
      buttonText: "Add Manager",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
      buttonColor: "bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500",
      onClick: () => navigate("/admin/users?action=add"),
    },
    {
      icon: Package,
      title: "Add Product",
      description: "Add a new product to the inventory.",
      buttonText: "Add Product",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-700",
      buttonColor: "bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-500",
      onClick: () => navigate("/admin/products?action=add"),
    },
    {
      icon: BarChart3,
      title: "View Reports",
      description: "Generate and download system reports.",
      buttonText: "View Reports",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-700",
      buttonColor: "bg-purple-600 hover:bg-purple-700 focus-visible:ring-purple-500",
      onClick: () => navigate("/admin/reports"),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
          >
            <div className={`flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${action.iconBg}`}>
              <Icon className={`${action.iconColor} w-5 h-5`} strokeWidth={2} />
            </div>
            <h3 className="font-bold text-slate-900 mb-1 tracking-tight text-sm">{action.title}</h3>
            <p className="text-xs text-slate-500 mb-5 flex-1 leading-relaxed">{action.description}</p>
            <button
              onClick={action.onClick}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-sm transition-all duration-200 outline-none focus-visible:ring-2 ${action.buttonColor}`}
            >
              {action.buttonText === "View Reports" ? (
                <ArrowRight size={16} strokeWidth={2} />
              ) : (
                <Plus size={16} strokeWidth={2} />
              )}
              {action.buttonText}
            </button>
          </div>
        );
      })}
    </div>
  );
}
