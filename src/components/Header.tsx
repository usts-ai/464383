import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Header.css';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 100,
        damping: 15
      } 
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.1,
        type: "spring",
        stiffness: 100
      }
    })
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: "100vh", 
      transition: { 
        type: "tween", 
        duration: 0.3 
      } 
    },
    exit: { 
      opacity: 0, 
      height: 0, 
      transition: { 
        type: "tween", 
        duration: 0.3 
      } 
    }
  };

  return (
    <motion.header 
      className={`header ${scrolled ? 'scrolled' : ''}`}
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container header-container">
        <div className="logo">
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            <span className="logo-text">AgenceWeb<span className="highlight">Pro</span></span>
          </motion.a>
        </div>
        
        <nav className="desktop-nav">
          <ul className="nav-links">
            {['Accueil', 'Services', 'Portfolio', 'Témoignages', 'Contact'].map((item, index) => (
              <motion.li 
                key={item} 
                custom={index}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.a 
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ 
                    color: '#00AEEF', 
                    scale: 1.05,
                    transition: { duration: 0.2 } 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              </motion.li>
            ))}
          </ul>
        </nav>
        
        <motion.div 
          className="mobile-menu-btn"
          whileTap={{ scale: 0.9 }}
          onClick={toggleMobileMenu}
        >
          <div className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ul className="mobile-nav-links">
              {['Accueil', 'Services', 'Portfolio', 'Témoignages', 'Contact'].map((item, index) => (
                <motion.li 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0, 
                    transition: { delay: 0.1 + index * 0.1 } 
                  }}
                  exit={{ 
                    opacity: 0, 
                    x: -20, 
                    transition: { delay: 0.05 * index } 
                  }}
                >
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    onClick={toggleMobileMenu}
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
