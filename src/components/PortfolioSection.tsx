import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/PortfolioSection.css';

const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('tous');
  
  const categories = [
    { id: 'tous', label: 'Tous' },
    { id: 'vitrine', label: 'Site Vitrine' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'portfolio', label: 'Portfolio' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Restaurant Gastronomique',
      category: 'vitrine',
      image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Refonte du site vitrine pour un restaurant étoilé au guide Michelin.'
    },
    {
      id: 2,
      title: 'Studio de Design',
      category: 'portfolio',
      image: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Portfolio élégant pour un studio de design primé.'
    },
    {
      id: 3,
      title: 'Boutique de Mode',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'E-commerce de mode haut de gamme avec interface personnalisée.'
    },
    {
      id: 4,
      title: 'Cabinet d\'Architecte',
      category: 'vitrine',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Site vitrine moderne pour un cabinet d\'architecture contemporaine.'
    },
    {
      id: 5,
      title: 'Photographe Professionnel',
      category: 'portfolio',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1136&q=80',
      description: 'Portfolio immersif pour un photographe de renommée internationale.'
    },
    {
      id: 6,
      title: 'Artisan Chocolatier',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80',
      description: 'Boutique en ligne pour un artisan chocolatier de luxe.'
    }
  ];

  const filteredProjects = activeCategory === 'tous' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const projectVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15
      }
    },
    exit: {
      scale: 0.9,
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <section className="portfolio-section section" id="portfolio">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ 
            opacity: 1, 
            y: 0, 
            transition: { 
              type: "spring", 
              stiffness: 70, 
              damping: 15 
            } 
          }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-subtitle">Notre travail</span>
          <h2 className="section-title">Nos Réalisations</h2>
          <p className="section-description">
            Découvrez nos projets récents de sites WordPress sur-mesure, conçus avec soin pour répondre
            aux besoins spécifiques de nos clients et optimisés pour une expérience utilisateur exceptionnelle.
          </p>
        </motion.div>

        <motion.div 
          className="portfolio-filter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0, 
            transition: { 
              delay: 0.2, 
              type: "spring", 
              stiffness: 100 
            } 
          }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {categories.map(category => (
            <motion.button 
              key={category.id}
              className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 } 
              }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="portfolio-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map(project => (
              <motion.div 
                key={project.id}
                className="portfolio-item"
                variants={projectVariants}
                layout
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />
                  <div className="portfolio-overlay">
                    <motion.div 
                      className="portfolio-content"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ 
                        opacity: 1, 
                        y: 0,
                        transition: {
                          duration: 0.3
                        }
                      }}
                    >
                      <span className="project-category">{categories.find(c => c.id === project.category)?.label}</span>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      <motion.a 
                        href="#" 
                        className="project-link"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        Voir le projet
                      </motion.a>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="portfolio-cta">
          <motion.a 
            href="#contact" 
            className="btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Lancer votre projet
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
