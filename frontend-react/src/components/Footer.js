import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <GraduationCap size={24} />
              </div>
              <span>EduVerse</span>
            </Link>
            <p className="footer-description">
              Votre plateforme d'apprentissage en ligne pour développer vos compétences 
              et atteindre vos objectifs professionnels.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Formations</h4>
            <ul>
              <li><Link to="/formations">Développement Web</Link></li>
              <li><Link to="/formations">Data Science</Link></li>
              <li><Link to="/formations">Design UX/UI</Link></li>
              <li><Link to="/formations">Marketing Digital</Link></li>
              <li><Link to="/formations">Intelligence Artificielle</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>À propos</h4>
            <ul>
              <li><Link to="/about">Notre mission</Link></li>
              <li><Link to="/about">L'équipe</Link></li>
              <li><Link to="/about">Carrières</Link></li>
              <li><Link to="/contact">Partenaires</Link></li>
              <li><Link to="/contact">Presse</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li>
                <Mail size={18} />
                <span>contact@eduverse.com</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 EduVerse. Tous droits réservés.</p>
          <div className="footer-legal">
            <Link to="/privacy">Confidentialité</Link>
            <Link to="/terms">Conditions</Link>
            <Link to="/cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
