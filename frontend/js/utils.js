// ========== UTILS.JS - Fonctions Utilitaires ==========

/**
 * Expressions régulières pour la validation
 */
const ValidationPatterns = {
    email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[\d\s\+\(\)-]{10,}$/,
    name: /^[a-zA-ZÀ-ÿ\s-]{2,}$/,
    password: {
        length: /.{8,}/,
        uppercase: /[A-Z]/,
        lowercase: /[a-z]/,
        number: /[0-9]/,
        special: /[!@#$%^&*(),.?":{}|<>]/
    }
};

/**
 * Valide une adresse email
 * @param {string} email - L'email à valider
 * @returns {object} - {isValid: boolean, message: string}
 */
function validateEmailAddress(email) {
    if (!email || email.trim() === '') {
        return { isValid: false, message: 'L\'email est requis' };
    }
    
    if (!ValidationPatterns.email.test(email)) {
        return { isValid: false, message: 'Veuillez entrer une adresse email valide' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Valide un nom (prénom ou nom de famille)
 * @param {string} name - Le nom à valider
 * @returns {object} - {isValid: boolean, message: string}
 */
function validatePersonName(name) {
    if (!name || name.trim() === '') {
        return { isValid: false, message: 'Ce champ est requis' };
    }
    
    if (name.length < 2) {
        return { isValid: false, message: 'Le nom doit contenir au moins 2 caractères' };
    }
    
    if (!ValidationPatterns.name.test(name)) {
        return { isValid: false, message: 'Veuillez entrer un nom valide (lettres uniquement)' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Valide un numéro de téléphone
 * @param {string} phone - Le téléphone à valider
 * @param {boolean} required - Si le champ est obligatoire
 * @returns {object} - {isValid: boolean, message: string}
 */
function validatePhoneNumber(phone, required = false) {
    if (!phone || phone.trim() === '') {
        if (required) {
            return { isValid: false, message: 'Le téléphone est requis' };
        }
        return { isValid: true, message: '' };
    }
    
    if (!ValidationPatterns.phone.test(phone)) {
        return { isValid: false, message: 'Veuillez entrer un numéro de téléphone valide' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Vérifie la force d'un mot de passe
 * @param {string} password - Le mot de passe à vérifier
 * @returns {object} - {strength: string, score: number, requirements: object}
 */
function checkPasswordStrengthDetailed(password) {
    const requirements = {
        length: ValidationPatterns.password.length.test(password),
        uppercase: ValidationPatterns.password.uppercase.test(password),
        lowercase: ValidationPatterns.password.lowercase.test(password),
        number: ValidationPatterns.password.number.test(password),
        special: ValidationPatterns.password.special.test(password)
    };
    
    const score = Object.values(requirements).filter(Boolean).length;
    
    let strength = 'weak';
    if (score >= 5) strength = 'strong';
    else if (score >= 3) strength = 'medium';
    
    return {
        strength,
        score,
        requirements
    };
}

/**
 * Sanitize les entrées utilisateur (prévention XSS basique)
 * @param {string} input - L'entrée à nettoyer
 * @returns {string} - L'entrée nettoyée
 */
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        "/": '&#x2F;',
    };
    
    return input.replace(/[&<>"'\/]/g, (char) => map[char]);
}

/**
 * Formate un numéro de téléphone
 * @param {string} phone - Le numéro à formater
 * @returns {string} - Le numéro formaté
 */
function formatPhoneNumber(phone) {
    // Enlever tous les caractères non numériques
    const cleaned = phone.replace(/\D/g, '');
    
    // Formater selon le pattern français
    if (cleaned.length === 10) {
        return cleaned.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
    }
    
    return phone;
}

/**
 * Debounce pour optimiser les appels de fonction
 * @param {function} func - La fonction à debouncer
 * @param {number} wait - Le délai en ms
 * @returns {function} - La fonction debouncée
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Affiche un message toast (notification)
 * @param {string} message - Le message à afficher
 * @param {string} type - Le type (success, error, info, warning)
 * @param {number} duration - Durée d'affichage en ms
 */
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    
    // Styles inline pour le toast
    Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '500',
        zIndex: '9999',
        animation: 'slideInRight 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        maxWidth: '350px'
    });
    
    // Couleurs selon le type
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        warning: '#ed8936',
        info: '#4299e1'
    };
    toast.style.background = colors[type] || colors.info;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/**
 * Gère le stockage local sécurisé
 */
const SecureStorage = {
    /**
     * Sauvegarde une valeur dans le localStorage
     * @param {string} key - La clé
     * @param {any} value - La valeur à sauvegarder
     */
    set(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
        } catch (e) {
            console.error('Erreur lors de la sauvegarde:', e);
        }
    },
    
    /**
     * Récupère une valeur du localStorage
     * @param {string} key - La clé
     * @param {any} defaultValue - Valeur par défaut si non trouvée
     * @returns {any} - La valeur récupérée
     */
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Erreur lors de la récupération:', e);
            return defaultValue;
        }
    },
    
    /**
     * Supprime une valeur du localStorage
     * @param {string} key - La clé
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Erreur lors de la suppression:', e);
        }
    },
    
    /**
     * Vide tout le localStorage
     */
    clear() {
        try {
            localStorage.clear();
        } catch (e) {
            console.error('Erreur lors du nettoyage:', e);
        }
    }
};

/**
 * Gère les appels API
 */
const ApiClient = {
    /**
     * URL de base de l'API
     */
    baseURL: '/api',
    
    /**
     * Effectue une requête GET
     * @param {string} endpoint - L'endpoint de l'API
     * @param {object} options - Options supplémentaires
     * @returns {Promise} - La promesse de la requête
     */
    async get(endpoint, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            return this.handleResponse(response);
        } catch (error) {
            return this.handleError(error);
        }
    },
    
    /**
     * Effectue une requête POST
     * @param {string} endpoint - L'endpoint de l'API
     * @param {object} data - Les données à envoyer
     * @param {object} options - Options supplémentaires
     * @returns {Promise} - La promesse de la requête
     */
    async post(endpoint, data = {}, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                body: JSON.stringify(data),
                ...options
            });
            
            return this.handleResponse(response);
        } catch (error) {
            return this.handleError(error);
        }
    },
    
    /**
     * Effectue une requête PUT
     * @param {string} endpoint - L'endpoint de l'API
     * @param {object} data - Les données à envoyer
     * @param {object} options - Options supplémentaires
     * @returns {Promise} - La promesse de la requête
     */
    async put(endpoint, data = {}, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                body: JSON.stringify(data),
                ...options
            });
            
            return this.handleResponse(response);
        } catch (error) {
            return this.handleError(error);
        }
    },
    
    /**
     * Effectue une requête DELETE
     * @param {string} endpoint - L'endpoint de l'API
     * @param {object} options - Options supplémentaires
     * @returns {Promise} - La promesse de la requête
     */
    async delete(endpoint, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            return this.handleResponse(response);
        } catch (error) {
            return this.handleError(error);
        }
    },
    
    /**
     * Gère la réponse de l'API
     * @param {Response} response - La réponse fetch
     * @returns {Promise} - Les données ou une erreur
     */
    async handleResponse(response) {
        const data = await response.json().catch(() => ({}));
        
        if (!response.ok) {
            throw {
                status: response.status,
                message: data.message || 'Une erreur est survenue',
                data
            };
        }
        
        return data;
    },
    
    /**
     * Gère les erreurs
     * @param {Error} error - L'erreur
     * @returns {Promise} - Rejection avec l'erreur
     */
    handleError(error) {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
};

