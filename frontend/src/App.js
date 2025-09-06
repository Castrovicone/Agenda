import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css'; // Opcional: para estilos

function App() {
    const [contactos, setContactos] = useState([]);

    // Función para obtener los contactos de la API
    const fetchContactos = useCallback(async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/contactos/');
            setContactos(response.data);
        } catch (error) {
            console.error("Error al obtener los contactos:", error);
        }
    }, []);

    // useEffect para cargar los contactos al iniciar el componente
    useEffect(() => {
        fetchContactos();
    }, [fetchContactos]);

    return (
        <div className="App">
            <header className="App-header">
                <h1>Agenda de Contactos</h1>
                <ContactForm onContactAdded={fetchContactos} />
                <hr />
                <ContactList contactos={contactos} />
            </header>
        </div>
    );
}

export default App;