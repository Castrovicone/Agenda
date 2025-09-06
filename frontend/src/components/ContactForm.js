import React, { useState } from 'react';
import axios from 'axios';

function ContactForm({ onContactAdded }) {
    const [nombre, setNombre] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const nuevoContacto = { nombre, telefono, email };
            await axios.post('http://127.0.0.1:8000/contactos/', nuevoContacto);
            // Limpiar form
            setNombre('');
            setTelefono('');
            setEmail('');
            onContactAdded();
        } catch (error) {
            console.error("Error al agregar el contacto:", error);
            setError(error.response?.data?.detail || "No se pudo agregar el contacto.");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <h3>Agregar Nuevo Contacto</h3>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" required />
            <input type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Teléfono" required />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
            <button type="submit">Guardar Contacto</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
}

export default ContactForm;