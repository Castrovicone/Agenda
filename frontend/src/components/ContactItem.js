import React from 'react';

const ContactoItem = ({ contacto, onEdit, onDelete }) => {
  return (
    <div className="contacto-item">
      <div className="contacto-info">
        <h3>{contacto.nombre}</h3>
        <p>📞 {contacto.telefono}</p>
        {contacto.email && <p>📧 {contacto.email}</p>}
      </div>
      
      <div className="contacto-actions">
        <button onClick={() => onEdit(contacto)}>Editar</button>
        <button onClick={() => onDelete(contacto.id)}>Eliminar</button>
      </div>
    </div>
  );
};

export default ContactoItem;