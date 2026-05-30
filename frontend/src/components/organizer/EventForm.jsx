// EventForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";

const CATEGORIES = [
  "Workshop",
  "Seminar",
  "Webinar",
  "Hackathon",
  "Competition",
  "Conference",
  "Meetup",
  "Other",
];

export default function EventForm({ initialData, eventId, isEdit = false }) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    category: initialData?.category || "Workshop",
    date: initialData?.date
      ? new Date(initialData.date).toISOString().slice(0, 16)
      : "",
    endDate: initialData?.endDate
      ? new Date(initialData.endDate).toISOString().slice(0, 16)
      : "",
    venue: initialData?.venue || "",
    capacity: initialData?.capacity || 50,
    fee: initialData?.fee || 0,
    banner: initialData?.banner || "",
    tags: initialData?.tags?.join(", ") || "",
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        capacity: parseInt(form.capacity),
        fee: parseFloat(form.fee) || 0,
        tags: form.tags
          ? form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
      };

      if (isEdit) {
        await api.put(`/events/${eventId}`, payload);
        toast.success("Event updated successfully!");
      } else {
        await api.post("/events", payload);
        toast.success("Event created successfully!");
      }
      navigate("/organizer/events");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Event Title *
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter event title"
            required
            maxLength={200}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Description *
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="input-field resize-none"
            rows={4}
            placeholder="Describe your event..."
            required
            maxLength={5000}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Category *
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="input-field"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Venue *
          </label>
          <input
            type="text"
            name="venue"
            value={form.venue}
            onChange={handleChange}
            className="input-field"
            placeholder="Event venue or online link"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Start Date & Time *
          </label>
          <input
            type="datetime-local"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            End Date & Time
          </label>
          <input
            type="datetime-local"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Capacity *
          </label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            className="input-field"
            min={1}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Registration Fee (₹)
          </label>
          <input
            type="number"
            name="fee"
            value={form.fee}
            onChange={handleChange}
            className="input-field"
            min={0}
            step={0.01}
            placeholder="0 for free"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Banner URL
          </label>
          <input
            type="url"
            name="banner"
            value={form.banner}
            onChange={handleChange}
            className="input-field"
            placeholder="https://..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Tags
          </label>
          <input
            type="text"
            name="tags"
            value={form.tags}
            onChange={handleChange}
            className="input-field"
            placeholder="react, nodejs, web (comma separated)"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
              ? "Update Event"
              : "Create Event"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/organizer/events")}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
