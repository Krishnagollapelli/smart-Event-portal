// MyEventsPage.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { formatDate, formatCurrency } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

export default function MyEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events", {
        params: { organizer: "me", limit: 50 },
      });
      setEvents(res.data.events || []);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this event? This cannot be undone.")) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success("Event deleted.");
      fetchEvents();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              My Events
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              All events you've created
            </p>
          </div>
          <Link
            to="/organizer/events/create"
            className="btn-primary flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Event
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : events.length === 0 ? (
          <div className="card p-12 text-center text-slate-400">
            <svg
              className="w-16 h-16 mx-auto mb-4 opacity-30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg mb-3">No events yet</p>
            <Link to="/organizer/events/create" className="btn-primary text-sm">
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    {[
                      "Title",
                      "Date",
                      "Venue",
                      "Capacity",
                      "Fee",
                      "Status",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {events.map((e) => {
                    const isPast = new Date(e.date) < new Date();
                    const isFull = e.registeredCount >= e.capacity;
                    return (
                      <tr
                        key={e._id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-900 dark:text-white max-w-[200px] truncate">
                            {e.title}
                          </p>
                          <span className="badge-blue text-xs">
                            {e.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {formatDate(e.date)}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400 max-w-[150px] truncate">
                          {e.venue}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {e.registeredCount}/{e.capacity}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {formatCurrency(e.fee)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={
                              isPast
                                ? "badge-yellow"
                                : isFull
                                  ? "badge-red"
                                  : "badge-green"
                            }
                          >
                            {isPast ? "Ended" : isFull ? "Full" : "Active"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/organizer/events/${e._id}/registrations`}
                              className="text-primary-600 hover:text-primary-700 text-xs font-medium"
                            >
                              Participants
                            </Link>
                            <Link
                              to={`/organizer/events/${e._id}/edit`}
                              className="text-slate-500 hover:text-slate-700 text-xs font-medium"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(e._id)}
                              className="text-red-500 hover:text-red-700 text-xs font-medium"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
