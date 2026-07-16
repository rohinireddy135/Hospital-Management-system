import React, { useState, useEffect } from 'react';
import { AppointmentService, PatientService, DoctorService } from '../services/HospitalService';

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ patientId: '', doctorId: '', appointmentDateTime: '', reason: '' });
  const [message, setMessage] = useState(null);

  const loadAll = () => {
    AppointmentService.getAll().then((res) => setAppointments(res.data)).catch(() => {});
    PatientService.getAll().then((res) => setPatients(res.data)).catch(() => {});
    DoctorService.getAll().then((res) => setDoctors(res.data)).catch(() => {});
  };

  useEffect(loadAll, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, patientId: parseInt(form.patientId), doctorId: parseInt(form.doctorId) };
    AppointmentService.book(payload)
      .then(() => {
        setMessage({ type: 'success', text: 'Appointment booked.' });
        setForm({ patientId: '', doctorId: '', appointmentDateTime: '', reason: '' });
        loadAll();
      })
      .catch((err) => setMessage({ type: 'error', text: err.response?.data?.message || 'Could not book appointment.' }));
  };

  const handleStatusChange = (id, status) => {
    AppointmentService.updateStatus(id, status)
      .then(() => loadAll())
      .catch(() => setMessage({ type: 'error', text: 'Failed to update status.' }));
  };

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    AppointmentService.cancel(id)
      .then(() => loadAll())
      .catch(() => setMessage({ type: 'error', text: 'Failed to cancel appointment.' }));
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
        <h2 style={{ marginBottom: 16 }}>Book Appointment</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <select name="patientId" value={form.patientId} onChange={handleChange} required style={inputStyle}>
            <option value="">Select Patient</option>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select name="doctorId" value={form.doctorId} onChange={handleChange} required style={inputStyle}>
            <option value="">Select Doctor</option>
            {doctors.map((d) => <option key={d.id} value={d.id}>Dr. {d.name} ({d.specialization})</option>)}
          </select>
          <input name="appointmentDateTime" type="datetime-local" value={form.appointmentDateTime} onChange={handleChange} required style={inputStyle} />
          <input name="reason" placeholder="Reason for visit" value={form.reason} onChange={handleChange} style={inputStyle} />
        </div>
        <button type="submit" style={{ ...btnPrimary, marginTop: 14 }}>Book Appointment</button>
      </form>

      <div style={{ background: 'white', borderRadius: 10, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <h2 style={{ marginBottom: 16 }}>All Appointments ({appointments.length})</h2>
        {appointments.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: 24 }}>No appointments scheduled.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>{['Patient', 'Doctor', 'Date & Time', 'Reason', 'Status', 'Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td style={tdStyle}>{a.patient?.name}</td>
                  <td style={tdStyle}>Dr. {a.doctor?.name}</td>
                  <td style={tdStyle}>{new Date(a.appointmentDateTime).toLocaleString()}</td>
                  <td style={tdStyle}>{a.reason || '-'}</td>
                  <td style={tdStyle}>
                    <span style={statusBadge(a.status)}>{a.status}</span>
                  </td>
                  <td style={{ ...tdStyle, display: 'flex', gap: 8 }}>
                    {a.status === 'SCHEDULED' && (
                      <>
                        <button onClick={() => handleStatusChange(a.id, 'COMPLETED')} style={btnEdit}>Complete</button>
                        <button onClick={() => handleCancel(a.id)} style={btnDelete}>Cancel</button>
                      </>
                    )}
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

const statusBadge = (status) => ({
  padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600,
  background: status === 'COMPLETED' ? '#dcfce7' : status === 'CANCELLED' ? '#fee2e2' : '#dbeafe',
  color: status === 'COMPLETED' ? '#166534' : status === 'CANCELLED' ? '#991b1b' : '#1e40af',
});

const inputStyle = { padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, width: '100%' };
const btnPrimary = { background: '#0d9488', color: 'white', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' };
const btnEdit = { background: '#fef3c7', color: '#92400e', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer' };
const btnDelete = { background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer' };
const thStyle = { textAlign: 'left', padding: '10px 12px', fontSize: 12, color: '#6b7280', textTransform: 'uppercase', borderBottom: '1px solid #f0f1f3' };
const tdStyle = { padding: '10px 12px', fontSize: 14, borderBottom: '1px solid #f0f1f3' };

export default AppointmentsPage;
