import {
  Building2,
  Users,
  Package,
  BarChart3,
  Plus,
} from "lucide-react";
export default function QuickActions() {
  const actions = [
    {
      icon: Building2,
      title: "Add Veterinary Center",
      description: "Register a new veterinary center in the system.",
      buttonText: "Add Center",
      iconBg: "bg-teal-100",
      iconColor: "text-teal-700",
      buttonColor: "bg-teal-600 hover:bg-teal-700 focus-visible:ring-teal-500",
    },
    {
      icon: Users,
      title: "Add Manager",
      description: "Add a new manager for a veterinary center.",
      buttonText: "Add Manager",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
      buttonColor: "bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500",
    },
    {
      icon: Package,
      title: "Add Product",
      description: "Add a new product to the inventory.",
      buttonText: "Add Product",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-700",
      buttonColor: "bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-500",
    },
    {
      icon: BarChart3,
      title: "View Reports",
      description: "Generate and view system reports.",
      buttonText: "View Reports",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-700",
      buttonColor: "bg-purple-600 hover:bg-purple-700 focus-visible:ring-purple-500",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <div key={index} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
            <div className={`flex items-center justify-center w-12 h-12 rounded-2xl mb-4 ${action.iconBg}`}>
              <Icon className={`${action.iconColor} w-6 h-6`} strokeWidth={2} />
            </div>
            <h3 className="font-bold text-slate-900 mb-1 tracking-tight">{action.title}</h3>
            <p className="text-sm text-slate-500 mb-5">{action.description}</p>
            <button className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white font-medium text-sm transition-all duration-300 outline-none focus-visible:ring-2 ${action.buttonColor}`}>
              <Plus size={16} strokeWidth={2} />
              {action.buttonText}
            </button>
          </div>
        );
      })}
    </div>
  );
}
