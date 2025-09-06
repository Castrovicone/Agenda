import React, { useState, useEffect } from 'react';
import { contactosService } from './services/api';
import ContactoForm from './components/ContactoForm';
import ContactoList from './components/ContactoList';
import './App.css';

function App() {
  const [contactos, setContactos] = useState([]);
  const [editingContacto, setEditingContacto] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadContactos();
  }, []);

  const loadContactos = async () => {
    try {
      const response = await contactosService.getContactos();
      setContactos(response.data);
    } catch (error) {
      console.error('Error al cargar contactos:', error);
    }
  };

  const handleCreate = () => {
    setEditingContacto(null);
    setShowForm(true);
  };

  const handleEdit = (contacto) => {
    setEditingContacto(contacto);
    setShowForm(true);
  };

  const handleSave = () => {
    setShowForm(false);
    setEditingContacto(null);
    loadContactos();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingContacto(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este contacto?')) {
      try {
        await contactosService.deleteContacto(id);
        loadContactos();
      } catch (error) {
        console.error('Error al eliminar contacto:', error);
      }
    }
  };

  return (
    <div className="App">
      <header>
        <h1>📒 Agenda de Contactos</h1>
        <button onClick={handleCreate}>➕ Nuevo Contacto</button>
      </header>

      <main>
        {showForm ? (
          <ContactoForm
            contacto={editingContacto}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <ContactoList
            contactos={contactos}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;