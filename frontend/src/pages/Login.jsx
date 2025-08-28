
import { jwtDecode } from 'jwt-decode';
import React, { useState } from 'react';
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse  ] = useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Logging in with:', { email, motDePasse });
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, motDePasse }),
    });
    const data = await response.json();
    if (!response.ok) {
      alert('Login failed');
    } else {
      console.log('Login successful:', data);
      localStorage.setItem('token', data.token);
      const {role}=jwtDecode(data.token)
      if ( role && role === 'responsable') {
        // Redirect to dashboard or another page
        navigate('/admin');
      } else if (role === 'utilisateur') {
        navigate('/dashbored');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Connexion</h2>
        <form  className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              id="password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            
          </div>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full py-2 px-4 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition duration-200"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
