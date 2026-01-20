function updateNavbarAuth() {
    const userProfile = localStorage.getItem('eduverse_user_profile');
    const authToken = localStorage.getItem('eduverse_auth_token');
    
    const navAuth = document.querySelector('.nav-auth');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (userProfile && authToken) {
        try {
            const user = JSON.parse(userProfile);
            const firstName = user.first_name || user.prenom || 'U';
            const lastName = user.last_name || user.nom || '';
            const initial = firstName.charAt(0).toUpperCase();
            
            if (navAuth) {
                navAuth.innerHTML = `
                    <div class="user-menu">
                        <div class="user-avatar" onclick="toggleUserDropdown()">
                            <span>${initial}</span>
                        </div>
                        <div class="user-dropdown" id="userDropdown">
                            <div class="user-dropdown-header">
                                <div class="user-avatar-large">${initial}</div>
                                <div class="user-info">
                                    <span class="user-name">${firstName} ${lastName}</span>
                                    <span class="user-email">${user.email || ''}</span>
                                </div>
                            </div>
                            <div class="user-dropdown-divider"></div>
                            <a href="dashboard.html" class="user-dropdown-item">
                                <i class="fas fa-th-large"></i>
                                Mon tableau de bord
                            </a>
                            <a href="mes-formations.html" class="user-dropdown-item">
                                <i class="fas fa-graduation-cap"></i>
                                Mes formations
                            </a>
                            <a href="profil.html" class="user-dropdown-item">
                                <i class="fas fa-user"></i>
                                Mon profil
                            </a>
                            <a href="parametres.html" class="user-dropdown-item">
                                <i class="fas fa-cog"></i>
                                Paramètres
                            </a>
                            <div class="user-dropdown-divider"></div>
                            <a href="#" class="user-dropdown-item logout" onclick="logout(); return false;">
                                <i class="fas fa-sign-out-alt"></i>
                                Déconnexion
                            </a>
                        </div>
                    </div>
                `;
            }
            
            if (mobileMenu) {
                const connexionLink = mobileMenu.querySelector('a[href="connexion.html"]');
                const inscriptionLink = mobileMenu.querySelector('a[href="inscription.html"]');
                
                if (connexionLink) {
                    connexionLink.textContent = 'Mon compte';
                    connexionLink.href = 'dashboard.html';
                }
                if (inscriptionLink) {
                    inscriptionLink.textContent = 'Déconnexion';
                    inscriptionLink.href = '#';
                    inscriptionLink.onclick = function() { logout(); return false; };
                }
            }
        } catch (e) {
            console.error('Erreur parsing user profile:', e);
        }
    }
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('userDropdown');
    const avatar = document.querySelector('.user-avatar');
    
    if (dropdown && avatar && !avatar.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

function logout() {
    localStorage.removeItem('eduverse_auth_token');
    localStorage.removeItem('eduverse_user_profile');
    window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', updateNavbarAuth);
