import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function VoyageDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [voyage, setVoyage]       = useState(null);
  const [personnes, setPersonnes] = useState(1);
  const [dateDepart, setDateDepart] = useState("");
  const [dateRetour, setDateRetour] = useState("");
  const [message, setMessage]     = useState("");
  const [error, setError]         = useState("");

  useEffect(() => {
    axios.get(`/api/voyages/${id}`).then(res => setVoyage(res.data));
  }, [id]);

  const handleReserver = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!dateDepart || !dateRetour) {
      setError("Veuillez choisir vos dates de voyage.");
      return;
    }
    if (new Date(dateRetour) <= new Date(dateDepart)) {
      setError("La date de retour doit être après la date de départ.");
      return;
    }
    try {
      await axios.post("/api/reservations", {
        voyage_id:        voyage.id,
        nombre_personnes: personnes,
        date_depart:      dateDepart,
        date_retour:      dateRetour,
      });
      setMessage("Réservation effectuée avec succès! ✅");
      setError("");
    } catch (err) {
      setError("Erreur lors de la réservation ❌");
    }
  };

  if (!voyage) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-blue-600 text-xl">Chargement...</div>
    </div>
  );

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="h-72 overflow-hidden relative">
        <img
          src={`https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&h=400&fit=crop`}
          alt={voyage.destination}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-2">{voyage.titre}</h1>
            <p className="text-xl">📍 {voyage.destination}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Infos voyage */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Détails du voyage</h2>
            <p className="text-gray-600 mb-6">{voyage.description}</p>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-500">💰 Prix par personne</span>
                <span className="font-bold text-blue-600 text-xl">{voyage.prix} DH</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-500">👥 Places disponibles</span>
                <span className="font-bold text-gray-800">{voyage.places_disponibles}</span>
              </div>
            </div>
          </div>

          {/* Formulaire réservation */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">🗓️ Réserver</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date de départ
                </label>
                <input
                  type="date"
                  min={today}
                  value={dateDepart}
                  onChange={(e) => setDateDepart(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date de retour
                </label>
                <input
                  type="date"
                  min={dateDepart || today}
                  value={dateRetour}
                  onChange={(e) => setDateRetour(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre de personnes
                </label>
                <input
                  type="number"
                  min="1"
                  max={voyage.places_disponibles}
                  value={personnes}
                  onChange={(e) => setPersonnes(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Total */}
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total estimé:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {voyage.prix * personnes} DH
                  </span>
                </div>
              </div>

              {message && (
                <div className="bg-green-100 text-green-600 p-3 rounded-xl">{message}</div>
              )}
              {error && (
                <div className="bg-red-100 text-red-600 p-3 rounded-xl">{error}</div>
              )}

              <button
                onClick={handleReserver}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition"
              >
                {user ? "✈️ Réserver maintenant" : "🔐 Connectez-vous pour réserver"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}