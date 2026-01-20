import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  BookOpen, 
  Award,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Clock,
  Globe
} from 'lucide-react';
import './Home.css';

const featuredCourses = [
  {
    id: 1,
    title: 'Développement Web Full Stack',
    category: 'Développement',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
    rating: 4.9,
    students: 2847,
    duration: '40h',
    price: 89,
    instructor: 'Marie Dupont',
    level: 'Intermédiaire'
  },
  {
    id: 2,
    title: 'Data Science & Machine Learning',
    category: 'Data Science',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    rating: 4.8,
    students: 1923,
    duration: '35h',
    price: 79,
    instructor: 'Jean Martin',
    level: 'Avancé'
  },
  {
    id: 3,
    title: 'Design UX/UI Moderne',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
    rating: 4.9,
    students: 3156,
    duration: '28h',
    price: 69,
    instructor: 'Sophie Bernard',
    level: 'Débutant'
  },
  {
    id: 4,
    title: 'Marketing Digital Avancé',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
    rating: 4.7,
    students: 2234,
    duration: '32h',
    price: 75,
    instructor: 'Lucas Petit',
    level: 'Intermédiaire'
  }
];

const stats = [
  { icon: Users, value: '50K+', label: 'Étudiants actifs' },
  { icon: BookOpen, value: '200+', label: 'Cours disponibles' },
  { icon: Award, value: '98%', label: 'Taux de satisfaction' },
  { icon: Globe, value: '45+', label: 'Pays représentés' }
];

const features = [
  {
    icon: Sparkles,
    title: 'Contenu Premium',
    description: 'Des cours créés par des experts de l\'industrie avec des mises à jour régulières.'
  },
  {
    icon: Clock,
    title: 'Apprentissage Flexible',
    description: 'Apprenez à votre rythme, où que vous soyez, sur tous vos appareils.'
  },
  {
    icon: Award,
    title: 'Certifications Reconnues',
    description: 'Obtenez des certificats valorisés par les entreprises du monde entier.'
  },
  {
    icon: TrendingUp,
    title: 'Suivi de Progression',
    description: 'Suivez votre évolution et atteignez vos objectifs d\'apprentissage.'
  }
];

const testimonials = [
  {
    name: 'Claire Dubois',
    role: 'Développeuse Front-end',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    content: 'EduVerse a transformé ma carrière. Les cours sont excellents et les instructeurs très compétents.',
    rating: 5
  },
  {
    name: 'Thomas Laurent',
    role: 'Data Analyst',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: 'La qualité des formations est exceptionnelle. J\'ai pu monter en compétences rapidement.',
    rating: 5
  },
  {
    name: 'Emma Martin',
    role: 'UX Designer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    content: 'Une plateforme intuitive avec un contenu de grande qualité. Je recommande vivement !',
    rating: 5
  }
];

export function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Plateforme #1 en France</span>
            </div>
            <h1 className="hero-title">
              Développez vos <span className="gradient-text">compétences</span> avec les meilleurs experts
            </h1>
            <p className="hero-description">
              Rejoignez plus de 50 000 apprenants et accédez à des centaines de formations 
              de qualité pour booster votre carrière.
            </p>
            <div className="hero-actions">
              <Link to="/formations" className="btn btn-primary btn-lg">
                Explorer les cours
                <ArrowRight size={20} />
              </Link>
              <button className="btn btn-outline btn-lg">
                <Play size={20} />
                Voir la démo
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars">
                {[1,2,3,4,5].map(i => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/40?img=${i+10}`} 
                    alt="User"
                    className="trust-avatar"
                  />
                ))}
              </div>
              <div className="trust-text">
                <div className="trust-stars">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                  ))}
                </div>
                <span>4.9/5 basé sur 2000+ avis</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card hero-card-main">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=350&fit=crop" 
                alt="Learning"
              />
              <div className="hero-card-overlay">
                <div className="hero-card-badge">
                  <Play size={20} fill="white" />
                </div>
              </div>
            </div>
            <div className="hero-card hero-card-float-1">
              <div className="float-card-icon">
                <Award size={24} />
              </div>
              <div>
                <p className="float-card-value">15K+</p>
                <p className="float-card-label">Certificats délivrés</p>
              </div>
            </div>
            <div className="hero-card hero-card-float-2">
              <div className="float-card-icon success">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="float-card-value">+85%</p>
                <p className="float-card-label">Évolution carrière</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  <stat.icon size={28} />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="courses-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Formations Populaires</h2>
            <p className="section-subtitle">
              Découvrez nos cours les plus appréciés par notre communauté d'apprenants
            </p>
          </div>
          <div className="courses-grid">
            {featuredCourses.map((course, index) => (
              <div key={course.id} className="course-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                  <div className="course-category">{course.category}</div>
                  <div className="course-level">{course.level}</div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-instructor">Par {course.instructor}</p>
                  <div className="course-meta">
                    <div className="course-rating">
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span>{course.rating}</span>
                      <span className="course-students">({course.students})</span>
                    </div>
                    <div className="course-duration">
                      <Clock size={16} />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <div className="course-footer">
                    <div className="course-price">{course.price}€</div>
                    <Link to={`/formations/${course.id}`} className="btn btn-primary btn-sm">
                      Voir le cours
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/formations" className="btn btn-secondary btn-lg">
              Voir toutes les formations
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pourquoi choisir EduVerse ?</h2>
            <p className="section-subtitle">
              Une expérience d'apprentissage unique conçue pour votre réussite
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <feature.icon size={28} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Ce que disent nos étudiants</h2>
            <p className="section-subtitle">
              Des milliers d'apprenants ont transformé leur carrière avec EduVerse
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div>
                    <p className="testimonial-name">{testimonial.name}</p>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à commencer votre parcours ?</h2>
            <p>Rejoignez notre communauté et accédez à des formations de qualité.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Créer un compte gratuit
                <ArrowRight size={20} />
              </Link>
              <Link to="/formations" className="btn btn-outline btn-lg">
                Explorer les cours
              </Link>
            </div>
            <div className="cta-features">
              <div className="cta-feature">
                <CheckCircle size={20} />
                <span>Accès gratuit aux cours d'introduction</span>
              </div>
              <div className="cta-feature">
                <CheckCircle size={20} />
                <span>Certificats reconnus</span>
              </div>
              <div className="cta-feature">
                <CheckCircle size={20} />
                <span>Support 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
