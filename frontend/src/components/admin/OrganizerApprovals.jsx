// OrganizerApprovals.jsx
import React, { useState } from "react";
import { formatDateTime } from "../../utils/formatters";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import Modal from "../common/Modal";

export default function OrganizerApprovals({ requests, onRefresh }) {
  const [selected, setSelected] = useState(null);
  const [reviewNote, setReviewNote] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handle = async (action) => {
    setLoading(true);
    try {
      await api.put(`/organizer-requests/${selected._id}/${action}`, {
        reviewNote,
      });
      toast.success(`Request ${action}d successfully.`);
      setSelected(null);
      setReviewNote("");
      onRefresh?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed.");
    } finally {
      setLoading(false);
    }
  };

  const statusBadge = (status) => {
    if (status === "approved")
      return <span className="badge-green">Approved</span>;
    if (status === "rejected")
      return <span className="badge-red">Rejected</span>;
    return <span className="badge-yellow">Pending</span>;
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              {[
                "Requester",
                "Organization",
                "Submitted",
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
            {requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">
                  No requests found
                </td>
              </tr>
            ) : (
              requests.map((r) => (
                <tr
                  key={r._id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900 dark:text-white">
                      {r.requester?.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {r.requester?.email}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {r.organizationName}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                    {formatDateTime(r.createdAt)}
                  </td>
                  <td className="px-4 py-3">{statusBadge(r.status)}</td>
                  <td className="px-4 py-3">
                    {r.status === "pending" ? (
                      <button
                        onClick={() => setSelected(r)}
                        className="text-primary-600 hover:text-primary-700 text-xs font-medium"
                      >
                        Review
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelected(r)}
                        className="text-slate-400 hover:text-slate-600 text-xs font-medium"
                      >
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => {
          setSelected(null);
          setReviewNote("");
        }}
        title="Review Organizer Request"
      >
        {selected && (
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 space-y-2 text-sm">
              <p>
                <span className="text-slate-500">Requester:</span>{" "}
                <strong>{selected.requester?.name}</strong> (
                {selected.requester?.email})
              </p>
              <p>
                <span className="text-slate-500">Organization:</span>{" "}
                {selected.organizationName}
              </p>
              <p>
                <span className="text-slate-500">Purpose:</span>{" "}
                {selected.purpose}
              </p>
              <p>
                <span className="text-slate-500">Event Type:</span>{" "}
                {selected.eventType}
              </p>
              {selected.notes && (
                <p>
                  <span className="text-slate-500">Notes:</span>{" "}
                  {selected.notes}
                </p>
              )}
              <p>
                <span className="text-slate-500">Status:</span>{" "}
                {statusBadge(selected.status)}
              </p>
              {selected.reviewNote && (
                <p>
                  <span className="text-slate-500">Review Note:</span>{" "}
                  {selected.reviewNote}
                </p>
              )}
            </div>
            {selected.status === "pending" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Review Note (optional)
                  </label>
                  <textarea
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    className="input-field resize-none"
                    rows={2}
                    placeholder="Add a note for the requester..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handle("approve")}
                    disabled={loading}
                    className="btn-primary flex-1"
                  >
                    {loading ? "..." : "✓ Approve"}
                  </button>
                  <button
                    onClick={() => handle("reject")}
                    disabled={loading}
                    className="btn-danger flex-1"
                  >
                    {loading ? "..." : "✕ Reject"}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
