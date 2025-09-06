import React from 'react';
import ContactoItem from './ContactoItem';

const ContactoList = ({ contactos, onEdit, onDelete }) => {
  if (contactos.length === 0) {
    return <p>No hay contactos guardados</p>;
  }

  return (
    <div className="contacto-list">
      <h2>Lista de Contactos</h2>
      {contactos.map(contacto => (
        <ContactoItem
          key={contacto.id}
          contacto={contacto}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ContactoList;