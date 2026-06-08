import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ClientReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/reservations")
      .then(res => setReservations(res.data))
      .finally(() => setLoading(false));
  }, []);

  const getStatutStyle = (statut) => {
    if (statut === "confirmee")  return "bg-green-100 text-green-600";
    if (statut === "annulee")    return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-600";
  };

  const getStatutLabel = (statut) => {
    if (statut === "confirmee")  return "✅ Confirmée";
    if (statut === "annulee")    return "❌ Annulée";
    return "⏳ En attente";
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-blue-600 text-xl">Chargement...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-900 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">📋 Mes Réservations</h1>
          <p className="text-blue-200">Gérez vos voyages réservés</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">

        {reservations.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">✈️</p>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              Aucune réservation pour le moment
            </h2>
            <p className="text-gray-500 mb-6">
              Explorez nos destinations et réservez votre prochain voyage!
            </p>
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              Découvrir les voyages →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-500 mb-6">
              {reservations.length} réservation(s) trouvée(s)
            </p>
            {reservations.map((res) => (
              <div key={res.id} className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {res.voyage?.titre}
                    </h3>
                    <p className="text-gray-500 mb-3">
                      📍 {res.voyage?.destination}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-400">Personnes</p>
                        <p className="font-medium">👥 {res.nombre_personnes} personne(s)</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Total payé</p>
                        <p className="font-bold text-blue-600 text-lg">{res.prix_total} DH</p>
                      </div>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatutStyle(res.statut)}`}>
                    {getStatutLabel(res.statut)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}