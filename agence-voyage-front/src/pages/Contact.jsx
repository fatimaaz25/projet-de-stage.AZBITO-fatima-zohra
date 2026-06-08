import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [success, setSuccess] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);
    try {
      await axios.post("/api/contact", form);
      setSuccess("Votre message a été envoyé avec succès !");
      setForm({ nom: "", email: "", message: "" });
    } catch (err) {
      setError("Erreur lors de l'envoi du message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3">📩 Contactez-nous</h1>
          <p className="text-blue-200 text-xl">
            Notre équipe est là pour vous aider
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Infos */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Nous sommes là pour vous !
            </h2>
            <p className="text-gray-600">
              Vous avez une question sur nos voyages ? Besoin d'aide pour votre réservation ?
              N'hésitez pas à nous contacter.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white rounded-xl shadow p-4">
                <span className="text-3xl">📧</span>
                <div>
                  <p className="font-medium text-gray-800">Email</p>
                  <p className="text-gray-500">contact@tripeasy.ma</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-xl shadow p-4">
                <span className="text-3xl">📞</span>
                <div>
                  <p className="font-medium text-gray-800">Téléphone</p>
                  <p className="text-gray-500">+212 6 00 00 00 00</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-xl shadow p-4">
                <span className="text-3xl">📍</span>
                <div>
                  <p className="font-medium text-gray-800">Adresse</p>
                  <p className="text-gray-500">Casablanca, Maroc</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-xl shadow p-4">
                <span className="text-3xl">⏰</span>
                <div>
                  <p className="font-medium text-gray-800">Horaires</p>
                  <p className="text-gray-500">Lun - Ven: 9h - 18h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Envoyez-nous un message
            </h2>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-xl mb-4">
                ✅ {success}
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4">
                ❌ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="exemple@email.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Votre message..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? "Envoi en cours..." : "📤 Envoyer le message"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}