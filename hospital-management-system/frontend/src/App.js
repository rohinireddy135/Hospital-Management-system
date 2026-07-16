import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PatientsPage from './components/PatientsPage';
import DoctorsPage from './components/DoctorsPage';
import AppointmentsPage from './components/AppointmentsPage';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<PatientsPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
      </Routes>
    </div>
  );
}

export default App;
