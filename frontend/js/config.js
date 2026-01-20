// ========== CONFIG.JS - Configuration Globale ==========

/**
 * Configuration de l'application Eduverse Academy
 */
const AppConfig = {
    /**
     * Informations de l'application
     */
    app: {
        name: 'Eduverse Academy',
        version: '1.0.0',
        description: 'Plateforme d\'apprentissage en ligne',
        author: 'Eduverse Team',
        url: 'https://eduverse-academy.com'
    },

    /**
     * Configuration de l'API
     */
    api: {
        baseURL: 'http://localhost:5000/api',
        timeout: 30000, // 30 secondes
        endpoints: {
            // Authentification
            register: '/auth/register',
            login: '/auth/login',
            logout: '/auth/logout',
            verifyEmail: '/auth/verify-email',
            forgotPassword: '/auth/forgot-password',
            resetPassword: '/auth/reset-password',
            
            // Utilisateurs
            profile: '/users/me',
            updateProfile: '/users/me',
            userFormations: '/users/me/formations',
            
            // Formations
            formations: '/formations',
            formationDetails: '/formations/:id',
            enrollFormation: '/formations/:id/enroll',
            
            // Abonnements
            subscriptions: '/subscriptions',
            currentSubscription: '/subscriptions/me',
            cancelSubscription: '/subscriptions/me',
            
            // Paiements
            createPayment: '/payments/create-intent',
            paymentWebhook: '/payments/webhook',
            paymentHistory: '/payments/history',
            
            // Certificats
            certificates: '/certificates',
            verifyCertificate: '/certificates/verify/:code'
        }
    },

    /**
     * Configuration des formations
     */
    formations: {
        categories: [
            {
                code: 'web',
                name: 'Développement Web Full Stack',
                icon: 'fa-code',
                color: '#667eea'
            },
            {
                code: 'data',
                name: 'Data Science & Intelligence Artificielle',
                icon: 'fa-brain',
                color: '#764ba2'
            },
            {
                code: 'cyber',
                name: 'Cybersécurité & Ethical Hacking',
                icon: 'fa-shield-alt',
                color: '#f56565'
            },
            {
                code: 'devops',
                name: 'DevOps & Cloud Computing',
                icon: 'fa-cloud',
                color: '#4299e1'
            },
            {
                code: 'mobile',
                name: 'Développement Mobile',
                icon: 'fa-mobile-alt',
                color: '#48bb78'
            },
            {
                code: 'uiux',
                name: 'UI/UX Design',
                icon: 'fa-paint-brush',
                color: '#ed8936'
            },
            {
                code: 'blockchain',
                name: 'Blockchain & Web3',
                icon: 'fa-link',
                color: '#9f7aea'
            },
            {
                code: 'game',
                name: 'Développement de Jeux Vidéo',
                icon: 'fa-gamepad',
                color: '#38b2ac'
            },
            {
                code: 'marketing',
                name: 'Marketing Digital & SEO',
                icon: 'fa-bullhorn',
                color: '#f687b3'
            }
        ],
        levels: [
            { value: 'debutant', label: 'Débutant' },
            { value: 'intermediaire', label: 'Intermédiaire' },
            { value: 'avance', label: 'Avancé' }
        ]
    },

    /**
     * Configuration des plans d'abonnement
     */
    subscriptionPlans: {
        mensuel: {
            code: 'mensuel',
            name: 'Mensuel',
            price: 39,
            currency: '€',
            period: 'mois',
            duration: 1,
            features: [
                'Accès à toutes les formations',
                'Nouveaux cours chaque mois',
                'Certificats de réussite',
                'Support communauté',
                'Accès mobile & desktop',
                'Exercices pratiques',
                'Résiliation à tout moment'
            ],
            recommended: false
        },
        trimestriel: {
            code: 'trimestriel',
            name: 'Trimestriel',
            price: 29,
            currency: '€',
            period: 'mois',
            duration: 3,
            savings: 30,
            savingsPercent: 25,
            features: [
                'Accès à toutes les formations',
                'Nouveaux cours chaque mois',
                'Certificats de réussite',
                'Support prioritaire 24/7',
                'Accès mobile & desktop',
                'Exercices & projets avancés',
                'Sessions live mensuelles',
                'Économisez 30€ (25%)'
            ],
            recommended: true
        },
        annuel: {
            code: 'annuel',
            name: 'Annuel',
            price: 24,
            currency: '€',
            period: 'mois',
            duration: 12,
            savings: 180,
            savingsPercent: 38,
            features: [
                'Accès à toutes les formations',
                'Nouveaux cours chaque mois',
                'Certificats de réussite',
                'Support VIP prioritaire',
                'Accès mobile & desktop',
                'Tous les projets & labs',
                'Sessions live illimitées',
                'Mentorat personnalisé',
                'Économisez 180€ (38%)'
            ],
            recommended: false
        }
    },

    /**
     * Configuration de l'essai gratuit
     */
    trial: {
        duration: 3, // jours
        requireCreditCard: false,
        features: [
            '3 jours gratuits',
            'Accès complet à toutes les formations',
            'Aucune carte bancaire requise',
            'Annulation facile'
        ]
    },

    /**
     * Configuration de la validation
     */
    validation: {
        password: {
            minLength: 8,
            maxLength: 128,
            requireUppercase: true,
            requireLowercase: true,
            requireNumber: true,
            requireSpecial: false
        },
        name: {
            minLength: 2,
            maxLength: 50
        },
        email: {
            maxLength: 255
        },
        phone: {
            minLength: 10,
            maxLength: 20
        }
    },

    /**
     * Configuration des messages
     */
    messages: {
        success: {
            registration: 'Inscription réussie ! Vérifiez votre email.',
            login: 'Connexion réussie ! Bienvenue.',
            profileUpdate: 'Profil mis à jour avec succès.',
            subscriptionCreated: 'Abonnement créé avec succès.',
            subscriptionCancelled: 'Abonnement annulé avec succès.'
        },
        error: {
            generic: 'Une erreur est survenue. Veuillez réessayer.',
            network: 'Erreur de connexion. Vérifiez votre connexion internet.',
            invalidCredentials: 'Email ou mot de passe incorrect.',
            emailExists: 'Cet email est déjà utilisé.',
            serverError: 'Erreur serveur. Veuillez réessayer plus tard.',
            validation: 'Veuillez corriger les erreurs dans le formulaire.'
        },
        warning: {
            unsavedChanges: 'Vous avez des modifications non sauvegardées.',
            sessionExpired: 'Votre session a expiré. Veuillez vous reconnecter.'
        },
        info: {
            loading: 'Chargement en cours...',
            processing: 'Traitement en cours...',
            emailVerification: 'Un email de vérification a été envoyé.'
        }
    },

    /**
     * Configuration du stockage local
     */
    storage: {
        keys: {
            authToken: 'eduverse_auth_token',
            userProfile: 'eduverse_user_profile',
            selectedFormation: 'eduverse_selected_formation',
            theme: 'eduverse_theme',
            language: 'eduverse_language'
        },
        expirationDays: 7 // Expiration du token en jours
    },

    /**
     * Configuration des emails
     */
    email: {
        from: 'noreply@eduverse-academy.com',
        support: 'support@eduverse-academy.com',
        templates: {
            welcome: 'welcome',
            verification: 'email_verification',
            resetPassword: 'password_reset',
            trialEnding: 'trial_ending',
            subscriptionConfirmation: 'subscription_confirmation',
            certificate: 'certificate_issued'
        }
    },

    /**
     * Configuration des réseaux sociaux
     */
    social: {
        facebook: 'https://facebook.com/eduverse',
        twitter: 'https://twitter.com/eduverse',
        instagram: 'https://instagram.com/eduverse',
        linkedin: 'https://linkedin.com/company/eduverse',
        youtube: 'https://youtube.com/@eduverse'
    },

    /**
     * Configuration du support
     */
    support: {
        email: 'support@eduverse-academy.com',
        phone: '+33 1 23 45 67 89',
        hours: 'Lun-Ven: 9h-18h',
        chatAvailable: true,
        ticketSystem: true
    },

    /**
     * Configuration de la sécurité
     */
    security: {
        // CSRF token
        csrf: {
            enabled: true,
            headerName: 'X-CSRF-Token',
            cookieName: 'csrf_token'
        },
        // Rate limiting
        rateLimit: {
            maxRequests: 100,
            windowMs: 15 * 60 * 1000 // 15 minutes
        },
        // Session
        session: {
            timeout: 30 * 60 * 1000, // 30 minutes
            warningTime: 5 * 60 * 1000 // Avertir 5 min avant expiration
        }
    },

    /**
     * Configuration des features flags
     */
    features: {
        registration: true,
        socialLogin: false,
        twoFactorAuth: false,
        chatSupport: true,
        certificateGeneration: true,
        liveClasses: true,
        forumAccess: true,
        mobileApp: false
    },

    /**
     * Configuration de l'analytics
     */
    analytics: {
        enabled: true,
        googleAnalyticsId: 'UA-XXXXXXXXX-X',
        facebookPixelId: 'XXXXXXXXXXXXXXXXX',
        hotjarId: 'XXXXXXX'
    },

    /**
     * Configuration des paiements
     */
    payment: {
        providers: {
            stripe: {
                enabled: true,
                publishableKey: 'pk_test_...',
                currency: 'EUR'
            },
            paypal: {
                enabled: false,
                clientId: ''
            }
        },
        // Garantie de remboursement
        refundPolicy: {
            enabled: true,
            days: 14,
            description: 'Garantie de remboursement sous 14 jours'
        }
    },

    /**
     * Configuration de l'environnement
     */
    environment: {
        isDevelopment: window.location.hostname === 'localhost',
        isProduction: window.location.hostname.includes('eduverse-academy.com'),
        isStaging: window.location.hostname.includes('staging')
    },

    /**
     * Configuration des logs
     */
    logging: {
        enabled: true,
        level: 'info', // 'debug', 'info', 'warn', 'error'
        console: true,
        remote: false,
        remoteEndpoint: '/api/logs'
    }
};

