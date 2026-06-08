import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const getImage = (destination) => {
  if (destination.includes("Paris")) return "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&h=300&fit=crop";
  if (destination.includes("Rome")) return "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop";
  if (destination.includes("Barcelone")) return "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=300&fit=crop";
  if (destination.includes("Londres")) return "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop";
  if (destination.includes("Amsterdam")) return "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400&h=300&fit=crop";
  if (destination.includes("Berlin")) return "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&h=300&fit=crop";
  if (destination.includes("Vienne")) return "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=400&h=300&fit=crop";
  if (destination.includes("Prague")) return "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=400&h=300&fit=crop";
  if (destination.includes("Lisbonne")) return "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&h=300&fit=crop";
  if (destination.includes("Athènes")) return "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&h=300&fit=crop";
  if (destination.includes("Dubai")) return "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop";
  if (destination.includes("Istanbul")) return "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&h=300&fit=crop";
  if (destination.includes("Abu Dhabi")) return "https://images.unsplash.com/photo-1548997009-822b572e4b41?w=400&h=300&fit=crop";
  if (destination.includes("Doha")) return "https://images.unsplash.com/photo-1574722772249-e4b8abf5b48e?w=400&h=300&fit=crop";
  if (destination.includes("Marrakech")) return "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=400&h=300&fit=crop";
  if (destination.includes("Cairo") || destination.includes("Caire")) return "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=300&fit=crop";
  if (destination.includes("Casablanca")) return "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop";
  if (destination.includes("Tunis")) return "https://images.unsplash.com/photo-1558642891-54be180ea339?w=400&h=300&fit=crop";
  if (destination.includes("Nairobi")) return "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&h=300&fit=crop";
  if (destination.includes("Cape Town")) return "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&h=300&fit=crop";
  if (destination.includes("Tokyo")) return "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop";
  if (destination.includes("Bangkok")) return "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=400&h=300&fit=crop";
  if (destination.includes("Bali")) return "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop";
  if (destination.includes("Singapour")) return "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=300&fit=crop";
  if (destination.includes("Pékin")) return "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=300&fit=crop";
  if (destination.includes("Mumbai")) return "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop";
  if (destination.includes("Seoul")) return "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&h=300&fit=crop";
  if (destination.includes("New York")) return "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop";
  if (destination.includes("Los Angeles")) return "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=400&h=300&fit=crop";
  if (destination.includes("Miami")) return "https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?w=400&h=300&fit=crop";
  if (destination.includes("Rio")) return "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&h=300&fit=crop";
  if (destination.includes("Cancún")) return "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=400&h=300&fit=crop";
  if (destination.includes("Sydney")) return "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&h=300&fit=crop";
  return "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop";
};

export default function Voyages() {
  const [voyages, setVoyages] = useState([]);
  const [search, setSearch]   = useState("");

  useEffect(() => { fetchVoyages(); }, []);

  const fetchVoyages = async (query = "") => {
    const res = await axios.get(`/api/voyages?search=${query}`);
    setVoyages(res.data);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    fetchVoyages(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-900 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Trouvez votre voyage idéal ✈️</h1>
          <p className="text-blue-200 text-xl mb-10">Des milliers de destinations vous attendent</p>
          <div className="bg-white rounded-2xl shadow-xl p-2 flex gap-2 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="🔍 Rechercher une destination..."
              value={search}
              onChange={handleSearch}
              className="flex-1 px-4 py-3 text-gray-700 outline-none rounded-xl text-lg"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition">
              Rechercher
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="#f9fafb"/>
          </svg>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 -mt-2 mb-12">
        <div className="grid grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-3xl font-bold text-blue-600">{voyages.length}+</p>
            <p className="text-gray-500 mt-1">Destinations</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-3xl font-bold text-blue-600">100%</p>
            <p className="text-gray-500 mt-1">Satisfaction</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-3xl font-bold text-blue-600">24/7</p>
            <p className="text-gray-500 mt-1">Support</p>
          </div>
        </div>
      </div>

      {/* Voyages */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">🌍 Nos Voyages Populaires</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {voyages.map((voyage) => (
            <div key={voyage.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img
                  src={getImage(voyage.destination)}
                  alt={voyage.destination}
                  className="w-full h-full object-cover hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{voyage.titre}</h3>
                <p className="text-gray-500 text-sm mb-3">📍 {voyage.destination}</p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{voyage.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{voyage.prix} DH</p>
                    <p className="text-gray-400 text-xs">par personne</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">📅 {voyage.date_depart}</p>
                    <p className="text-sm text-gray-400">👥 {voyage.places_disponibles} places</p>
                  </div>
                </div>
                <Link
                  to={`/voyages/${voyage.id}`}
                  className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl font-medium hover:bg-blue-700 transition"
                >
                  Voir & Réserver →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}