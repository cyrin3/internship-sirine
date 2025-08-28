import React, { useEffect, useState } from 'react';

export default function Utilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    telephone: '',
    jourCongre: 30,
    adresse: '',
    dateNaissance: '',
    departement: '',
    soldCongre: 30,
    _id: null
  });
  const [departements, setDepartements] = useState([]);

  const fetchUtilisateurs = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/utilisateurs`);
      const data = await response.json();
      setUtilisateurs(data);
    } catch (error) {
      console.error('Error fetching utilisateurs:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUtilisateurs();
    // Fetch departements for dropdown
    const fetchDepartements = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/departements`);
        const data = await response.json();
        setDepartements(data);
      } catch (error) {
        console.error('Error fetching départements:', error);
      }
    };
    fetchDepartements();
  }, []);

  const handleOpenModal = (utilisateur = null) => {
    if (utilisateur) {
      setForm({
        nom: utilisateur.nom || '',
        prenom: utilisateur.prenom || '',
        email: utilisateur.email || '',
        motDePasse: '',
        telephone: utilisateur.telephone || '',
        jourCongre: utilisateur.jourCongre || 30,
        adresse: utilisateur.adresse || '',
        dateNaissance: utilisateur.dateNaissance ? utilisateur.dateNaissance.slice(0, 10) : '',
        departement: utilisateur.departement || '',
        soldCongre: utilisateur.soldCongre || 30,
        _id: utilisateur._id
      });
    } else {
      setForm({
        nom: '',
        prenom: '',
        email: '',
        motDePasse: '',
        telephone: '',
        jourCongre: 30,
        adresse: '',
        dateNaissance: '',
        departement: '',
        soldCongre: 30,
        _id: null
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setForm({ nom: '', email: '', _id: null });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = form._id ? 'PUT' : 'POST';
      const url = form._id
        ? `${import.meta.env.VITE_API_URL}/api/utilisateurs/${form._id}`
        : `${import.meta.env.VITE_API_URL}/api/utilisateurs`;
      const body = {
        nom: form.nom,
        prenom: form.prenom,
        email: form.email,
        motDePasse: form.motDePasse,
        telephone: form.telephone,
        jourCongre: form.jourCongre,
        adresse: form.adresse,
        dateNaissance: form.dateNaissance,
        departement: form.departement,
        soldCongre: form.soldCongre
      };
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (response.ok) {
        fetchUtilisateurs();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Error saving utilisateur:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/utilisateurs/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchUtilisateurs();
      }
    } catch (error) {
      console.error('Error deleting utilisateur:', error);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-blue-900 mb-8 text-center">Utilisateurs</h1>
      <div className="flex justify-end mb-6">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={() => handleOpenModal()}
        >
          Ajouter un utilisateur
        </button>
      </div>
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <span className="text-lg text-gray-500 animate-pulse">Chargement...</span>
        </div>
      ) : (
        <ul className="space-y-6">
          {utilisateurs.length === 0 ? (
            <li className="text-gray-500">Aucun utilisateur trouvé.</li>
          ) : (
            utilisateurs.map((utilisateur) => (
              <li key={utilisateur._id} className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-blue-900">{utilisateur.nom}</h2>
                    <p className="text-gray-600">{utilisateur.email}</p>
                  </div>
                  <div>
                    <div className="text-gray-600"> sold congé </div>
                    <p className="text-gray-600">{utilisateur.soldCongre} jours </p>
                  </div>
                  <div>
                    <div className="text-gray-600">Département</div>
                    <p className="text-gray-600">
                      {
                        utilisateur.departement && typeof utilisateur.departement === 'object'
                          ? utilisateur.departement.nom
                          : departements.find(dep => dep._id === utilisateur.departement)?.nom || 'Non attribué'
                      }
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                      onClick={() => handleOpenModal(utilisateur)}
                    >Modifier</button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                      onClick={() => handleDelete(utilisateur._id)}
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
          <div className="bg-white rounded-lg shadow-lg p-4 w-max max-w-xs overflow-y-auto" style={{ maxHeight: '80vh' }}>
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              {form._id ? 'Modifier l\'utilisateur' : 'Ajouter un utilisateur'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <input type="text" id="nom" name="nom" value={form.nom} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
              </div>
              <div>
                <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                <input type="text" id="prenom" name="prenom" value={form.prenom} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
              </div>
              <div>
                <label htmlFor="motDePasse" className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                <input type="password" id="motDePasse" name="motDePasse" value={form.motDePasse} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <input type="text" id="telephone" name="telephone" value={form.telephone} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="soldCongre" className="block text-sm font-medium text-gray-700 mb-1">Solde Congé</label>
                <input type="number" id="soldCongre" name="soldCongre" value={form.soldCongre} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                <input type="text" id="adresse" name="adresse" value={form.adresse} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
                <input type="date" id="dateNaissance" name="dateNaissance" value={form.dateNaissance} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="departement" className="block text-sm font-medium text-gray-700 mb-1">Département</label>
                <select
                  id="departement"
                  name="departement"
                  value={form.departement}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="">Sélectionner un département</option>
                  {departements.map(dep => (
                    <option key={dep._id} value={dep._id}>{dep.nom}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button type="button" className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition" onClick={handleCloseModal}>Annuler</button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">{form._id ? 'Mettre à jour' : 'Ajouter'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
