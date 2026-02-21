# app.py - Eduverse Academy API
from flask import Flask, jsonify
from flask_cors import CORS
from flask_migrate import Migrate
import os

def create_app():
    app = Flask(__name__)
    
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY') or 'dev-key-eduverse-2025'
    app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:@localhost/eduverse_db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['DEBUG'] = True
    
    CORS(app, resources={r"/api/*": {
    "origins": ["http://localhost:3000", "http://127.0.0.1:3000",
                "http://localhost:5500", "http://127.0.0.1:5500"],
    "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    "allow_headers": ["Content-Type", "Authorization"]
    }})
    
    from models import db
    db.init_app(app)
    
    migrate = Migrate(app, db)
    
    with app.app_context():
        from models import User, Course, Subscription
        db.create_all()
    
    from routes import api
    app.register_blueprint(api, url_prefix='/api')
    
    @app.route('/')
    def home():
        return jsonify({
            'service': 'Eduverse Academy API',
            'version': '1.0.0',
            'status': 'running',
            'endpoints': {
                'health': '/api/health',
                'register': '/api/auth/register',
                'login': '/api/auth/login',
                'formations': '/api/formations',
                'stats': '/api/stats'
            }
        })
    
    return app

if __name__ == '__main__':
    app = create_app()
    print("=" * 50)
    print("  EDUVERSE ACADEMY API")
    print("=" * 50)
    print("  URL: http://localhost:5000")
    print("  Health: http://localhost:5000/api/health")
    print("=" * 50)
    app.run(host='0.0.0.0', port=5000, debug=True)
