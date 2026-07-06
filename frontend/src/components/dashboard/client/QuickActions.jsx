import { Link } from "react-router-dom";
import {
  CalendarPlus,
  PawPrint,
  ShoppingBag,
} from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Book Appointment",
      icon: CalendarPlus,
      path: "/appointments/book",
      color: "bg-emerald-500",
      description: "Schedule a visit",
    },
    {
      title: "Shop",
      icon: ShoppingBag,
      path: "/shop",
      color: "bg-violet-500",
      description: "Browse products",
    },
    {
      title: "Register Pet",
      icon: PawPrint,
      path: "/pets/add",
      color: "bg-blue-500",
      description: "Add a new pet",
    },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              to={action.path}
              className={`${action.color} group text-white rounded-3xl p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5`}
            >
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Icon size={26} />
                </div>
                <div>
                  <h3 className="font-bold">{action.title}</h3>
                  <p className="text-white/80 text-sm mt-0.5">{action.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}