import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import '../styles/HeroSection.css';

const HeroSection: React.FC = () => {
  const constraintsRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    }
  };

  const floatingShapesVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        repeat: Infinity,
        repeatType: "reverse",
        duration: 3
      }
    }
  };

  const scrollDownVariants = {
    animate: {
      y: [0, 10, 0],
      opacity: [0.6, 1, 0.6],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 1.5
      }
    }
  };

  return (
    <section className="hero-section" id="accueil">
      <div className="hero-shapes">
        <motion.div 
          className="shape shape-1"
          variants={floatingShapesVariants}
          animate="animate"
        ></motion.div>
        <motion.div 
          className="shape shape-2"
          variants={floatingShapesVariants}
          animate="animate"
          transition={{ delay: 0.5 }}
        ></motion.div>
        <motion.div 
          className="shape shape-3"
          variants={floatingShapesVariants}
          animate="animate"
          transition={{ delay: 1 }}
        ></motion.div>
        <motion.div 
          className="shape shape-4"
          variants={floatingShapesVariants}
          animate="animate"
          transition={{ delay: 1.5 }}
        ></motion.div>
      </div>

      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          ref={constraintsRef}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            className="hero-tagline" 
            variants={itemVariants}
          >
            Experts en Design & Développement Web
          </motion.span>
          
          <motion.h1 
            className="hero-title" 
            variants={itemVariants}
          >
            Transformez Votre Présence En Ligne <span className="highlight">Avec Style</span>
          </motion.h1>
          
          <motion.p 
            className="hero-description" 
            variants={itemVariants}
          >
            Nous créons des sites vitrines modernes, élégants et optimisés pour convertir vos visiteurs en clients fidèles. Notre approche sur mesure garantit une expérience utilisateur exceptionnelle.
          </motion.p>
          
          <motion.div 
            className="hero-cta" 
            variants={itemVariants}
          >
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Demander un devis
            </motion.a>
            
            <motion.a 
              href="#portfolio" 
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir nos réalisations
            </motion.a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            transition: { 
              delay: 0.8, 
              duration: 0.8, 
              type: "spring", 
              stiffness: 50 
            } 
          }}
          whileHover="hover"
        >
          <motion.div 
            className="image-container"
            variants={imageVariants}
          >
            <img 
              src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
              alt="Conception web professionnelle"
            />
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        className="scroll-down"
        variants={scrollDownVariants}
        animate="animate"
      >
        <span className="scroll-text">Défiler</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </section>
  );
};

export default HeroSection;
