// OrganizerRequestForm.jsx
import React, { useState } from "react";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";

const EVENT_TYPES = [
  "Workshop",
  "Seminar",
  "Webinar",
  "Hackathon",
  "Competition",
  "Conference",
  "Meetup",
  "Other",
];

export default function OrganizerRequestForm({ onSuccess }) {
  const [form, setForm] = useState({
    organizationName: "",
    purpose: "",
    eventType: "Workshop",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/organizer-requests", form);
      toast.success("Request submitted! An admin will review it shortly.");
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Organization / Institution Name *
        </label>
        <input
          type="text"
          name="organizationName"
          value={form.organizationName}
          onChange={handleChange}
          className="input-field"
          placeholder="e.g. Tech Club, Acme Corp"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Primary Event Type *
        </label>
        <select
          name="eventType"
          value={form.eventType}
          onChange={handleChange}
          className="input-field"
        >
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Purpose / Why do you want to organize events? *
        </label>
        <textarea
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          className="input-field resize-none"
          rows={3}
          placeholder="Briefly describe your intended use..."
          required
          maxLength={1000}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Additional Notes
        </label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="input-field resize-none"
          rows={2}
          placeholder="Anything else you'd like the admin to know..."
          maxLength={500}
        />
      </div>

      <div className="flex gap-3 pt-1">
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </div>
    </form>
  );
}
