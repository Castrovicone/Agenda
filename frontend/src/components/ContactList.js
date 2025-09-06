import React from 'react';

function ContactList({ contactos }) {
    return (
        <div>
            <h3>Contactos Guardados</h3>
            <ul>
                {contactos.length > 0 ? (
                    contactos.map((contacto) => (
                        <li key={contacto.id}>
                            <strong>{contacto.nombre}</strong> ({contacto.email}) - {contacto.telefono}
                        </li>
                    ))
                ) : (
                    <p>No hay contactos para mostrar.</p>
                )}
            </ul>
        </div>
    );
}

export default ContactList;