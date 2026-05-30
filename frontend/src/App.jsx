// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";

import ProtectedRoute from "./components/common/ProtectedRoute";

// Public pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import VerifyEmailPage from "./pages/auth/VerifyEmailPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";
import EventsPage from "./pages/participant/EventsPage";
import EventDetailPage from "./pages/participant/EventDetailPage";

// Participant pages
import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import MyTicketsPage from "./pages/participant/MyTicketsPage";
import RegistrationHistoryPage from "./pages/participant/RegistrationHistoryPage";
import ProfilePage from "./pages/participant/ProfilePage";

// Organizer pages
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import MyEventsPage from "./pages/organizer/MyEventsPage";
import CreateEventPage from "./pages/organizer/CreateEventPage";
import EditEventPage from "./pages/organizer/EditEventPage";
import EventRegistrationsPage from "./pages/organizer/EventRegistrationsPage";
import ScannerPage from "./pages/organizer/ScannerPage";
import EventAnalyticsPage from "./pages/organizer/EventAnalyticsPage";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersPage from "./pages/admin/UsersPage";
import OrganizerRequestsPage from "./pages/admin/OrganizerRequestsPage";
import AdminEventsPage from "./pages/admin/AdminEventsPage";
import AuditLogsPage from "./pages/admin/AuditLogsPage";
import PlatformAnalyticsPage from "./pages/admin/PlatformAnalyticsPage";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <Routes>
              {/* Public */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/verify-email/:token"
                element={<VerifyEmailPage />}
              />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route
                path="/reset-password/:token"
                element={<ResetPasswordPage />}
              />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:id" element={<EventDetailPage />} />

              {/* Participant */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <ParticipantDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-tickets"
                element={
                  <ProtectedRoute>
                    <MyTicketsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/registrations"
                element={
                  <ProtectedRoute>
                    <RegistrationHistoryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Organizer */}
              <Route
                path="/organizer"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <OrganizerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <MyEventsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/create"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <CreateEventPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/:id/edit"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <EditEventPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/:id/registrations"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <EventRegistrationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/scanner"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <ScannerPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/analytics"
                element={
                  <ProtectedRoute roles={["organizer", "admin"]}>
                    <EventAnalyticsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <UsersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/organizer-requests"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <OrganizerRequestsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminEventsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/audit-logs"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AuditLogsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <PlatformAnalyticsPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
