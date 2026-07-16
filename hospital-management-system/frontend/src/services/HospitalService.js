import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

export const PatientService = {
  getAll: (search = '') => axios.get(`${BASE_URL}/patients`, { params: search ? { search } : {} }),
  getById: (id) => axios.get(`${BASE_URL}/patients/${id}`),
  create: (patient) => axios.post(`${BASE_URL}/patients`, patient),
  update: (id, patient) => axios.put(`${BASE_URL}/patients/${id}`, patient),
  delete: (id) => axios.delete(`${BASE_URL}/patients/${id}`),
};

export const DoctorService = {
  getAll: (specialization = '') => axios.get(`${BASE_URL}/doctors`, { params: specialization ? { specialization } : {} }),
  getById: (id) => axios.get(`${BASE_URL}/doctors/${id}`),
  create: (doctor) => axios.post(`${BASE_URL}/doctors`, doctor),
  update: (id, doctor) => axios.put(`${BASE_URL}/doctors/${id}`, doctor),
  delete: (id) => axios.delete(`${BASE_URL}/doctors/${id}`),
};

export const AppointmentService = {
  getAll: (patientId = null) => axios.get(`${BASE_URL}/appointments`, { params: patientId ? { patientId } : {} }),
  book: (appointment) => axios.post(`${BASE_URL}/appointments`, appointment),
  updateStatus: (id, status) => axios.put(`${BASE_URL}/appointments/${id}/status`, { status }),
  cancel: (id) => axios.delete(`${BASE_URL}/appointments/${id}`),
};