/**
 * Utilitaires pour les formulaires
 */
const FormUtils = {
    /**
     * Récupère toutes les données d'un formulaire
     * @param {HTMLFormElement} form - Le formulaire
     * @returns {object} - Les données du formulaire
     */
    getFormData(form) {
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        return data;
    },
    
    /**
     * Réinitialise un formulaire et ses validations
     * @param {HTMLFormElement} form - Le formulaire
     */
    resetForm(form) {
        form.reset();
        
        // Retirer les classes de validation
        form.querySelectorAll('.valid, .invalid').forEach(el => {
            el.classList.remove('valid', 'invalid');
        });
        
        // Cacher les messages d'erreur
        form.querySelectorAll('.error-message').forEach(msg => {
            msg.classList.remove('show');
        });
    },
    
    /**
     * Désactive un formulaire
     * @param {HTMLFormElement} form - Le formulaire
     */
    disableForm(form) {
        const elements = form.elements;
        for (let i = 0; i < elements.length; i++) {
            elements[i].disabled = true;
        }
    },
    
    /**
     * Active un formulaire
     * @param {HTMLFormElement} form - Le formulaire
     */
    enableForm(form) {
        const elements = form.elements;
        for (let i = 0; i < elements.length; i++) {
            elements[i].disabled = false;
        }
    }
};

/**
 * Animations CSS pour les toasts
 */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export pour utilisation (si module ES6)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ValidationPatterns,
        validateEmailAddress,
        validatePersonName,
        validatePhoneNumber,
        checkPasswordStrengthDetailed,
        sanitizeInput,
        formatPhoneNumber,
        debounce,
        showToast,
        SecureStorage,
        ApiClient,
        FormUtils
    };
}