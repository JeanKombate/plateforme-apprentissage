# Dans config/settings.py
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    # SQLite (développement)
    #SQLALCHEMY_DATABASE_URI = 'sqlite:///eduverse.db'
    
    # MySQL/PostgreSQL (production)
     SQLALCHEMY_DATABASE_URI = f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASS')}@{os.getenv('DB_HOST')}/{os.getenv('DB_NAME')}"