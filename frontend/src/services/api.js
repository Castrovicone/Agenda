import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactosService = {
  // Obtener todos los contactos
  getContactos: () => api.get('/contactos/'),
  
  // Obtener un contacto por ID
  getContacto: (id) => api.get(`/contactos/${id}`),
  
  // Crear nuevo contacto
  createContacto: (contacto) => api.post('/contactos/', contacto),
  
  // Actualizar contacto
  updateContacto: (id, contacto) => api.put(`/contactos/${id}`, contacto),
  
  // Eliminar contacto
  deleteContacto: (id) => api.delete(`/contactos/${id}`),
};

export default api;