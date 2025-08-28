

import React, { useEffect, useState } from 'react';

export default function Departement() {
  const [departements, setDepartements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ nom: '', description: '', _id: null });

  const fetchDepartements = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/departements`);
      const data = await response.json();
      setDepartements(data);
    } catch (error) {
      console.error('Error fetching départements:', error);
    }
    setLoading(false);
  };

    const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce département ?')) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/departements/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchDepartements();
      }
    } catch (error) {
      console.error('Error deleting département:', error);
    }
  };
  useEffect(() => {
    fetchDepartements();
  }, []);

  const handleOpenModal = (departement = null) => {
    if (departement) {
      setForm({ nom: departement.nom, description: departement.description, _id: departement._id });
    } else {
      setForm({ nom: '', description: '', _id: null });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setForm({ nom: '', description: '', _id: null });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = form._id ? 'PUT' : 'POST';
      const url = form._id
        ? `${import.meta.env.VITE_API_URL}/api/departements/${form._id}`
        : `${import.meta.env.VITE_API_URL}/api/departements`;
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: form.nom, descrisption: form.description })
      });
      if (response.ok) {
        fetchDepartements();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Error saving département:', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-900 mb-8 text-center">Départements</h1>
      <div className="flex justify-end mb-6">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={() => handleOpenModal()}
        >
          Ajouter un département
        </button>
      </div>
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <span className="text-lg text-gray-500 animate-pulse">Chargement...</span>
        </div>
      ) : (
        <ul className="space-y-6">
          {departements.length === 0 ? (
            <li className="text-gray-500">Aucun département trouvé.</li>
          ) : (
            departements.map((departement) => (
              <li key={departement._id} className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-blue-900">{departement.nom}</h2>
                    <p className="text-gray-600">{departement.descrisption}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                      onClick={() => handleOpenModal(departement)}
                    >Modifier</button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                      onClick={() => handleDelete(departement._id)}
                    >Supprimer</button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              {form._id ? 'Modifier le département' : 'Ajouter un département'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                  onClick={handleCloseModal}
                >Annuler</button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >{form._id ? 'Mettre à jour' : 'Ajouter'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