/**
 * Fonction helper pour obtenir l'URL complète d'un endpoint
 * @param {string} endpoint - Le nom de l'endpoint
 * @param {object} params - Les paramètres à remplacer dans l'URL
 * @returns {string} - L'URL complète
 */
AppConfig.getEndpointUrl = function(endpoint, params = {}) {
    let url = this.api.baseURL + this.api.endpoints[endpoint];
    
    // Remplacer les paramètres dans l'URL
    Object.keys(params).forEach(key => {
        url = url.replace(`:${key}`, params[key]);
    });
    
    return url;
};

/**
 * Fonction helper pour obtenir les informations d'un plan
 * @param {string} planCode - Le code du plan
 * @returns {object} - Les informations du plan
 */
AppConfig.getPlan = function(planCode) {
    return this.subscriptionPlans[planCode] || null;
};

/**
 * Fonction helper pour obtenir une formation par code
 * @param {string} formationCode - Le code de la formation
 * @returns {object} - Les informations de la formation
 */
AppConfig.getFormation = function(formationCode) {
    return this.formations.categories.find(f => f.code === formationCode) || null;
};

/**
 * Logger simple
 */
AppConfig.log = function(level, message, data = null) {
    if (!this.logging.enabled) return;
    
    const levels = ['debug', 'info', 'warn', 'error'];
    const currentLevelIndex = levels.indexOf(this.logging.level);
    const messageLevelIndex = levels.indexOf(level);
    
    if (messageLevelIndex < currentLevelIndex) return;
    
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
    
    if (this.logging.console) {
        console[level] ? console[level](logMessage, data) : console.log(logMessage, data);
    }
    
    if (this.logging.remote && this.environment.isProduction) {
        // Envoyer les logs au serveur
        fetch(this.logging.remoteEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ level, message, data, timestamp })
        }).catch(() => {});
    }
};

// Freeze la config pour éviter les modifications accidentelles
Object.freeze(AppConfig.app);
Object.freeze(AppConfig.api.endpoints);
Object.freeze(AppConfig.formations);
Object.freeze(AppConfig.subscriptionPlans);
Object.freeze(AppConfig.trial);
Object.freeze(AppConfig.validation);
Object.freeze(AppConfig.messages);

// Export pour utilisation dans le navigateur (sans module bundler)
if (typeof window !== 'undefined') {
    window.AppConfig = AppConfig;
}

// Export pour modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppConfig;
}

export default AppConfig;