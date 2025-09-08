import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/TestimonialsSection.css';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Durand",
      position: "Directrice, Restaurant Le Gourmet",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      quote: "AgenceWebPro a complètement transformé notre présence en ligne avec un site vitrine élégant qui reflète parfaitement l'atmosphère de notre restaurant. Nos réservations en ligne ont augmenté de 40% depuis le lancement!"
    },
    {
      id: 2,
      name: "Thomas Martin",
      position: "Fondateur, Studio Archideco",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      quote: "Nous avions besoin d'un portfolio moderne qui mette en valeur nos projets architecturaux de manière immersive. L'équipe d'AgenceWebPro a créé exactement ce que nous recherchions, avec une interface intuitive et un design soigné."
    },
    {
      id: 3,
      name: "Élodie Petit",
      position: "Fondatrice, Boutique Élégance",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
      quote: "Grâce au site e-commerce développé par AgenceWebPro, nous avons pu digitaliser notre boutique de mode et toucher une clientèle nationale. Le design est magnifique et l'interface d'administration est un jeu d'enfant à utiliser!"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrent(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    })
  };

  const dotVariants = {
    inactive: { scale: 1 },
    active: { 
      scale: 1.3,
      backgroundColor: "var(--secondary)",
      transition: { duration: 0.3 } 
    }
  };

  return (
    <section className="testimonials-section section" id="témoignages">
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
          <span className="section-subtitle">Ce que disent nos clients</span>
          <h2 className="section-title">Témoignages</h2>
          <p className="section-description">
            Découvrez les retours de nos clients satisfaits qui ont transformé leur présence en ligne grâce à nos solutions WordPress personnalisées.
          </p>
        </motion.div>

        <div className="testimonials-slider">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div 
              key={current}
              className="testimonial-slide"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <div className="testimonial-content">
                <div className="quote-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 11C10 12.104 9.104 13 8 13H7C6.448 13 6 12.552 6 12V11C6 10.448 6.448 10 7 10H8C8.551 10 9 9.552 9 9V8C9 7.448 8.551 7 8 7H7C6.448 7 6 7.448 6 8M18 11C18 12.104 17.104 13 16 13H15C14.448 13 14 12.552 14 12V11C14 10.448 14.448 10 15 10H16C16.552 10 17 9.552 17 9V8C17 7.448 16.552 7 16 7H15C14.448 7 14 7.448 14 8M7 17H17M7 5H17M5 5V19C5 20.105 5.895 21 7 21H17C18.105 21 19 20.105 19 19V5C19 3.895 18.105 3 17 3H7C5.895 3 5 3.895 5 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="testimonial-quote">{testimonials[current].quote}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <img src={testimonials[current].avatar} alt={testimonials[current].name} />
                  </div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonials[current].name}</h4>
                    <p className="author-position">{testimonials[current].position}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="testimonial-controls">
            <motion.button 
              className="control-btn prev"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <motion.button 
                  key={index}
                  className="dot"
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  variants={dotVariants}
                  animate={current === index ? "active" : "inactive"}
                />
              ))}
            </div>
            
            <motion.button 
              className="control-btn next"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
