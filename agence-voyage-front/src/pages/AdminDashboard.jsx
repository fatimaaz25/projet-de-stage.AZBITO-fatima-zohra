import { useState, useEffect } from "react";
import axios from "axios";

const destinations = [
  { ville: "Paris, France",       prix: 1500 },
  { ville: "Dubai, UAE",          prix: 3000 },
  { ville: "Istanbul, Turquie",   prix: 2000 },
  { ville: "Londres, UK",         prix: 1800 },
  { ville: "Rome, Italie",        prix: 1200 },
  { ville: "New York, USA",       prix: 5000 },
  { ville: "Tokyo, Japon",        prix: 6000 },
  { ville: "Barcelone, Espagne",  prix: 1300 },
  { ville: "Marrakech, Maroc",    prix: 800  },
  { ville: "Cairo, Egypte",       prix: 1100 },
];

export default function AdminDashboard() {
  const [voyages,      setVoyages]      = useState([]);
  const [reservations, setReservations] = useState([]);
  const [contacts,     setContacts]     = useState([]);
  const [activeTab,    setActiveTab]    = useState("voyages");
  const [showForm,     setShowForm]     = useState(false);
  const [form, setForm] = useState({
    titre: "", description: "", destination: "",
    prix: "", date_depart: "", date_retour: "", places_disponibles: ""
  });

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    const [v, r, c] = await Promise.all([
      axios.get("/api/admin/voyages"),
      axios.get("/api/admin/reservations"),
      axios.get("/api/admin/contacts"),
    ]);
    setVoyages(v.data);
    setReservations(r.data);
    setContacts(c.data);
  };

  const handleDestinationChange = (e) => {
    const selected = destinations.find(d => d.ville === e.target.value);
    setForm({
      ...form,
      destination: e.target.value,
      prix: selected ? selected.prix : ""
    });
  };

  const handleDeleteVoyage = async (id) => {
    if (!confirm("Voulez-vous supprimer ce voyage ?")) return;
    await axios.delete(`/api/admin/voyages/${id}`);
    setVoyages(voyages.filter(v => v.id !== id));
  };

  const handleDeleteContact = async (id) => {
    await axios.delete(`/api/admin/contacts/${id}`);
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleStatut = async (id, statut) => {
    await axios.put(`/api/admin/reservations/${id}`, { statut });
    fetchAll();
  };

  const handleAddVoyage = async (e) => {
    e.preventDefault();
    await axios.post("/api/admin/voyages", form);
    setShowForm(false);
    setForm({ titre: "", description: "", destination: "", prix: "", date_depart: "", date_retour: "", places_disponibles: "" });
    fetchAll();
  };

  const tabs = [
    { key: "voyages",      label: "✈️ Voyages",     count: voyages.length },
    { key: "reservations", label: "📋 Réservations", count: reservations.length },
    { key: "contacts",     label: "📩 Contacts",     count: contacts.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 px-8 py-6">
        {tabs.map(t => (
          <div key={t.key} className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{t.count}</p>
            <p className="text-gray-500 text-sm mt-1">{t.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-8 mb-6">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              activeTab === t.key
                ? "bg-blue-600 text-white shadow"
                : "bg-white text-gray-600 hover:bg-blue-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="px-8 pb-8">

        {/* Voyages */}
        {activeTab === "voyages" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-700">Gestion des Voyages</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {showForm ? "❌ Annuler" : "➕ Ajouter Voyage"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleAddVoyage} className="bg-white rounded-xl shadow p-6 mb-6 grid grid-cols-2 gap-4">
                <input
                  placeholder="Titre du voyage"
                  value={form.titre}
                  onChange={e => setForm({...form, titre: e.target.value})}
                  className="border rounded-lg px-3 py-2"
                  required
                />
                <select
                  value={form.destination}
                  onChange={handleDestinationChange}
                  className="border rounded-lg px-3 py-2"
                  required
                >
                  <option value="">-- Choisir destination --</option>
                  {destinations.map(d => (
                    <option key={d.ville} value={d.ville}>{d.ville}</option>
                  ))}
                </select>
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  className="border rounded-lg px-3 py-2 col-span-2"
                  required
                />
                <input
                  placeholder="Prix (DH)"
                  type="number"
                  value={form.prix}
                  onChange={e => setForm({...form, prix: e.target.value})}
                  className="border rounded-lg px-3 py-2 bg-blue-50 font-bold text-blue-600"
                  required
                />
                <input
                  placeholder="Places disponibles"
                  type="number"
                  value={form.places_disponibles}
                  onChange={e => setForm({...form, places_disponibles: e.target.value})}
                  className="border rounded-lg px-3 py-2"
                  required
                />
                <div>
                  <label className="text-sm text-gray-500">Date départ</label>
                  <input
                    type="date"
                    value={form.date_depart}
                    onChange={e => setForm({...form, date_depart: e.target.value})}
                    className="border rounded-lg px-3 py-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-500">Date retour</label>
                  <input
                    type="date"
                    value={form.date_retour}
                    onChange={e => setForm({...form, date_retour: e.target.value})}
                    className="border rounded-lg px-3 py-2 w-full"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="col-span-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium"
                >
                  ✅ Enregistrer
                </button>
              </form>
            )}

            <div className="space-y-3">
              {voyages.map(v => (
                <div key={v.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800 text-lg">{v.titre}</p>
                    <p className="text-gray-500 text-sm">📍 {v.destination}</p>
                    <p className="text-blue-600 font-semibold mt-1">{v.prix} DH — 👥 {v.places_disponibles} places</p>
                  </div>
                  <button onClick={() => handleDeleteVoyage(v.id)}
                    className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition font-medium">
                    🗑️ Supprimer
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reservations */}
        {activeTab === "reservations" && (
          <div>
            <h2 className="text-xl font-bold text-gray-700 mb-4">Gestion des Réservations</h2>
            <div className="space-y-3">
              {reservations.map(r => (
                <div key={r.id} className="bg-white rounded-xl shadow p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-gray-800">{r.voyage?.titre}</p>
                      <p className="text-gray-500 text-sm">👤 {r.user?.name} — {r.user?.email}</p>
                      <p className="text-gray-500 text-sm">👥 {r.nombre_personnes} personne(s)</p>
                      <p className="text-blue-600 font-semibold">💰 {r.prix_total} DH</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      r.statut === "confirmee" ? "bg-green-100 text-green-600" :
                      r.statut === "annulee"   ? "bg-red-100 text-red-600" :
                      "bg-yellow-100 text-yellow-600"
                    }`}>
                      {r.statut}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleStatut(r.id, "en_attente")}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                        r.statut === "en_attente" ? "bg-yellow-500 text-white" : "bg-gray-100 hover:bg-yellow-100"
                      }`}>⏳ En attente</button>
                    <button onClick={() => handleStatut(r.id, "confirmee")}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                        r.statut === "confirmee" ? "bg-green-500 text-white" : "bg-gray-100 hover:bg-green-100"
                      }`}>✅ Confirmée</button>
                    <button onClick={() => handleStatut(r.id, "annulee")}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                        r.statut === "annulee" ? "bg-red-500 text-white" : "bg-gray-100 hover:bg-red-100"
                      }`}>❌ Annulée</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contacts */}
        {activeTab === "contacts" && (
          <div>
            <h2 className="text-xl font-bold text-gray-700 mb-4">Messages de Contact</h2>
            <div className="space-y-3">
              {contacts.map(c => (
                <div key={c.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-800">{c.nom}</p>
                    <p className="text-blue-600 text-sm mb-2">{c.email}</p>
                    <p className="text-gray-600">{c.message}</p>
                    <p className="text-gray-400 text-xs mt-2">{new Date(c.created_at).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => handleDeleteContact(c.id)}
                    className="bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-500 hover:text-white transition ml-4">
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}