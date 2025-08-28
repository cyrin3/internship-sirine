
import React, { useEffect, useState } from 'react';

export default function Demands() {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDemandes = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/congres`);
      const data = await response.json();
      setDemandes(data);
    } catch (error) {
      console.error('Error fetching demandes:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDemandes();
  }, []);

  const handleAction = async (id, action) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/congres/${id}/${action}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        fetchDemandes();
      }
    } catch (error) {
      console.error(`Error ${action} demande:`, error);
    }
  };

  return (
    <div className="min-h-screepy-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-900 mb-8 text-center">Demandes Congé</h1>
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <span className="text-lg text-gray-500 animate-pulse">Chargement...</span>
          </div>
        ) : (
          <ul className="space-y-6">
            {demandes.map((demande) => (
              <li key={demande._id} className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">Nom & Prenom </span>
                    <span className="text-gray-800">{demande.utilisateur.nom}  {demande.utilisateur.prenom}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">Motif:</span>
                    <span className="text-gray-800">{demande.reason}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">État:</span>
                    <span className={`px-2 py-1 rounded text-white ${demande.etat === 'approved' ? 'bg-green-500' : demande.etat === 'pending' ? 'bg-yellow-500' : 'bg-red-500'}`}>{demande.etat}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">Date début:</span>
                    <span className="text-gray-800">{new Date(demande.dateDebut).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">Date fin:</span>
                    <span className="text-gray-800">{new Date(demande.dateFin).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-blue-700">Créée le:</span>
                    <span className="text-gray-800">{new Date(demande.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                {demande.etat === 'pending' && (
                  <div className="flex gap-2 mt-4 md:mt-0 md:flex-col">
                    <button
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                      onClick={() => handleAction(demande._id, 'accepter')}
                    >
                      Approuver
                    </button>
                    <button
                      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                      onClick={() => handleAction(demande._id, 'refuser')}
                    >
                      Refuser
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
