import { jwtDecode } from 'jwt-decode'
import React, {  useEffect, useState } from 'react'

export default function UserDemand() {
  const [congres,setCongres]=useState([])
  const [loading,setLoading]=useState(true)
  const [user,setUtilisateur]=useState()
  const [showModal, setShowModal] = useState(false);
    const token = localStorage.getItem("token")
    const {id} = jwtDecode(token)
      const [form, setForm] = useState({
      dateDebut: '',
      dateFin: '',
      reason: '',
      utilisateur: id
    });
   const[jour,setJour]=useState(0) 
const fetchData = async (user) => {
        try {
            const [utilisateursResponse, demandesResponse] = await Promise.all([
                fetch(`${import.meta.env.VITE_API_URL}/api/utilisateurs/${user}`),
                fetch(`${import.meta.env.VITE_API_URL}/api/congres/user/${id}`)
            ]);
            const [utilisateursData, demandesData] = await Promise.all([
                utilisateursResponse.json(),
                demandesResponse.json()
            ]);
            setUtilisateur(utilisateursData)
            setCongres(demandesData)
            console.log(demandesData)
        } catch (error) {
            console.error('Error fetching data:', error);
        }

    };

  const handleOpenModal = () => {
      setForm({
      dateDebut: '',
      dateFin: '',
      reason: '',
      });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setForm({ nom: '', email: '', _id: null });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchData(id);
    setLoading(false);
  }, []);
  const handleEndDate = (e)=>{
    setJour(e.target.value)
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.dateDebut || !form.reason || !jour) {
      alert('Please fill in all required fields.');
      return;
    }
    if (form.dateDebut < new Date().toISOString().split('T')[0]) {
      alert('La date de début doit être aujourd\'hui ou une date future.');
      return;
    }
    form.dateFin=new Date(new Date(form.dateDebut).setDate(new Date(form.dateDebut).getDate() + parseInt(jour))).toISOString().split('T')[0]
    form.utilisateur=id
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/congres`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        handleCloseModal();
        console.log(response)
        fetchData(id);
      } else {
        console.error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error); 
    }
    console.log(jour)
  }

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
                  <div className="flex justify-end mb-6">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={() => handleOpenModal()}
        >
          Demander un congre
        </button>
      </div>
            {congres.length ===0 ?(
              <>no demands</>
            ):(
              <>
              {congres.map((demande) => (
              <li key={demande._id} className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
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
                    <span className="font-semibold text-blue-700">Date de demand :</span>
                    <span className="text-gray-800">{new Date(demande.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </li>
            ))}</>
            )}
          </ul>
        )}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              {form._id ? 'Modifier l\'utilisateur' : 'Demande de congé'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="dateDebut" className="block text-sm font-medium text-gray-700 mb-1">Date de debut du congre</label>
                <input type="date" id="dateDebut" name="dateDebut" value={form.dateDebut} required onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="nomberDeJour" className="block text-sm font-medium text-gray-700 mb-1">Durée de congé </label>
                <input type="number" id="nomberDeJour" name="nomberDeJour"  max={user.soldCongre} value={jour} onChange={handleEndDate} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-1">Raison</label>
                <input type="text" id="reason" name="reason" value={form.reason} onChange={handleChange} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button type="button" className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition" onClick={handleCloseModal}>Annuler</button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition" >Affecter la demand </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
