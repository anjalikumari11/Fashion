
import './App.css'
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Login from './pages/admin/Login';
import Register from './pages/admin/Register';
import DashboardHomePage from './pages/dashboard/DashboardHomePage';
import ProtectedRoute from './pages/dashboard/ProtectedRoute';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardHomePage />
          </ProtectedRoute>
        }
        />
      </Routes>
    </Router>

  )
}

export default App
