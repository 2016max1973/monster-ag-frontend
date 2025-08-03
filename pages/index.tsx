import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function Index() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async () => {
    if (!file || !email) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", email);

    const res = await fetch("/api/scan", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    setStatus(result.status);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#E6F7FF] text-[#1D2D5D] px-6 py-12 font-sans text-center">
      <img
        src="/monster-ag-logo.png"
        alt="Monster AG Logo"
        className="w-48 h-48 mx-auto mb-6 object-contain"
      />
      <h1 className="text-5xl font-bold">DSVGOMonster</h1>
      <p className="text-lg mt-2 mb-10 max-w-xl mx-auto">
        Lade deine Datenschutzerklärung hoch – wir prüfen automatisch und senden dir die DSGVO-Ampelbewertung per E-Mail.
      </p>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
        <UploadCloud className="w-8 h-8 mx-auto text-[#1D2D5D]" />
        <input
          type="file"
          className="block w-full my-4"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <input
          type="email"
          placeholder="Deine E-Mail-Adresse"
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="bg-[#23B1EC] hover:bg-[#1D2D5D] text-white px-6 py-2 rounded w-full"
        >
          Jetzt prüfen lassen
        </button>
      </div>

      {submitted && status && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-2">Deine Bewertung</h2>
          <div className="flex justify-center gap-4">
            <div className={`w-6 h-6 rounded-full ${status === "red" ? "bg-red-500" : "bg-red-200"}`} />
            <div className={`w-6 h-6 rounded-full ${status === "yellow" ? "bg-yellow-400" : "bg-yellow-100"}`} />
            <div className={`w-6 h-6 rounded-full ${status === "green" ? "bg-green-500" : "bg-green-100"}`} />
          </div>
        </div>
      )}
    </div>
  );
}