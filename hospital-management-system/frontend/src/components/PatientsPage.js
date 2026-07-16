import React, { useState, useEffect } from 'react';
import { PatientService } from '../services/HospitalService';

const emptyForm = { name: '', age: '', gender: '', phone: '', email: '', address: '', medicalHistory: '' };

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({});

  const load = (query = '') => {
    PatientService.getAll(query)
      .then((res) => setPatients(res.data))
      .catch(() => setMessage({ type: 'error', text: 'Could not load patients. Is the backend running?' }));
  };

  useEffect(() => {
    const t = setTimeout(() => load(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    const payload = { ...form, age: parseInt(form.age) };
    const request = editingId ? PatientService.update(editingId, payload) : PatientService.create(payload);

    request
      .then(() => {
        setMessage({ type: 'success', text: editingId ? 'Patient updated.' : 'Patient added.' });
        setForm(emptyForm);
        setEditingId(null);
        load(search);
      })
      .catch((err) => {
        if (err.response?.status === 400) setErrors(err.response.data);
        else setMessage({ type: 'error', text: err.response?.data?.message || 'Something went wrong.' });
      });
  };

  const handleEdit = (patient) => {
    setForm(patient);
    setEditingId(patient.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this patient?')) return;
    PatientService.delete(id)
      .then(() => { setMessage({ type: 'success', text: 'Patient deleted.' }); load(search); })
      .catch(() => setMessage({ type: 'error', text: 'Failed to delete patient.' }));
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
        <h2 style={{ marginBottom: 16 }}>{editingId ? 'Edit Patient' : 'Add New Patient'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <div>
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required style={inputStyle} />
            {errors.name && <span style={errorStyle}>{errors.name}</span>}
          </div>
          <div>
            <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required style={inputStyle} />
            {errors.age && <span style={errorStyle}>{errors.age}</span>}
          </div>
          <div>
            <select name="gender" value={form.gender} onChange={handleChange} required style={inputStyle}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <span style={errorStyle}>{errors.gender}</span>}
          </div>
          <div>
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required style={inputStyle} />
            {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
          </div>
          <div>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} style={inputStyle} />
          </div>
          <div>
            <input name="address" placeholder="Address" value={form.address} onChange={handleChange} style={inputStyle} />
          </div>
        </div>
        <textarea name="medicalHistory" placeholder="Medical History" value={form.medicalHistory} onChange={handleChange}
          style={{ ...inputStyle, width: '100%', marginTop: 14, minHeight: 60 }} />
        <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
          <button type="submit" style={btnPrimary}>{editingId ? 'Update Patient' : 'Add Patient'}</button>
          {editingId && (
            <button type="button" style={btnSecondary} onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>
          )}
        </div>
      </form>

      <div style={{ background: 'white', borderRadius: 10, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <h2>Patients ({patients.length})</h2>
          <input placeholder="Search by name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...inputStyle, minWidth: 240 }} />
        </div>
        {patients.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: 24 }}>No patients found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>{['Name', 'Age', 'Gender', 'Phone', 'Email', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id}>
                  <td style={tdStyle}>{p.name}</td>
                  <td style={tdStyle}>{p.age}</td>
                  <td style={tdStyle}>{p.gender}</td>
                  <td style={tdStyle}>{p.phone}</td>
                  <td style={tdStyle}>{p.email || '-'}</td>
                  <td style={{ ...tdStyle, display: 'flex', gap: 8 }}>
                    <button onClick={() => handleEdit(p)} style={btnEdit}>Edit</button>
                    <button onClick={() => handleDelete(p.id)} style={btnDelete}>Delete</button>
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

export default PatientsPage;
