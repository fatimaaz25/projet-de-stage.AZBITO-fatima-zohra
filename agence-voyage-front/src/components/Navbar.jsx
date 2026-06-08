import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="18" fill="#2563EB"/>
            <path d="M8 18C8 18 12 10 18 10C24 10 28 18 28 18C28 18 24 26 18 26C12 26 8 18 8 18Z" fill="white" opacity="0.2"/>
            <path d="M14 18L17 15L23 18L17 21L14 18Z" fill="white"/>
            <path d="M17 15L20 12L26 15L20 18L17 15Z" fill="#93C5FD"/>
          </svg>
          <div>
            <span className="text-xl font-bold text-blue-600">Trip</span>
            <span className="text-xl font-bold text-orange-500">Easy</span>
          </div>
        </div>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition">
            Voyages
          </Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600 font-medium transition">
            Contact
          </Link>

          {!user && (
            <>
              <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Connexion
              </Link>
              <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition">
                S'inscrire
              </Link>
            </>
          )}

          {user && user.role === "client" && (
            <>
              <Link to="/client/reservations" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Mes Réservations
              </Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition font-medium">
                Déconnexion
              </button>
            </>
          )}

          {user && user.role === "admin" && (
            <>
              <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition font-medium">
                Déconnexion
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}