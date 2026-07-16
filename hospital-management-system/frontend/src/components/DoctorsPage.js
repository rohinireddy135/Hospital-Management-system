import React, { useState, useEffect } from 'react';
import { DoctorService } from '../services/HospitalService';

const emptyForm = { name: '', specialization: '', phone: '', email: '', availableDays: '', availableTimeStart: '', availableTimeEnd: '' };

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({});

  const load = () => {
    DoctorService.getAll()
      .then((res) => setDoctors(res.data))
      .catch(() => setMessage({ type: 'error', text: 'Could not load doctors. Is the backend running?' }));
  };

  useEffect(load, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    const request = editingId ? DoctorService.update(editingId, form) : DoctorService.create(form);
    request
      .then(() => {
        setMessage({ type: 'success', text: editingId ? 'Doctor updated.' : 'Doctor added.' });
        setForm(emptyForm);
        setEditingId(null);
        load();
      })
      .catch((err) => {
        if (err.response?.status === 400) setErrors(err.response.data);
        else setMessage({ type: 'error', text: err.response?.data?.message || 'Something went wrong.' });
      });
  };

  const handleEdit = (doctor) => { setForm(doctor); setEditingId(doctor.id); };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    DoctorService.delete(id)
      .then(() => { setMessage({ type: 'success', text: 'Doctor deleted.' }); load(); })
      .catch(() => setMessage({ type: 'error', text: 'Failed to delete doctor.' }));
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 16px 60px' }}>
      {message && (
        <div onClick={() => setMessage(null)} style={{
          padding: '12px 16px', borderRadius: 6, marginBottom: 16, cursor: 'pointer', fontSize: 14,
          background: message.type === 'success' ? '#dcfce7' : '#fee2e2',
          color: message.type === 'success' ? '#166534' : '#991b1b',
        }}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 10, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', marginBottom: 24 }}>
        <h2 style={{ marginBottom: 16 }}>{editingId ? 'Edit Doctor' : 'Add New Doctor'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <div>
            <input name="name" placeholder="Doctor Name" value={form.name} onChange={handleChange} required style={inputStyle} />
            {errors.name && <span style={errorStyle}>{errors.name}</span>}
          </div>
          <div>
            <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} required style={inputStyle} />
            {errors.specialization && <span style={errorStyle}>{errors.specialization}</span>}
          </div>
          <div>
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required style={inputStyle} />
            {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
          </div>
          <div>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} style={inputStyle} />
          </div>
          <div>
            <input name="availableDays" placeholder="Available Days (e.g. MON,WED,FRI)" value={form.availableDays} onChange={handleChange} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input name="availableTimeStart" type="time" value={form.availableTimeStart} onChange={handleChange} style={inputStyle} />
            <input name="availableTimeEnd" type="time" value={form.availableTimeEnd} onChange={handleChange} style={inputStyle} />
          </div>
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
          <button type="submit" style={btnPrimary}>{editingId ? 'Update Doctor' : 'Add Doctor'}</button>
          {editingId && (
            <button type="button" style={btnSecondary} onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>
          )}
        </div>
      </form>

      <div style={{ background: 'white', borderRadius: 10, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <h2 style={{ marginBottom: 16 }}>Doctors ({doctors.length})</h2>
        {doctors.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: 24 }}>No doctors found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>{['Name', 'Specialization', 'Phone', 'Available Days', 'Hours', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {doctors.map((d) => (
                <tr key={d.id}>
                  <td style={tdStyle}>Dr. {d.name}</td>
                  <td style={tdStyle}>{d.specialization}</td>
                  <td style={tdStyle}>{d.phone}</td>
                  <td style={tdStyle}>{d.availableDays || '-'}</td>
                  <td style={tdStyle}>{d.availableTimeStart && d.availableTimeEnd ? `${d.availableTimeStart} - ${d.availableTimeEnd}` : '-'}</td>
                  <td style={{ ...tdStyle, display: 'flex', gap: 8 }}>
                    <button onClick={() => handleEdit(d)} style={btnEdit}>Edit</button>
                    <button onClick={() => handleDelete(d.id)} style={btnDelete}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const inputStyle = { padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, width: '100%' };
const errorStyle = { color: '#dc2626', fontSize: 12 };
const btnPrimary = { background: '#0d9488', color: 'white', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' };
const btnSecondary = { background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' };
const btnEdit = { background: '#fef3c7', color: '#92400e', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer' };
const btnDelete = { background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer' };
const thStyle = { textAlign: 'left', padding: '10px 12px', fontSize: 12, color: '#6b7280', textTransform: 'uppercase', borderBottom: '1px solid #f0f1f3' };
const tdStyle = { padding: '10px 12px', fontSize: 14, borderBottom: '1px solid #f0f1f3' };

export default DoctorsPage;
