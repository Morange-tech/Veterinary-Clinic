import {Bell, Check, CheckCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "../../api/notificationApi";

export default function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const data =
        await getNotifications();

      setNotifications(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRead = async (id) => {
    try {
      await markNotificationAsRead(id);

      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                isRead: true,
              }
            : item
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleReadAll = async () => {
    try {
      await markAllNotificationsAsRead();

      setNotifications((prev) =>
        prev.map((item) => ({
          ...item,
          isRead: true,
        }))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount =
    notifications.filter(
      (n) => !n.isRead
    ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              Notifications
            </h1>

            <p className="text-slate-500 mt-2">
              Stay updated with your
              appointments and pets.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleReadAll}
              className="
                inline-flex items-center gap-2
                bg-emerald-600
                hover:bg-emerald-700
                text-white
                px-5 py-3
                rounded-xl
              "
            >
              <CheckCheck size={18} />
              Mark All Read
            </button>
          )}

        </div>

        {/* ERROR */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 mb-6">
            {error}
          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3, 4].map(
              (item) => (
                <div
                  key={item}
                  className="
                    h-24
                    bg-white
                    rounded-2xl
                    animate-pulse
                  "
                />
              )
            )}
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          notifications.length === 0 && (
            <div
              className="
                bg-white
                rounded-3xl
                p-14
                text-center
                border
              "
            >
              <Bell
                size={60}
                className="mx-auto text-slate-300"
              />

              <h3 className="text-2xl font-bold mt-4">
                No Notifications
              </h3>

              <p className="text-slate-500 mt-2">
                You're all caught up.
              </p>
            </div>
          )}

        {/* LIST */}

        <div className="space-y-4">

          {notifications.map(
            (notification) => (
              <div
                key={notification.id}
                className={`
                  bg-white
                  rounded-3xl
                  p-5
                  border
                  transition

                  ${
                    notification.isRead
                      ? "border-slate-100"
                      : "border-emerald-200 bg-emerald-50"
                  }
                `}
              >
                <div className="flex justify-between gap-4">

                  <div>
                    <h3 className="font-semibold">
                      {
                        notification.title
                      }
                    </h3>

                    <p className="text-slate-600 mt-2">
                      {
                        notification.message
                      }
                    </p>

                    <p className="text-sm text-slate-400 mt-3">
                      {
                        new Date(
                          notification.CreatedAt).toLocaleDateString()
                      }
                    </p>
                  </div>

                  {!notification.isRead && (
                    <button
                      onClick={() =>
                        handleRead(
                          notification.id
                        )
                      }
                      className="
                        h-fit
                        inline-flex
                        items-center
                        gap-2
                        bg-emerald-600
                        hover:bg-emerald-700
                        text-white
                        px-4 py-2
                        rounded-xl
                      "
                    >
                      <Check size={16} />
                    </button>
                  )}

                </div>
              </div>
            )
          )}

        </div>

      </div>
    </div>
  );
}