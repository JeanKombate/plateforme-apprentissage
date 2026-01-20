# routes.py - VERSION SIMPLIFIÉE
from flask import Blueprint, request, jsonify
from datetime import datetime

api = Blueprint('api', __name__)

# ========== ENDPOINTS DE BASE ==========
@api.route('/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'service': 'EduverseA API'
    })

@api.route('/test')
def test_endpoint():
    return jsonify({
        'success': True,
        'message': 'API is fully functional!',
        'data': {'version': '1.0.0'}
    })

# ========== AUTHENTIFICATION  ==========
@api.route('/auth/register', methods=['POST'])
def register():
    from models.user import User, db
    
    data = request.json
    if not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Email et mot de passe requis'}), 400
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email déjà utilisé'}), 400
    
    user = User(
        email=data['email'],
        first_name=data.get('first_name', ''),
        last_name=data.get('last_name', '')
    )
    user.set_password(data['password'])
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({
        'success': True,
        'user': user.to_dict()
    }), 201

@api.route('/auth/login', methods=['POST'])
def login():
    data = request.json if request.is_json else request.form
    return jsonify({
        'success': True,
        'token': 'simulated-jwt-token-12345',
        'user': {
            'id': 1,
            'email': data.get('email', 'user@example.com'),
            'role': 'student'
        }
    })

# ========== FORMATIONS (SIMULÉES) ==========
@api.route('/formations', methods=['GET'])
def get_formations():
    formations = [
        {
            'id': 1,
            'title': 'Développement Web Fullstack',
            'description': 'Apprenez à créer des sites web modernes',
            'price': 299,
            'duration': '3 mois'
        },
        {
            'id': 2,
            'title': 'Data Science avec Python',
            'description': 'Maîtrisez l\'analyse de données',
            'price': 399,
            'duration': '4 mois'
        },
        {
            'id': 3,
            'title': 'Marketing Digital',
            'description': 'Stratégies digitales pour entreprises',
            'price': 249,
            'duration': '2 mois'
        }
    ]
    return jsonify({
        'success': True,
        'count': len(formations),
        'formations': formations
    })

# ========== ENDPOINTS SUPPLÉMENTAIRES ==========
@api.route('/stats', methods=['GET'])
def get_stats():
    return jsonify({
        'success': True,
        'stats': {
            'total_students': 150,
            'active_courses': 8,
            'completion_rate': 87,
            'satisfaction_score': 4.8
        }
    })

@api.route('/contact', methods=['POST'])
def contact():
    data = request.json if request.is_json else request.form
    return jsonify({
        'success': True,
        'message': 'Message reçu avec succès',
        'data': {
            'name': data.get('name'),
            'email': data.get('email'),
            'received_at': datetime.now().isoformat()
        }
    })

# Dans routes.py, ajoute ces endpoints :

@api.route('/subscriptions', methods=['POST'])
def create_subscription():
    data = request.json if request.is_json else request.form
    return jsonify({
        'success': True,
        'message': 'Abonnement créé (simulé)',
        'subscription': {
            'id': 101,
            'user_id': data.get('user_id'),
            'plan_type': data.get('plan_type', 'basic'),
            'status': 'active',
            'created_at': datetime.now().isoformat(),
            'expires_at': (datetime.now().replace(month=datetime.now().month + 1)).isoformat()
        }
    })

@api.route('/payments/process', methods=['POST'])
def process_payment():
    data = request.json if request.is_json else request.form
    return jsonify({
        'success': True,
        'message': 'Paiement traité avec succès',
        'transaction': {
            'id': f"txn_{int(datetime.now().timestamp())}",
            'amount': data.get('amount', 0),
            'currency': 'EUR',
            'status': 'completed',
            'payment_method': data.get('payment_method', 'card'),
            'timestamp': datetime.now().isoformat()
        }
    })