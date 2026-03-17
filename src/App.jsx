import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/login";
import Layout from "../components/layout";
import { AuthProvider, useAuth } from "../context/AuthProvider";
import ProtectedRoute from "../components/ProtectedRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import DoctorDashboard from "../pages/doctor/DoctorDashboard";
import ReceptionistDashboard from "../pages/receptionist/ReceptionistDashboard";
import PatientDashboard from "../pages/patient/PatientDashboard";
import BookAppointment from "../pages/patient/BookAppointment";
import AppointmentDetails from "../pages/patient/AppointmentDetails";
import MedicalRecords from "../pages/patient/MedicalRecords";

function RoleGuard({ allowedRole, children }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return null;
  }

  if (!isAuthenticated || user.role !== allowedRole) {
    return <Navigate to="/login" />;
  }

  return children;
}

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardHome />} />

              <Route
                path="admin"
                element={
                  <RoleGuard allowedRole="admin">
                    <AdminDashboard />
                  </RoleGuard>
                }
              />

              <Route
                path="doctor"
                element={
                  <RoleGuard allowedRole="doctor">
                    <DoctorDashboard />
                  </RoleGuard>
                }
              />

              <Route
                path="receptionist"
                element={
                  <RoleGuard allowedRole="receptionist">
                    <ReceptionistDashboard />
                  </RoleGuard>
                }
              />

              <Route
                path="patient"
                element={
                  <RoleGuard allowedRole="patient">
                    <PatientDashboard />
                  </RoleGuard>
                }
              />
              <Route path="patient/book" element={<RoleGuard allowedRole="patient"><BookAppointment /></RoleGuard>} />
                <Route path="patient/appointment/:id" element={<RoleGuard allowedRole="patient"><AppointmentDetails /></RoleGuard>} />
                <Route path="patient/medical-records" element={<RoleGuard allowedRole="patient"><MedicalRecords /></RoleGuard>} />
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

function DashboardHome() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const roleToPath = {
    admin: "/admin",
    doctor: "/doctor",
    receptionist: "/receptionist",
    patient: "/patient"
  };

  const redirectPath = roleToPath[user.role] || "/login";

  return <Navigate to={redirectPath} />;
}

export default App;