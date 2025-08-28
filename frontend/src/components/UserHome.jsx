import React, { useEffect, useState } from 'react'
import {jwtDecode} from 'jwt-decode'
export default function UserHome() {
  const [utilisateur,setUtilisateur]=useState()
  const [congre,setCongre]=useState()
  const [loading,setLoading]=useState(true)
  const token = localStorage.getItem("token")
  const {id} = jwtDecode(token)

  const fetchData = async () => {
        try {
            const [utilisateursResponse, demandesResponse] = await Promise.all([
                fetch(`${import.meta.env.VITE_API_URL}/api/utilisateurs/${id}`),
                fetch(`${import.meta.env.VITE_API_URL}/api/congres/user/${id}`)
            ]);
            const [utilisateursData, demandesData] = await Promise.all([
                utilisateursResponse.json(),
                demandesResponse.json()
            ]);
            setUtilisateur(utilisateursData)
            setCongre(demandesData)
            console.log(utilisateur)
        } catch (error) {
            console.error('Error fetching data:', error);
        }
        setLoading(false);
    };


  useEffect(() => {
    fetchData()
  }, [])
  
  return (
<div className="min-h-screen py-10 px-4">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-extrabold text-blue-900 mb-10 text-center drop-shadow">Employee Dashboard</h1>
                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <span className="text-lg text-gray-500 animate-pulse">Chargement...</span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
                            <span className="text-5xl mb-4 text-blue-600">👥</span>
                            <h2 className="text-xl font-bold mb-2">Jour du congres</h2>
                            <p className="text-3xl font-extrabold text-blue-900">{utilisateur.soldCongre}</p>
                            <span className="text-gray-500 mt-2">Jour reste</span>
                        </div>
                        <div></div>
                        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
                            <span className="text-5xl mb-4 text-yellow-500">📝</span>
                            <h2 className="text-xl font-bold mb-2">Demandes</h2>
                            <p className="text-3xl font-extrabold text-yellow-700">{congre.length}</p>
                            <span className="text-gray-500 mt-2">demandes enregistrées</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
  )
}
