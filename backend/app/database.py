import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

load_dotenv()

USER = os.getenv('DB_USER','root')
PASS = os.getenv('DB_PASSWORD','')
HOST = os.getenv('DB_HOST','127.0.0.1')
PORT = os.getenv('DB_PORT','3306')
NAME = os.getenv('DB_NAME','ast_afrique')

DATABASE_URL = f"mysql+mysqlconnector://{USER}:{PASS}@{HOST}:{PORT}/{NAME}?charset=utf8mb4"

engine = create_engine(DATABASE_URL, echo=False, future=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
