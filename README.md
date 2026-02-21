# 🎓 EDUVERSEA — Plateforme d'Apprentissage en Informatique

> Projet personnel développé par **KOMBATE KANLANFAI Jean**  
> Étudiant L2 Informatique — IAI-TOGO | [github.com/JeanKombate](https://github.com/JeanKombate)

---

## 📋 À Propos

EDUVERSEA est une plateforme web d'aide aux étudiants en informatique.  
Elle permet aux étudiants de découvrir les différentes filières de l'informatique,
de s'orienter selon leurs intérêts et de me contacter pour obtenir de l'aide sur le plan académique.

Ce projet est né d'un constat simple : beaucoup d'étudiants en informatique
manquent de ressources claires pour comprendre les spécialités qui s'offrent à eux.
EDUVERSEA est ma réponse à ce problème.

> ⚠️ **Statut** : Fonctionnel en local — déploiement en ligne prévu prochainement.

---

## ✨ Fonctionnalités actuelles

- 🌐 Interface web responsive (mobile, tablette, desktop)
- 📚 Présentation des différentes filières en informatique
- 📝 Formulaire de contact pour les étudiants
- 🔐 Authentification sécurisée des utilisateurs (JWT)
- 🔗 Connexion Frontend ↔ Backend via API REST (FastAPI)
- 🗄️ Stockage des données en base de données MySQL

---

## 🛠️ Technologies Utilisées

| Couche | Technologie |
|--------|------------|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python 3, FastAPI |
| Authentification | JWT (JSON Web Tokens) |
| Base de données | MySQL |
| Versioning | Git / GitHub |

---

## 📁 Structure du Projet

```
eduversea/
│
├── frontend/
│   ├── index.html
│   ├── formations.html
│   ├── contact.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
│
├── backend/
│   ├── main.py
│   ├── models/
│   ├── routes/
│   └── requirements.txt
│
└── README.md
```

---

## 🔧 Installation & Lancement en local

### Prérequis

- Python 3.x installé
- MySQL installé et configuré
- Git

### Étapes

1. **Cloner le projet**

```bash
git clone https://github.com/JeanKombate/EDUVERSEA.git
cd EDUVERSEA
```

2. **Installer les dépendances Python**

```bash
pip install -r backend/requirements.txt
```

3. **Configurer la base de données**

Créer une base de données MySQL :

```sql
CREATE DATABASE eduversea;
```

Puis mettre à jour les paramètres de connexion dans `backend/main.py`.

4. **Lancer le backend**

```bash
cd backend
uvicorn main:app --reload
```

5. **Ouvrir le frontend**

Ouvrir `frontend/index.html` dans votre navigateur  
ou utiliser l'extension **Live Server** sur VS Code.

---

## 🚧 Fonctionnalités en cours de développement

- [ ] Intégration d'un module de paiement (en attente d'une API adaptée)
- [ ] Migration du frontend vers React *(apprentissage en cours)*
- [ ] Mise en ligne sur un hébergeur

---

## 👨‍💻 Auteur

**KOMBATE KANLANFAI Jean**  
Étudiant en L2 Informatique à l'IAI-TOGO — Spécialisation GLSI prévue en 3ème année.  
Passionné par le développement web et l'Intelligence Artificielle appliquée au domaine médical.

- 📧 k2007.jean@gmail.com  
- 🔗 [github.com/JeanKombate](https://github.com/JeanKombate)

---

## 📄 Licence

Ce projet est open source — libre d'utilisation à des fins académiques.

---

*Projet en cours de développement — des mises à jour régulières sont prévues. ⚙️*
