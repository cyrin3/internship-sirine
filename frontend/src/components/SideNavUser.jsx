import React from 'react'
import { NavLink, useNavigate } from 'react-router';

export default function SideNavUser() {
        const navigation = useNavigate();
    const disconnect = () => {
        // Logic to disconnect the user
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigation('/login');
    };
  return (
     <nav className="h-screen w-64 bg-blue-900 text-white flex flex-col shadow-lg  ">
        <div className="flex items-center justify-center h-20 border-b border-blue-800">
        <span className="text-2xl font-bold tracking-wide">Employee Dashboard</span>
      </div>
      <ul className="flex-1 py-6 space-y-2">
        <li>
          <NavLink to="/dashbored" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/dashbored/demandes" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Mes Demandes Congé</NavLink>
        </li>
      </ul>
      <div className="p-6 border-t border-blue-800">
        <button className="w-full py-2 bg-red-500 rounded hover:bg-red-600 transition" onClick={disconnect} >Déconnexion</button>
      </div>
    </nav>
  )
}
