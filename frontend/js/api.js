import AppConfig from './config.js';

/**
 * Service API Eduverse Academy
 * Utilise la configuration de AppConfig
 */
class ApiService {
    constructor() {
        this.baseURL = AppConfig.api.baseURL;
        this.timeout = AppConfig.api.timeout;
    }

    /**
     * Headers par défaut
     */
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        // Ajouter le token d'authentification s'il existe
        const token = this.getAuthToken();
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        // Ajouter le token CSRF si configuré
        if (AppConfig.security.csrf.enabled) {
            const csrfToken = this.getCsrfToken();
            if (csrfToken) {
                headers[AppConfig.security.csrf.headerName] = csrfToken;
            }
        }

        return headers;
    }

    /**
     * Récupérer le token d'authentification
     */
    getAuthToken() {
        return localStorage.getItem(AppConfig.storage.keys.authToken);
    }

    /**
     * Récupérer le token CSRF
     */
    getCsrfToken() {
        // À implémenter selon votre stratégie CSRF
        return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    }

    /**
     * Gestion des réponses
     */
    async handleResponse(response) {
        // Logger la réponse
        AppConfig.log('debug', `API Response: ${response.status}`, {
            url: response.url,
            status: response.status
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({
                error: `Erreur ${response.status}: ${response.statusText}`
            }));

            // Logger l'erreur
            AppConfig.log('error', `API Error: ${errorData.error || errorData.message}`, errorData);

            throw new Error(errorData.error || errorData.message || 'Erreur réseau');
        }

        return response.json();
    }

    /**
     * Requête générique
     */
    async request(endpoint, method = 'GET', data = null) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const url = endpoint.startsWith('http') ? endpoint : this.baseURL + endpoint;

            const options = {
                method,
                headers: this.getHeaders(),
                signal: controller.signal
            };

            if (data && method !== 'GET') {
                options.body = JSON.stringify(data);
            }

            // Logger la requête
            AppConfig.log('debug', `API Request: ${method} ${url}`, data);

            const response = await fetch(url, options);
            clearTimeout(timeoutId);
            return await this.handleResponse(response);

        } catch (error) {
            clearTimeout(timeoutId);

            if (error.name === 'AbortError') {
                AppConfig.log('error', 'API Timeout', { endpoint, method });
                throw new Error(AppConfig.messages.error.network);
            }

            AppConfig.log('error', 'API Request Failed', { endpoint, method, error: error.message });
            throw error;
        }
    }

    // ========== AUTHENTIFICATION ==========

    async register(userData) {
        return this.request(AppConfig.api.endpoints.register, 'POST', userData);
    }

    async login(credentials) {
        return this.request(AppConfig.api.endpoints.login, 'POST', credentials);
    }

    async logout() {
        return this.request(AppConfig.api.endpoints.logout, 'POST');
    }

    async verifyEmail(token) {
        return this.request(
            AppConfig.getEndpointUrl('verifyEmail', { token }),
            'POST'
        );
    }

    // ========== FORMATIONS ==========

    async getFormations() {
        return this.request(AppConfig.api.endpoints.formations);
    }

    async getFormation(id) {
        return this.request(
            AppConfig.getEndpointUrl('formationDetails', { id })
        );
    }

    async enrollFormation(id) {
        return this.request(
            AppConfig.getEndpointUrl('enrollFormation', { id }),
            'POST'
        );
    }

    // ========== ABONNEMENTS ==========

    async getSubscriptions() {
        return this.request(AppConfig.api.endpoints.subscriptions);
    }

    async getCurrentSubscription() {
        return this.request(AppConfig.api.endpoints.currentSubscription);
    }

    async createSubscription(subscriptionData) {
        return this.request(AppConfig.api.endpoints.subscriptions, 'POST', subscriptionData);
    }

    async cancelSubscription() {
        return this.request(AppConfig.api.endpoints.cancelSubscription, 'DELETE');
    }

    // ========== PROFIL UTILISATEUR ==========

    async getProfile() {
        return this.request(AppConfig.api.endpoints.profile);
    }

    async updateProfile(userData) {
        return this.request(AppConfig.api.endpoints.updateProfile, 'PUT', userData);
    }

    async getUserFormations() {
        return this.request(AppConfig.api.endpoints.userFormations);
    }

    // ========== PAIEMENTS ==========

    async createPaymentIntent(amount, metadata = {}) {
        return this.request(
            AppConfig.api.endpoints.createPayment,
            'POST',
            { amount, metadata, currency: AppConfig.payment.providers.stripe.currency }
        );
    }

    async getPaymentHistory() {
        return this.request(AppConfig.api.endpoints.paymentHistory);
    }

    // ========== CERTIFICATS ==========

    async getCertificates() {
        return this.request(AppConfig.api.endpoints.certificates);
    }

    async verifyCertificate(code) {
        return this.request(
            AppConfig.getEndpointUrl('verifyCertificate', { code })
        );
    }

    // ========== FONCTIONS SPÉCIFIQUES POUR VOTRE APPLICATION ==========

    /**
     * Demande d'essai gratuit (adapté à votre flux actuel)
     */
    async requestTrial(trialData) {
        // Pour l'instant, on utilise l'inscription normale
        // Vous pourrez créer un endpoint spécifique plus tard
        const userData = {
            ...trialData,
            trial: true
        };

        return this.register(userData);
    }

    /**
     * Récupérer les statistiques du site
     * À créer dans votre backend : GET /api/stats
     */
    async getStats() {
        try {
            return await this.request('/stats');
        } catch (error) {
            // Fallback aux données statiques si l'endpoint n'existe pas encore
            return {
                success: true,
                stats: {
                    total_users: 15000,
                    total_courses: AppConfig.formations.categories.length,
                    active_subscriptions: 12000,
                    trial_requests: 8500,
                    satisfaction_rate: 95,
                    support_availability: '24/7'
                }
            };
        }
    }

    /**
     * Vérifier la santé de l'API
     */
    async healthCheck() {
        try {
            return await this.request('/health');
        } catch (error) {
            return {
                success: false,
                status: 'unhealthy',
                error: error.message
            };
        }
    }

    /**
     * Calculer le prix d'un abonnement
     */
    calculatePlanPrice(planCode, months = 1) {
        const plan = AppConfig.getPlan(planCode);
        if (!plan) {
            throw new Error('Plan non trouvé');
        }

        const basePrice = plan.price;
        let totalPrice = basePrice * months;

        // Appliquer les économies pour les plans trimestriel/annuel
        if (plan.savingsPercent) {
            const monthlySavings = basePrice * (plan.savingsPercent / 100);
            totalPrice = basePrice * months - (monthlySavings * months);
        }

        return {
            monthlyPrice: basePrice,
            totalPrice: totalPrice,
            months: months,
            savings: plan.savings || 0,
            savingsPercent: plan.savingsPercent || 0,
            currency: plan.currency
        };
    }
}

// Créer une instance unique
const apiService = new ApiService();

// Export pour utilisation
export default apiService;