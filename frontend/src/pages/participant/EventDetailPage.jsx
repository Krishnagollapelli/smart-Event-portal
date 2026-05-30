// EventDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  formatDate,
  formatDateTime,
  formatCurrency,
} from "../../utils/formatters";

const categoryGradients = {
  Workshop: "from-blue-500 to-indigo-600",
  Seminar: "from-purple-500 to-pink-600",
  Webinar: "from-green-500 to-teal-600",
  Hackathon: "from-red-500 to-orange-600",
  Competition: "from-yellow-500 to-amber-600",
  Conference: "from-sky-500 to-blue-600",
  Meetup: "from-emerald-500 to-green-600",
  Other: "from-slate-500 to-slate-600",
};

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);

  useEffect(() => {
    fetchEvent();
    if (user) checkRegistration();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/events/${id}`);
      setEvent(res.data.event);
    } catch {
      toast.error("Event not found.");
      navigate("/events");
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {
    try {
      const res = await api.get("/registrations/my");
      const found = res.data.registrations?.find(
        (r) => r.event?._id === id && r.status !== "cancelled",
      );
      setAlreadyRegistered(!!found);
    } catch {}
  };

  const handleRegister = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setRegistering(true);
    try {
      await api.post("/registrations", { eventId: id });
      toast.success("Registration successful! Check your tickets.");
      setAlreadyRegistered(true);
      fetchEvent();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed.");
    } finally {
      setRegistering(false);
    }
  };

  if (loading)
    return (
      <>
        <Navbar />
        <LoadingSpinner fullPage={false} />
      </>
    );
  if (!event) return null;

  const isFull = event.registeredCount >= event.capacity;
  const isPast = new Date(event.date) < new Date();
  const gradient = categoryGradients[event.category] || categoryGradients.Other;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      {/* Banner */}
      <div className={`h-56 md:h-72 bg-gradient-to-br ${gradient} relative`}>
        {event.banner && (
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover absolute inset-0"
          />
        )}
        <div className="absolute inset-0 bg-black/30 flex items-end">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 w-full">
            <span className="badge-blue mb-2 inline-block">
              {event.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-display font-bold text-white">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 dark:text-white mb-3">
                About this Event
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                {event.description}
              </p>
            </div>
            {event.tags?.length > 0 && (
              <div className="card p-6">
                <h2 className="font-semibold text-slate-900 dark:text-white mb-3">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((t) => (
                    <span key={t} className="badge-blue">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Registration card */}
            <div className="card p-5">
              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-slate-700 dark:text-slate-300">
                    {formatDateTime(event.date)}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                  </svg>
                  <span className="text-slate-700 dark:text-slate-300">
                    {event.venue}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-slate-700 dark:text-slate-300">
                    {event.registeredCount} / {event.capacity} registered
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-semibold text-primary-600 dark:text-primary-400">
                    {formatCurrency(event.fee)}
                  </span>
                </div>
              </div>

              {/* Capacity bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Capacity</span>
                  <span>
                    {Math.round((event.registeredCount / event.capacity) * 100)}
                    % full
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all ${isFull ? "bg-red-500" : "bg-primary-600"}`}
                    style={{
                      width: `${Math.min(100, (event.registeredCount / event.capacity) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {alreadyRegistered ? (
                <div className="text-center py-2">
                  <span className="badge-green text-sm">
                    ✓ You're registered
                  </span>
                  <p className="text-xs text-slate-400 mt-1">
                    Check your tickets dashboard
                  </p>
                </div>
              ) : isFull ? (
                <button
                  disabled
                  className="btn-danger w-full opacity-60 cursor-not-allowed"
                >
                  Event Full
                </button>
              ) : isPast ? (
                <button
                  disabled
                  className="btn-secondary w-full opacity-60 cursor-not-allowed"
                >
                  Event Ended
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="btn-primary w-full"
                >
                  {registering
                    ? "Registering..."
                    : `Register ${event.fee > 0 ? `— ${formatCurrency(event.fee)}` : "— Free"}`}
                </button>
              )}
            </div>

            {/* Organizer */}
            {event.organizer && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  Organized by
                </h3>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                    {event.organizer.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                      {event.organizer.name}
                    </p>
                    {event.organizer.organization && (
                      <p className="text-xs text-slate-400">
                        {event.organizer.organization}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
