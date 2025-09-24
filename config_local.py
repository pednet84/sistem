"""
Configuração para ambiente local - PostgreSQL
"""
import os

class Config:
    # PostgreSQL Local - ajuste conforme sua configuração
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or \
        'postgresql://pedro:2009Piter@localhost:5432/bg_remover'
    
    # Secret key para sessões
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'your-super-secret-key-here'
    
    # Upload settings
    UPLOAD_FOLDER = 'uploads'
    PROCESSED_FOLDER = 'processed'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB
    
    # Database options
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_recycle": 300,
        "pool_pre_ping": True,
    }
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False
