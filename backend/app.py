# app.py - VERSION CORRIGÉE
from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os

# Initialiser les extensions
db = SQLAlchemy()
migrate = Migrate()

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY') or 'dev-key-change-me'
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL') or 'sqlite:///eduverse.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['DEBUG'] = True
    
    # Initialiser les extensions avec l'app
    CORS(app)
    db.init_app(app)
    migrate.init_app(app, db)
    
    # === IMPORT DES ROUTES ===
    # Solution garantie pour importer routes
    try:
        # Essayer d'importer depuis routes.py
        from routes import api
        app.register_blueprint(api, url_prefix='/api')
        print("✅ Routes chargées depuis routes.py")
    except ImportError as e:
        print(f"⚠️  Erreur import routes: {e}")
        print("📝 Création d'un blueprint minimal...")
        
        # Créer un blueprint minimal
        from flask import Blueprint
        api = Blueprint('api', __name__)
        
        @api.route('/health')
        def health():
            return jsonify({'status': 'healthy', 'message': 'API minimaliste'})
        
        @api.route('/test')
        def test():
            return jsonify({'message': 'Test réussi!'})
        
        app.register_blueprint(api, url_prefix='/api')
    
    # Routes de base
    @app.route('/')
    def home():
        return jsonify({
            'service': 'Eduverse Academy API',
            'version': '1.0.0',
            'endpoints': [
                {'url': '/api/health', 'method': 'GET', 'description': 'Health check'},
                {'url': '/api/test', 'method': 'GET', 'description': 'Test endpoint'},
                {'url': '/api/auth/register', 'method': 'POST', 'description': 'Inscription'},
                {'url': '/api/auth/login', 'method': 'POST', 'description': 'Connexion'}
            ]
        })
    
    return app

if __name__ == '__main__':
    app = create_app()
    from models import User, Course, Subscription
    print("=" * 60)
    print("🚀 EDUVERSE ACADEMY API - VERSION CORRIGÉE")
    print("=" * 60)
    print("📍 URL principale: http://localhost:5000")
    print("🔗 Documentation API: http://localhost:5000/")
    print("🩺 Health check: http://localhost:5000/api/health")
    print("🧪 Test endpoint: http://localhost:5000/api/test")
    print("=" * 60)
    
    app.run(host='0.0.0.0', port=5000, debug=True)