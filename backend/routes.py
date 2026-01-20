# routes.py - API Routes
from flask import Blueprint, request, jsonify
from datetime import datetime

api = Blueprint('api', __name__)

@api.route('/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'service': 'Eduverse Academy API'
    })

@api.route('/test')
def test_endpoint():
    return jsonify({
        'success': True,
        'message': 'API is working!',
        'version': '1.0.0'
    })

@api.route('/auth/register', methods=['POST'])
def register():
    from models import db, User
    import json
    
    try:
        data = request.get_json(force=True, silent=True) or json.loads(request.data.decode('utf-8')) if request.data else {}
    except:
        data = {}
    
    email = data.get('email', '').strip()
    password = data.get('password', '')
    
    if not email or not password:
        return jsonify({'success': False, 'error': 'Email et mot de passe requis'}), 400
    
    existing_user = User.query.filter_by(email=email).first()
    
    if existing_user:
        existing_user.first_name = data.get('first_name', existing_user.first_name)
        existing_user.last_name = data.get('last_name', existing_user.last_name)
        existing_user.phone = data.get('phone', existing_user.phone)
        existing_user.course_id = data.get('course_id', existing_user.course_id)
        existing_user.plan_type = data.get('plan_type', existing_user.plan_type)
        existing_user.is_trial = data.get('trial', True)
        existing_user.set_password(password)
        
        try:
            db.session.commit()
            return jsonify({
                'success': True,
                'message': 'Compte mis à jour!',
                'token': f'token-{existing_user.id}-{int(datetime.now().timestamp())}',
                'user': existing_user.to_dict()
            }), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'error': str(e)}), 500
    
    user = User(
        email=email,
        first_name=data.get('first_name', ''),
        last_name=data.get('last_name', ''),
        phone=data.get('phone', ''),
        course_id=data.get('course_id', ''),
        plan_type=data.get('plan_type', 'mensuel'),
        is_trial=data.get('trial', True)
    )
    user.set_password(password)
    
    try:
        db.session.add(user)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Inscription réussie!',
            'token': f'token-{user.id}-{int(datetime.now().timestamp())}',
            'user': user.to_dict()
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/auth/login', methods=['POST'])
def login():
    from models import User
    import json
    
    try:
        data = request.get_json(force=True, silent=True) or json.loads(request.data.decode('utf-8')) if request.data else {}
    except:
        data = {}
    
    email = data.get('email', '').strip()
    password = data.get('password', '')
    
    if not email or not password:
        return jsonify({'success': False, 'error': 'Email et mot de passe requis'}), 400
    
    user = User.query.filter_by(email=email).first()
    
    if not user or not user.check_password(password):
        return jsonify({'success': False, 'error': 'Email ou mot de passe incorrect'}), 401
    
    return jsonify({
        'success': True,
        'message': 'Connexion réussie!',
        'token': f'token-{user.id}-{int(datetime.now().timestamp())}',
        'user': user.to_dict()
    })

@api.route('/formations', methods=['GET'])
def get_formations():
    formations = [
        {'id': 1, 'code': 'web', 'title': 'Développement Web Full Stack', 'description': 'HTML, CSS, JavaScript, React, Node.js', 'price': 299, 'duration': '3 mois'},
        {'id': 2, 'code': 'data', 'title': 'Data Science & IA', 'description': 'Python, Machine Learning, Deep Learning', 'price': 399, 'duration': '4 mois'},
        {'id': 3, 'code': 'cyber', 'title': 'Cybersécurité', 'description': 'Ethical Hacking, Pentesting', 'price': 349, 'duration': '3 mois'},
        {'id': 4, 'code': 'devops', 'title': 'DevOps & Cloud', 'description': 'Docker, Kubernetes, AWS', 'price': 379, 'duration': '4 mois'},
        {'id': 5, 'code': 'mobile', 'title': 'Développement Mobile', 'description': 'React Native, Flutter', 'price': 329, 'duration': '3 mois'},
        {'id': 6, 'code': 'uiux', 'title': 'UI/UX Design', 'description': 'Figma, Design Systems', 'price': 279, 'duration': '2 mois'},
    ]
    return jsonify({'success': True, 'count': len(formations), 'formations': formations})

@api.route('/stats', methods=['GET'])
def get_stats():
    return jsonify({
        'success': True,
        'stats': {
            'total_students': 15000,
            'active_courses': 50,
            'satisfaction_rate': 95,
            'support': '24/7'
        }
    })
