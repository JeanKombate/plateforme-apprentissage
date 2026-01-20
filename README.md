# 🎓 Eduverse Academy - Plateforme d'Apprentissage en Ligne

## 📋 Table des Matières

- [À Propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Technologies Utilisées](#technologies-utilisées)
- [Structure du Projet](#structure-du-projet)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Documentation](#api-documentation)
- [Tests](#tests)
- [Déploiement](#déploiement)
- [Contribution](#contribution)
- [Sécurité](#sécurité)
- [Licence](#licence)

---

## 🚀 À Propos

Eduverse Academy est une plateforme d'apprentissage en ligne moderne offrant des formations complètes en informatique et technologie. Elle permet aux utilisateurs de se former à leur rythme avec :

- **3 jours d'essai gratuit** sans carte bancaire
- **Accès illimité** à plus de 50 formations
- **Certifications reconnues** à la fin de chaque formation
- **Support personnalisé** et communauté d'entraide

---

## ✨ Fonctionnalités

### Pour les Utilisateurs

- 📝 **Inscription simplifiée** avec validation en temps réel
- 🔐 **Authentification sécurisée** (JWT)
- 🎯 **9 domaines de formation** disponibles
- 📊 **Suivi de progression** personnalisé
- 🏆 **Certificats** avec code de vérification
- 💳 **Paiements sécurisés** (Stripe)
- 📧 **Notifications par email**
- 🌙 **Interface responsive** (mobile, tablette, desktop)

### Pour les Administrateurs

- 👥 **Gestion des utilisateurs**
- 📚 **Gestion des formations**
- 💰 **Gestion des abonnements**
- 📈 **Tableau de bord analytique**
- 🎫 **Système de tickets support**

---

## 🛠️ Technologies Utilisées

### Frontend

- **HTML5** / **CSS3** - Structure et design
- **JavaScript ES6+** - Logique applicative
- **Font Awesome** - Icônes
- **Google Fonts** - Typographie

### Backend

- **Python 3.11+**
- **FastAPI** - Framework web moderne
- **SQLAlchemy 2.0** - ORM
- **MySQL 8.0+** - Base de données
- **Alembic** - Migrations de base de données
- **PyJWT** - Authentification JWT
- **Bcrypt** - Hachage des mots de passe
- **Pydantic** - Validation des données

### Services Externes

- **Stripe** - Paiements
- **SMTP** - Envoi d'emails
- **AWS S3** (optionnel) - Stockage de fichiers

---

## 📁 Structure du Projet

```
eduverse-academy/
│
├── frontend/
│   ├── index.html
│   ├── formations.html
│   ├── tarifs.html
│   ├── fonctionnement.html
│   ├── inscription.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── config.js
│   │   ├── utils.js
│   │   └── app.js
│   └── assets/
│       └── images/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   │
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── formation.py
│   │   │   ├── subscription.py
│   │   │   └── certificate.py
│   │   │
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── formations.py
│   │   │   ├── subscriptions.py
│   │   │   └── users.py
│   │   │
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── email_service.py
│   │   │   ├── payment_service.py
│   │   │   └── certificate_service.py
│   │   │
│   │   ├── middleware/
│   │   │   ├── __init__.py
│   │   │   ├── auth_middleware.py
│   │   │   └── cors_middleware.py
│   │   │
│   │   └── utils/
│   │       ├── __init__.py
│   │       ├── validators.py
│   │       ├── security.py
│   │       └── helpers.py
│   │
│   ├── migrations/
│   │   └── versions/
│   │
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── test_auth.py
│   │   ├── test_formations.py
│   │   └── test_subscriptions.py
│   │
│   ├── requirements.txt
│   ├── .env
│   ├── .env.example
│   └── run.py
│
├── docs/
│   ├── API.md
│   ├── DATABASE.md
│   └── DEPLOYMENT.md
│
├── .gitignore
├── README.md
└── LICENSE
```

---

## 🔧 Installation

### Prérequis

- Python 3.11+
- MySQL 8.0+
- Node.js 18+ (pour le développement frontend optionnel)
- Git

### Installation Backend

1. **Cloner le repository**

```bash
git clone https://github.com/votre-username/eduverse-academy.git
cd eduverse-academy/backend
```

2. **Créer un environnement virtuel**

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. **Installer les dépendances**

```bash
pip install -r requirements.txt
```

4. **Configurer les variables d'environnement**

```bash
cp .env.example .env
# Éditer .env avec vos configurations
```

5. **Créer la base de données MySQL**

```sql
CREATE DATABASE eduverse_academy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

6. **Exécuter les migrations**

```bash
alembic upgrade head
```

7. **Lancer le serveur de développement**

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Le backend sera accessible sur `http://localhost:8000`

### Installation Frontend

1. **Ouvrir le dossier frontend**

```bash
cd ../frontend
```

2. **Option 1: Serveur Python simple**

```bash
python -m http.server 3000
```

3. **Option 2: Live Server (VSCode)**

Installer l'extension "Live Server" et cliquer sur "Go Live"

Le frontend sera accessible sur `http://localhost:3000`

---

## ⚙️ Configuration

### Base de Données

Éditer le fichier `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=eduverse_academy
DB_USERNAME=root
DB_PASSWORD=votre_mot_de_passe
```

### Stripe (Paiements)

1. Créer un compte sur [Stripe](https://stripe.com)
2. Récupérer vos clés API (Dashboard → Developers → API keys)
3. Ajouter dans `.env`:

```env
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### Email

Pour le développement, utilisez [Mailtrap](https://mailtrap.io):

```env
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=votre_username
MAIL_PASSWORD=votre_password
```

Pour la production, utilisez Gmail, SendGrid ou AWS SES.

---

## 🎯 Utilisation

### Créer un compte administrateur

```bash
python -m app.cli create-admin --email admin@eduverse.com --password VotreMotDePasse123!
```

### Ajouter des formations

```bash
python -m app.cli seed-formations
```

### Tester l'inscription

1. Ouvrir `http://localhost:3000/inscription.html`
2. Remplir le formulaire d'inscription
3. Vérifier l'email de confirmation dans Mailtrap
4. Se connecter au dashboard

---

## 📚 API Documentation

### Endpoints Principaux

#### Authentification

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/verify-email
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

#### Utilisateurs

```http
GET    /api/users/me
PUT    /api/users/me
GET    /api/users/me/formations
```

#### Formations

```http
GET    /api/formations
GET    /api/formations/{id}
POST   /api/formations/{id}/enroll
```

#### Abonnements

```http
POST   /api/subscriptions
GET    /api/subscriptions/me
DELETE /api/subscriptions/me
```

#### Paiements

```http
POST   /api/payments/create-intent
POST   /api/payments/webhook
GET    /api/payments/history
```

### Documentation interactive

Accessible sur: `http://localhost:8000/docs` (Swagger UI)

---

## 🧪 Tests

### Lancer les tests unitaires

```bash
pytest tests/ -v
```

### Tests avec couverture

```bash
pytest tests/ --cov=app --cov-report=html
```

### Tests d'intégration

```bash
pytest tests/integration/ -v
```

---

## 🚀 Déploiement

### Docker (Recommandé)

1. **Build l'image**

```bash
docker build -t eduverse-backend .
```

2. **Lancer avec Docker Compose**

```bash
docker-compose up -d
```

### VPS (Ubuntu/Debian)

1. **Installer les dépendances**

```bash
sudo apt update
sudo apt install python3.11 python3.11-venv mysql-server nginx
```

2. **Configurer Nginx**

```nginx
server {
    listen 80;
    server_name eduverse-academy.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

3. **Utiliser Gunicorn + Supervisor**

```bash
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### PaaS (Heroku, Railway, Render)

Suivre la documentation spécifique à chaque plateforme.

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez suivre ces étapes :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

### Code Style

- **Python**: PEP 8
- **JavaScript**: ESLint + Prettier
- **Commits**: Conventional Commits

---

## 🔒 Sécurité

### Vulnérabilités

Si vous découvrez une vulnérabilité de sécurité, veuillez envoyer un email à `security@eduverse-academy.com`.

### Bonnes Pratiques Implémentées

- ✅ Hachage des mots de passe (Bcrypt)
- ✅ Protection CSRF
- ✅ Validation des entrées (Pydantic)
- ✅ Rate limiting
- ✅ Headers de sécurité (CORS, CSP)
- ✅ JWT avec expiration
- ✅ Échappement XSS
- ✅ Requêtes préparées (SQL Injection)

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Auteurs

- **Eduverse Team** - *Développement initial*

---

## 🙏 Remerciements

- Font Awesome pour les icônes
- Google Fonts pour la typographie
- Unsplash pour les images
- La communauté open-source

---

## 📞 Contact

- **Email**: contact@eduverse-academy.com
- **Website**: https://eduverse-academy.com
- **Support**: support@eduverse-academy.com

---

**Made with ❤️ by Eduverse Team © 2025**