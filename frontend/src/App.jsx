import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Login from './pages/Login';
import Dashbored from './pages/Dashbored';
import AdminDashbored from './pages/AdminDashbored';
import AdminHome from './components/AdminHome';
import Departement from './components/Departement';
import Utilisateures from './components/Utilisateures';
import Demands from './components/Demands';
import UserHome from './components/UserHome';
import UserProfile from './components/UserProfile';
import UserDemand from './components/UserDemand';

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/dashbored' element={<Dashbored />} >
          <Route index element={<UserHome />} />
          <Route path='demandes' element={<UserDemand />} />
        </Route>
        <Route path='/admin' element={<AdminDashbored />}>
          <Route index element={<AdminHome />} />
          <Route path='departement' element={<Departement />} />
          <Route path='utilisateurs' element={<Utilisateures />} />
          <Route path='demandes' element={<Demands />} />
        </Route>
        <Route path='*' element={<Login />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
