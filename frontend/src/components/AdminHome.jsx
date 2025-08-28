
import React, { useEffect, useState } from 'react';

export default function AdminHome() {
    const [utilisateurs, setUtilisateurs] = useState([]);
    const [departements, setDepartements] = useState([]);
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [utilisateursResponse, departementsResponse, demandesResponse] = await Promise.all([
                fetch(`${import.meta.env.VITE_API_URL}/api/utilisateurs`),
                fetch(`${import.meta.env.VITE_API_URL}/api/departements`),
                fetch(`${import.meta.env.VITE_API_URL}/api/congres`)
            ]);
            const [utilisateursData, departementsData, demandesData] = await Promise.all([
                utilisateursResponse.json(),
                departementsResponse.json(),
                demandesResponse.json()
            ]);
            setUtilisateurs(utilisateursData);
            setDepartements(departementsData);
            setDemandes(demandesData);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line
    }, []);

    return (
        <div className="min-h-screen py-10 px-4">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-extrabold text-blue-900 mb-10 text-center drop-shadow">RH Dashboard</h1>
                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <span className="text-lg text-gray-500 animate-pulse">Chargement...</span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
                            <span className="text-5xl mb-4 text-blue-600">👥</span>
                            <h2 className="text-xl font-bold mb-2">Utilisateurs</h2>
                            <p className="text-3xl font-extrabold text-blue-900">{utilisateurs.length}</p>
                            <span className="text-gray-500 mt-2">utilisateurs enregistrés</span>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
                            <span className="text-5xl mb-4 text-green-600">🏢</span>
                            <h2 className="text-xl font-bold mb-2">Départements</h2>
                            <p className="text-3xl font-extrabold text-green-900">{departements.length}</p>
                            <span className="text-gray-500 mt-2">départements enregistrés</span>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
                            <span className="text-5xl mb-4 text-yellow-500">📝</span>
                            <h2 className="text-xl font-bold mb-2">Demandes</h2>
                            <p className="text-3xl font-extrabold text-yellow-700">{demandes.length}</p>
                            <span className="text-gray-500 mt-2">demandes enregistrées</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
