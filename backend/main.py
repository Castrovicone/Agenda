from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from typing import List, Optional

# Configuración de SQLite (sin usuario/contraseña)
DATABASE_URL = "sqlite:///./agenda.db"
# Se creará automáticamente el archivo agenda.db en tu carpeta

Base = declarative_base()

# Modelo de base de datos
class ContactoDB(Base):
    __tablename__ = "contactos"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    nombre = Column(String(100), index=True, nullable=False)
    telefono = Column(String(20), nullable=False)
    email = Column(String(100), nullable=True)

# Modelo Pydantic
class ContactoCreate(BaseModel):
    nombre: str
    telefono: str
    email: Optional[str] = None

class Contacto(ContactoCreate):
    id: int
    
    class Config:
        orm_mode = True

# Crear engine y sesiones
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Dependency para obtener la sesión de la BD
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()

@app.on_event("startup")
def startup():
    # Crear las tablas si no existen
    Base.metadata.create_all(bind=engine)
    print("✅ Tablas creadas correctamente en SQLite")
    print("📁 Base de datos: agenda.db")

# Endpoints
@app.get("/")
def read_root():
    return {"Castro-Escorcia": "Agenda de Contactos con SQLite: No tenemos usuario MYSQL :("}

@app.post("/contactos/", response_model=Contacto)
def crear_contacto(contacto: ContactoCreate, db: Session = Depends(get_db)):
    try:
        db_contacto = ContactoDB(**contacto.dict())
        db.add(db_contacto)
        db.commit()
        db.refresh(db_contacto)
        return db_contacto
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error al crear contacto: {str(e)}")

@app.get("/contactos/", response_model=List[Contacto])
def obtener_contactos(db: Session = Depends(get_db)):
    try:
        return db.query(ContactoDB).all()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener contactos: {str(e)}")

@app.get("/contactos/{contacto_id}", response_model=Contacto)
def obtener_contacto(contacto_id: int, db: Session = Depends(get_db)):
    try:
        contacto = db.query(ContactoDB).filter(ContactoDB.id == contacto_id).first()
        if contacto is None:
            raise HTTPException(status_code=404, detail="Contacto no encontrado")
        return contacto
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener contacto: {str(e)}")

@app.put("/contactos/{contacto_id}", response_model=Contacto)
def actualizar_contacto(contacto_id: int, contacto_actualizado: ContactoCreate, db: Session = Depends(get_db)):
    try:
        contacto = db.query(ContactoDB).filter(ContactoDB.id == contacto_id).first()
        if contacto is None:
            raise HTTPException(status_code=404, detail="Contacto no encontrado")
        
        for key, value in contacto_actualizado.dict().items():
            setattr(contacto, key, value)
        
        db.commit()
        db.refresh(contacto)
        return contacto
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error al actualizar contacto: {str(e)}")

@app.delete("/contactos/{contacto_id}")
def eliminar_contacto(contacto_id: int, db: Session = Depends(get_db)):
    try:
        contacto = db.query(ContactoDB).filter(ContactoDB.id == contacto_id).first()
        if contacto is None:
            raise HTTPException(status_code=404, detail="Contacto no encontrado")
        
        db.delete(contacto)
        db.commit()
        return {"message": "Contacto eliminado correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error al eliminar contacto: {str(e)}")