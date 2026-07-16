import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    padding: '10px 16px',
    borderRadius: '6px',
    background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
    fontWeight: 600,
    fontSize: '14px',
  });

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #0f766e, #0d9488)',
      color: 'white',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px',
    }}>
      <div style={{ fontSize: '20px', fontWeight: 700 }}>🏥 Hospital Management System</div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <NavLink to="/" style={linkStyle} end>Patients</NavLink>
        <NavLink to="/doctors" style={linkStyle}>Doctors</NavLink>
        <NavLink to="/appointments" style={linkStyle}>Appointments</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
