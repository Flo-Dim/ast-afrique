from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import contact, apply
from .database import engine, Base
import os

# create tables if not exist (simple approach)
Base.metadata.create_all(bind=engine)

app = FastAPI(title='AST Afrique API')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:5173','http://localhost:3000','*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

api_prefix = os.getenv('API_PREFIX','/api')
app.include_router(contact.router, prefix=api_prefix)
app.include_router(apply.router, prefix=api_prefix)

@app.get('/')
def root():
    return {'message':'AST Afrique API'}
