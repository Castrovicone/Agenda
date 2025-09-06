import os
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.ext.declarative import declarative_base
from pydantic import BaseModel, EmailStr
from dotenv import load_dotenv
from typing import List

# --- Configuración de la Base de Datos ---
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- Modelo de la Base de Datos (SQLAlchemy) ---
class Contacto(Base):
    agenda = "contactos"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    telefono = Column(String(20), nullable=False)
    email = Column(String(100), unique=True, nullable=False, index=True)

# Esquema para la creación de un contacto
class ContactoCreate(BaseModel):
    nombre: str
    telefono: str
    email: EmailStr

# Esquema para la lectura de un contacto (incluye el ID)
class ContactoSchema(ContactoCreate):
    id: int
    class Config:
        orm_mode = True # Permite que Pydantic lea datos desde modelos ORM

# --- Inicialización de FastAPI ---
app = FastAPI(title="API de Agenda de Contactos")

# Configuración de CORS para permitir peticiones desde el frontend de React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Lógica de la Base de Datos ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Endpoints de la API ---

@app.post("/contactos/", response_model=ContactoSchema, status_code=201)
def crear_contacto(contacto: ContactoCreate, db: Session = Depends(get_db)):
    """
    Crea un nuevo contacto en la base de datos.
    """
    db_contacto = db.query(Contacto).filter(Contacto.email == contacto.email).first()
    if db_contacto:
        raise HTTPException(status_code=400, detail="El correo electrónico ya está registrado")

    nuevo_contacto = Contacto(**contacto.dict())
    db.add(nuevo_contacto)
    db.commit()
    db.refresh(nuevo_contacto)
    return nuevo_contacto

@app.get("/contactos/", response_model=List[ContactoSchema])
def obtener_contactos(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Obtiene una lista de todos los contactos.
    """
    contactos = db.query(Contacto).offset(skip).limit(limit).all()
    return contactos