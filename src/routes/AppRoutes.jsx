import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "../dashboards/admin/AdminDashboard";
import DriverDashboard from "../dashboards/driver/DriverDashboard";
import PassengerDashboard from "../dashboards/passenger/PassengerDashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/driver" element={<DriverDashboard />} />
        <Route path="/passenger" element={<PassengerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}