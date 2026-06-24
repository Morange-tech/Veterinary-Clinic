import { useState } from "react";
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
      buttonColor: "bg-emerald-600 hover:bg-emerald-700",
    },
    {
      icon: Users,
      title: "Add Manager",
      description: "Add a new manager for a veterinary center.",
      buttonText: "Add Manager",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: Package,
      title: "Add Product",
      description: "Add a new product to the inventory.",
      buttonText: "Add Product",
      buttonColor: "bg-amber-600 hover:bg-amber-700",
    },
    {
      icon: BarChart3,
      title: "View Reports",
      description: "Generate and view system reports.",
      buttonText: "View Reports",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gray-100 mb-4">
              <Icon className="text-gray-700 w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{action.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{action.description}</p>
            <button className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white font-medium text-sm transition-all duration-300 ${action.buttonColor}`}>
              <Plus size={16} />
              {action.buttonText}
            </button>
          </div>
        );
      })}
    </div>
  );
}
