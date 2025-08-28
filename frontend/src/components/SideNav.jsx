
import React from 'react';
import { NavLink, useNavigate } from 'react-router';

export default function SideNav() {
    const navigation = useNavigate();
    const disconnect = () => {
        // Logic to disconnect the user
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigation('/login');
    };

    return (
        <nav className="h-screen w-64 bg-blue-900 text-white  shadow-lg fixed " >
            <div className="flex items-center justify-center h-20 border-b border-blue-800">
                <span className="text-2xl font-bold tracking-wide">RH Dashboard</span>
      </div>
      <ul className="flex-1 py-6 space-y-2">
        <li>
          <NavLink to="/admin" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/admin/demandes" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Demandes Congé</NavLink>
        </li>
        <li>
          <NavLink to="/admin/departement" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Départements</NavLink>
        </li>
        <li>
          <NavLink to="/admin/utilisateurs" className="block py-2 px-6 rounded hover:bg-blue-800 transition">Utilisateurs</NavLink>
        </li>
      </ul>
      <div className="p-6 border-t border-blue-800">
        <button className="w-full py-2 bg-red-500 rounded hover:bg-red-600 transition" onClick={disconnect} >Déconnexion</button>
      </div>
    </nav>
  );
}
