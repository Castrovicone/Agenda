import React, { useState } from 'react';
import { contactosService } from '../services/api';

const ContactoForm = ({ contacto, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: contacto?.nombre || '',
    telefono: contacto?.telefono || '',
    email: contacto?.email || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (contacto) {
        await contactosService.updateContacto(contacto.id, formData);
      } else {
        await contactosService.createContacto(formData);
      }
      onSave();
      setFormData({ nombre: '', telefono: '', email: '' });
    } catch (error) {
      console.error('Error al guardar contacto:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="contacto-form">
      <h3>{contacto ? 'Editar Contacto' : 'Nuevo Contacto'}</h3>
      
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
      />
      
      <input
        type="tel"
        name="telefono"
        placeholder="Teléfono"
        value={formData.telefono}
        onChange={handleChange}
        required
      />
      
      <input
        type="email"
        name="email"
        placeholder="Email (opcional)"
        value={formData.email}
        onChange={handleChange}
      />
      
      <div className="form-buttons">
        <button type="submit">Guardar</button>
        {contacto && <button type="button" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  );
};

export default ContactoForm;