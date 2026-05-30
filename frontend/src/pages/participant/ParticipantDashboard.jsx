// ParticipantDashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatCard from "../../components/common/StatCard";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";
import Modal from "../../components/common/Modal";
import OrganizerRequestForm from "../../components/participant/OrganizerRequestForm";

export default function ParticipantDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, active: 0, checkedIn: 0 });
  const [upcoming, setUpcoming] = useState([]);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [myRequests, setMyRequests] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [regRes, reqRes] = await Promise.all([
        api.get("/registrations/my"),
        api.get("/organizer-requests/my"),
      ]);
      const regs = regRes.data.registrations || [];
      setStats({
        total: regs.length,
        active: regs.filter((r) => r.status === "active").length,
        checkedIn: regs.filter((r) => r.status === "checked_in").length,
      });
      const now = new Date();
      setUpcoming(
        regs
          .filter(
            (r) =>
              r.event &&
              new Date(r.event.date) >= now &&
              r.status !== "cancelled",
          )
          .slice(0, 3),
      );
      setMyRequests(reqRes.data.requests || []);
    } catch {}
  };

  const pendingRequest = myRequests.find((r) => r.status === "pending");
  const approvedRequest = myRequests.find((r) => r.status === "approved");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.name?.split(" ")[0]}! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Here's your activity overview
          </p>
        </div>

        {/* Organizer CTA */}
        {user?.role === "participant" &&
          !pendingRequest &&
          !approvedRequest && (
            <div className="card p-5 border-l-4 border-primary-500 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Want to host events?
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Request organizer access to create and manage your own events.
                </p>
              </div>
              <button
                onClick={() => setShowRequestModal(true)}
                className="btn-primary whitespace-nowrap"
              >
                Apply Now
              </button>
            </div>
          )}
        {pendingRequest && (
          <div className="card p-5 border-l-4 border-yellow-400 flex items-center gap-4">
            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-yellow-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Organizer request pending
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Your request is under review by an admin.
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="Total Registrations"
            value={stats.total}
            icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            color="blue"
          />
          <StatCard
            title="Active Tickets"
            value={stats.active}
            icon="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
            color="green"
          />
          <StatCard
            title="Events Attended"
            value={stats.checkedIn}
            icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            color="purple"
          />
        </div>

        {/* Upcoming */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Upcoming Events
            </h2>
            <Link
              to="/my-tickets"
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              View all →
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="mb-3">No upcoming events</p>
              <Link to="/events" className="btn-primary text-sm">
                Browse Events
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((r) => (
                <div
                  key={r._id}
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800"
                >
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-600"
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
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 dark:text-white truncate">
                      {r.event?.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(r.event?.date)} · {r.event?.venue}
                    </p>
                  </div>
                  <span className="badge-green text-xs">Active</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        title="Request Organizer Access"
      >
        <OrganizerRequestForm
          onSuccess={() => {
            setShowRequestModal(false);
            fetchData();
          }}
        />
      </Modal>
    </DashboardLayout>
  );
}
