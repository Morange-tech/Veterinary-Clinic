import { Bell, CheckCircle, CalendarClock, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { getNotifications } from "../../../api/notificationApi";
import { Link } from "react-router-dom";

export default function RecentNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  
  const loadNotifications = async () => {
  try {
    const data =
      await getNotifications();

    setNotifications(
      Array.isArray(data)
        ? data.slice(0, 5)
        : []
    );
  } catch (error) {
    console.error(error);
    setNotifications([]);
  } finally {
    setLoading(false);
  }
};
  loadNotifications();
}, []);


 /*  const getNotificationStyle = (type) => {
    switch (type) {
      case "success":
        return {
          icon: <CheckCircle size={20} />,
          bg: "bg-green-100",
          text: "text-green-600",
        };

      case "reminder":
        return {
          icon: <CalendarClock size={20} />,
          bg: "bg-blue-100",
          text: "text-blue-600",
        };

      default:
        return {
          icon: <AlertCircle size={20} />,
          bg: "bg-orange-100",
          text: "text-orange-600",
        };
    }
  }; */

  if (loading) {
  return (
    <div className="flex justify-center py-20">
      <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Recent Notifications
        </h2>

        <Bell className="text-green-600" size={24} />
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="
              flex items-start gap-3
              p-4 rounded-xl
              bg-emerald-50
              border border-emerald-100
            "
          >
            <Bell
              size={18}
              className="text-emerald-600 mt-1"
            />

            <div>
              <p className="font-medium">
                {notification.message}
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {new Date(
                  notification.CreatedAt
                ).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
        {/* {notifications.map((notification) => {
          const style = getNotificationStyle(notification.type);

          return (
            <div
              key={notification.id}
              className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition"
            >
              <div
                className={`${style.bg} ${style.text} p-3 rounded-xl`}
              >
                {style.icon}
              </div>

              <div className="flex-1">
                <p className="font-medium text-gray-800">
                  {notification.message}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {notification.date}
                </p>
              </div>
            </div>
          );
        })} */}

        {notifications.length === 0 && (
          <p className="text-slate-500">
            No recent notifications.
          </p>
        )}
      </div>

      <Link to="/notifications">
        <button className="mt-5 text-green-600 hover:text-green-700 font-medium">
          View All Notifications →
        </button>
      </Link>
    </div>
  );
}