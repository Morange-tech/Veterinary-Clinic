import { Link } from "react-router-dom";
import {
  CalendarPlus,
  PawPrint,
  ShoppingBag,
  Bell,
} from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Book Appointment",
      icon: CalendarPlus,
      path: "/appointments/book",
      color: "bg-green-500",
    },
    {
      title: "My Pets",
      icon: PawPrint,
      path: "/pets",
      color: "bg-blue-500",
    },
    {
      title: "Shop",
      icon: ShoppingBag,
      path: "/shop",
      color: "bg-purple-500",
    },
    {
      title: "Notifications",
      icon: Bell,
      path: "/notifications",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Quick Actions
        </h2>

        <span className="text-sm text-gray-500">
          Shortcuts
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              to={action.path}
              className={`${action.color}
                text-white
                rounded-2xl
                p-5
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-lg`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/20 p-3 rounded-xl mb-3">
                  <Icon size={28} />
                </div>

                <h3 className="font-semibold">
                  {action.title}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}