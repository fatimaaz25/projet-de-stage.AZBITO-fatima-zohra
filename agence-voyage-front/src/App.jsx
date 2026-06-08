import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PrivateRoute, AdminRoute } from "./components/PrivateRoute";
import Navbar from "./components/Navbar";

import Login              from "./pages/Login";
import Register           from "./pages/Register";
import Voyages            from "./pages/Voyages";
import VoyageDetail       from "./pages/VoyageDetail";
import Contact            from "./pages/Contact";
import ClientReservations from "./pages/ClientReservations";
import AdminDashboard     from "./pages/AdminDashboard";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/"            element={<Voyages />} />
          <Route path="/voyages/:id" element={<VoyageDetail />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/login"       element={<Login />} />
          <Route path="/register"    element={<Register />} />

          {/* Client */}
          <Route path="/client/reservations" element={
            <PrivateRoute><ClientReservations /></PrivateRoute>
          } />

          {/* Admin */}
          <Route path="/admin/dashboard" element={
            <AdminRoute><AdminDashboard /></AdminRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;