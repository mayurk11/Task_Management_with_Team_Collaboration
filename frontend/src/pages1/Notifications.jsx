
import { useState } from "react";
import { getNotificationsForUI } from "../Data/DummyData";
import {
  Bell,
  Check,
  CheckCheck,
  Users,
  ClipboardList,
  FolderKanban,
  Clock
} from "lucide-react";

function Notifications({ role = "MEMBER" }) {

  // Load notifications for the actual logged-in account.
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [notifications, setNotifications] = useState(() =>
    getNotificationsForUI(currentUser?.id ?? (role === "ADMIN" ? 1 : 2))
  );

  const [activeFilter, setActiveFilter] = useState("ALL");

  // Mark one notification as read
  const markAsRead = (notificationId) => {

    setNotifications(notifications.map(notification =>
      notification.id === notificationId
        ? { ...notification, isRead: true }
        : notification
    ));

  };

  // Mark all as read
  const markAllAsRead = () => {

    setNotifications(notifications.map(notification => ({
      ...notification,
      isRead: true
    })));

  };

  // Accept or decline invitation
  const handleInvitation = (notificationId, action) => {

    setNotifications(notifications.map(notification =>
      notification.id === notificationId
        ? {
            ...notification,
            status: action,
            isRead: true
          }
        : notification
    ));

    alert(`Invitation ${action.toLowerCase()} successfully!`);

  };

  // Filter notifications by role
  const roleNotifications = notifications.filter(notification => {

    if (role === "ADMIN") {
      return notification.type !== "TASK";
    }

    return true;

  });

  // Apply selected filter
  const filteredNotifications = roleNotifications.filter(notification => {

    if (activeFilter === "UNREAD") {
      return !notification.isRead;
    }

    if (activeFilter === "READ") {
      return notification.isRead;
    }

    return true;

  });

  const unreadCount = roleNotifications.filter(
    notification => !notification.isRead
  ).length;

  const getIcon = (type) => {

    if (type === "INVITATION") {
      return <Users size={21} />;
    }

    if (type === "TASK") {
      return <ClipboardList size={21} />;
    }

    if (type === "PROJECT") {
      return <FolderKanban size={21} />;
    }

    return <Bell size={21} />;

  };

  const getIconStyle = (type) => {

    if (type === "INVITATION") {
      return "bg-purple-100 text-purple-600";
    }

    if (type === "TASK") {
      return "bg-blue-100 text-blue-600";
    }

    if (type === "PROJECT") {
      return "bg-green-100 text-green-600";
    }

    return "bg-orange-100 text-orange-600";

  };

  return (

    <div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            Notifications
          </h1>

          <p className="text-slate-500 mt-1">
            Stay updated with your workspace and project activities.
          </p>

        </div>

        <button
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="flex items-center justify-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg disabled:opacity-40"
        >
          <CheckCheck size={18} />
          Mark All as Read
        </button>

      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Total Notifications
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {roleNotifications.length}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Unread Notifications
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {unreadCount}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Read Notifications
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {roleNotifications.length - unreadCount}
          </h2>
        </div>

      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">

        {[
          { label: "All", value: "ALL" },
          { label: "Unread", value: "UNREAD" },
          { label: "Read", value: "READ" }
        ].map(filter => (

          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`px-5 py-2 rounded-lg text-sm font-medium ${
              activeFilter === filter.value
                ? "bg-blue-600 text-white"
                : "bg-white border text-slate-600 hover:bg-slate-50"
            }`}
          >
            {filter.label}
          </button>

        ))}

      </div>

      {/* Notification List */}
      <div className="bg-white border rounded-xl shadow-sm">

        {filteredNotifications.length === 0 ? (

          <div className="p-10 text-center text-slate-500">
            <Bell size={35} className="mx-auto mb-3 text-slate-300" />
            No notifications found.
          </div>

        ) : (

          filteredNotifications.map(notification => (

            <div
              key={notification.id}
              className={`p-5 border-b last:border-b-0 flex flex-col sm:flex-row gap-4 ${
                !notification.isRead ? "bg-blue-50/40" : ""
              }`}
            >

              {/* Icon */}
              <div className={`p-3 rounded-full h-fit ${getIconStyle(notification.type)}`}>
                {getIcon(notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1">

                <div className="flex items-center gap-2 flex-wrap">

                  <h3 className="font-semibold text-slate-800">
                    {notification.title}
                  </h3>

                  {!notification.isRead && (
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                  )}

                </div>

                <p className="text-sm text-slate-600 mt-1">
                  {notification.message}
                </p>

                <div className="flex items-center gap-2 text-xs text-slate-400 mt-3">
                  <Clock size={14} />
                  {notification.date}
                </div>

                {/* Invitation Actions */}
                {notification.type === "INVITATION" &&
                  notification.status === "PENDING" && (

                  <div className="flex gap-3 mt-4">

                    <button
                      onClick={() => handleInvitation(notification.id, "ACCEPTED")}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => handleInvitation(notification.id, "DECLINED")}
                      className="px-4 py-2 border border-red-500 text-red-500 rounded-lg text-sm"
                    >
                      Decline
                    </button>

                  </div>

                )}

                {notification.type === "INVITATION" &&
                  notification.status !== "PENDING" && (

                  <p className="text-sm mt-3 font-medium text-slate-600">
                    Invitation {notification.status.toLowerCase()}.
                  </p>

                )}

              </div>

              {/* Read Action */}
              {!notification.isRead && (

                <button
                  onClick={() => markAsRead(notification.id)}
                  className="flex items-center gap-2 text-blue-600 text-sm h-fit"
                >
                  <Check size={17} />
                  Mark as Read
                </button>

              )}

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Notifications;
