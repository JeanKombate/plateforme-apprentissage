import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Star, 
  Clock, 
  Grid,
  List,
  SlidersHorizontal
} from 'lucide-react';
import './Formations.css';

const allCourses = [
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
    level: 'Intermédiaire',
    description: 'Apprenez à créer des applications web complètes avec les technologies modernes.'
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
    level: 'Avancé',
    description: 'Maîtrisez les algorithmes de machine learning et l\'analyse de données.'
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
    level: 'Débutant',
    description: 'Créez des interfaces utilisateur intuitives et esthétiques.'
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
    level: 'Intermédiaire',
    description: 'Stratégies avancées pour le marketing numérique et la croissance.'
  },
  {
    id: 5,
    title: 'Python pour Débutants',
    category: 'Développement',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
    rating: 4.9,
    students: 5623,
    duration: '25h',
    price: 49,
    instructor: 'Pierre Leroy',
    level: 'Débutant',
    description: 'Introduction complète à la programmation Python.'
  },
  {
    id: 6,
    title: 'Intelligence Artificielle',
    category: 'Data Science',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    rating: 4.8,
    students: 1456,
    duration: '45h',
    price: 99,
    instructor: 'Claire Moreau',
    level: 'Avancé',
    description: 'Plongez dans le monde de l\'IA et du deep learning.'
  },
  {
    id: 7,
    title: 'React.js Masterclass',
    category: 'Développement',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    rating: 4.9,
    students: 3421,
    duration: '38h',
    price: 85,
    instructor: 'Antoine Durand',
    level: 'Intermédiaire',
    description: 'Devenez expert en développement React moderne.'
  },
  {
    id: 8,
    title: 'Photographie Professionnelle',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=250&fit=crop',
    rating: 4.6,
    students: 1876,
    duration: '20h',
    price: 59,
    instructor: 'Julie Blanc',
    level: 'Débutant',
    description: 'Maîtrisez l\'art de la photographie numérique.'
  },
  {
    id: 9,
    title: 'SEO & Référencement',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=250&fit=crop',
    rating: 4.7,
    students: 2341,
    duration: '18h',
    price: 55,
    instructor: 'Marc Dubois',
    level: 'Intermédiaire',
    description: 'Optimisez votre visibilité sur les moteurs de recherche.'
  }
];

const categories = ['Tous', 'Développement', 'Data Science', 'Design', 'Marketing'];
const levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];

export function Formations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedLevel, setSelectedLevel] = useState('Tous');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'Tous' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="formations-page">
      <section className="formations-hero">
        <div className="container">
          <h1>Explorez nos Formations</h1>
          <p>Découvrez des centaines de cours pour développer vos compétences</p>
          
          <div className="search-container">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Rechercher une formation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={20} />
              Filtres
            </button>
          </div>
        </div>
      </section>

      <section className="formations-content">
        <div className="container">
          <div className={`filters-panel ${showFilters ? 'active' : ''}`}>
            <div className="filter-group">
              <label>Catégorie</label>
              <div className="filter-options">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <label>Niveau</label>
              <div className="filter-options">
                {levels.map(level => (
                  <button
                    key={level}
                    className={`filter-btn ${selectedLevel === level ? 'active' : ''}`}
                    onClick={() => setSelectedLevel(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="formations-header">
            <p className="results-count">
              <strong>{filteredCourses.length}</strong> formation{filteredCourses.length > 1 ? 's' : ''} trouvée{filteredCourses.length > 1 ? 's' : ''}
            </p>
            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid size={20} />
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          <div className={`formations-grid ${viewMode}`}>
            {filteredCourses.map((course, index) => (
              <div 
                key={course.id} 
                className="formation-card"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="formation-image">
                  <img src={course.image} alt={course.title} />
                  <div className="formation-category">{course.category}</div>
                  <div className="formation-level">{course.level}</div>
                </div>
                <div className="formation-content">
                  <h3 className="formation-title">{course.title}</h3>
                  <p className="formation-description">{course.description}</p>
                  <p className="formation-instructor">Par {course.instructor}</p>
                  <div className="formation-meta">
                    <div className="formation-rating">
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span>{course.rating}</span>
                      <span className="formation-students">({course.students})</span>
                    </div>
                    <div className="formation-duration">
                      <Clock size={16} />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <div className="formation-footer">
                    <div className="formation-price">{course.price}€</div>
                    <Link to={`/formations/${course.id}`} className="btn btn-primary btn-sm">
                      Voir le cours
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="no-results">
              <p>Aucune formation trouvée pour ces critères.</p>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
                  setSelectedLevel('Tous');
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
