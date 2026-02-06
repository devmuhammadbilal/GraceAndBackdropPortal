// src/components/HeroSplit.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Cake } from 'lucide-react';
import InquiryOverlay from './InquiryOverlay';

const HeroSplit = () => {
  const [hoveredSide, setHoveredSide] = useState(null);
  const [modalState, setModalState] = useState({ isOpen: false, type: 'decor' });
  const [isMobile, setIsMobile] = useState(false);

  // 1. Detect Mobile Screen to disable width animations
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Check on load
    checkMobile();
    
    // Check on resize
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Luxury Animation Physics
  const transitionSettings = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

  // 2. Responsive Variants
  // On Desktop: We animate Width. 
  // On Mobile: We keep width at 100% and height static (handled via CSS classes).
  const splitVariants = {
    initial: { width: isMobile ? '100%' : '50%' },
    hover: { width: isMobile ? '100%' : '70%' }, 
    recede: { width: isMobile ? '100%' : '30%' },
  };

  const contentVariants = {
    initial: { opacity: 1, scale: 1, y: 0 },
    hover: { opacity: 1, scale: 1.05, y: -10 },
    recede: { opacity: isMobile ? 1 : 0.5, scale: isMobile ? 1 : 0.95, y: 0 }, // Don't fade out on mobile
  };

  const imageVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.1 },
    recede: { scale: 1.05 },
  };

  return (
    // changed: flex-col for mobile, md:flex-row for desktop
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-grace-navy relative">
      
      {/* =========================================
          LEFT SIDE - DECOR
         ========================================= */}
      <motion.div
        // changed: w-full h-[50vh] for mobile styling
        className="relative w-full h-[50vh] md:h-full flex flex-col justify-center items-center cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-white/10"
        onMouseEnter={() => !isMobile && setHoveredSide('left')}
        onMouseLeave={() => !isMobile && setHoveredSide(null)}
        animate={hoveredSide === 'left' ? 'hover' : hoveredSide === 'right' ? 'recede' : 'initial'}
        variants={splitVariants}
        transition={transitionSettings}
      >
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
         <motion.img 
            variants={!isMobile ? imageVariants : {}} // Disable zoom on mobile scroll to save performance
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1920&auto=format&fit=crop" 
            alt="Event Decor" 
            className="w-full h-full object-cover"
          />
          {/* Mobile Overlay: Stronger gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-grace-navy/90 via-grace-navy/20 to-transparent" />
          
          {/* Hover Darkening Overlay (Desktop Only) */}
          <div className={`absolute inset-0 bg-grace-navy transition-opacity duration-700 hidden md:block ${hoveredSide === 'left' ? 'opacity-10' : 'opacity-40'}`} />
          {/* Mobile Tint (Static) */}
          <div className="absolute inset-0 bg-grace-navy/30 md:hidden" />
        </div>

        {/* Content */}
        <motion.div 
          className="relative z-10 text-center px-6 md:px-12 max-w-xl"
          variants={contentVariants}
          transition={transitionSettings}
        >
          {/* Icon - Smaller on Mobile */}
          <div className="flex justify-center mb-3 md:mb-6 text-grace-gold drop-shadow-lg">
            <Sparkles size={isMobile ? 40 : 56} strokeWidth={1} />
          </div>
          
          {/* Heading - Responsive Text Size */}
          <h2 className="text-4xl md:text-7xl font-serif text-white mb-3 md:mb-6 tracking-tight drop-shadow-md leading-tight">
            The <span className="italic text-grace-gold">Backdrop</span>
          </h2>
          
          {/* Subtext - Hidden on very small screens if needed, or smaller font */}
          <p className="text-gray-200 text-sm md:text-lg font-sans font-light leading-relaxed mb-6 md:mb-10 opacity-90 max-w-[280px] md:max-w-none mx-auto">
            Transforming spaces into immersive worlds.
          </p>

          <motion.button 
            onClick={() => setModalState({ isOpen: true, type: 'decor' })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="group px-6 py-3 md:px-8 md:py-4 bg-white/10 backdrop-blur-xl border border-white/30 text-white rounded-full flex items-center gap-2 md:gap-3 mx-auto hover:bg-white hover:text-grace-navy transition-all duration-300 text-sm md:text-base"
          >
            <span className="font-medium tracking-wide">Design Your Event</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* =========================================
          RIGHT SIDE - CAKES
         ========================================= */}
      <motion.div
        // changed: w-full h-[50vh] for mobile styling
        className="relative w-full h-[50vh] md:h-full flex flex-col justify-center items-center cursor-pointer overflow-hidden"
        onMouseEnter={() => !isMobile && setHoveredSide('right')}
        onMouseLeave={() => !isMobile && setHoveredSide(null)}
        animate={hoveredSide === 'right' ? 'hover' : hoveredSide === 'left' ? 'recede' : 'initial'}
        variants={splitVariants}
        transition={transitionSettings}
      >
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            variants={!isMobile ? imageVariants : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=1920&auto=format&fit=crop" 
            alt="Custom Cakes" 
            className="w-full h-full object-cover"
          />
           {/* Mobile Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-grace-navy/90 via-grace-navy/20 to-transparent" />
           
           {/* Hover Overlay (Desktop) */}
          <div className={`absolute inset-0 bg-grace-navy transition-opacity duration-700 hidden md:block ${hoveredSide === 'right' ? 'opacity-10' : 'opacity-40'}`} />
          {/* Mobile Tint */}
          <div className="absolute inset-0 bg-grace-navy/30 md:hidden" />
        </div>

        {/* Content */}
        <motion.div 
          className="relative z-10 text-center px-6 md:px-12 max-w-xl"
          variants={contentVariants}
          transition={transitionSettings}
        >
          <div className="flex justify-center mb-3 md:mb-6 text-grace-gold drop-shadow-lg">
            <Cake size={isMobile ? 40 : 56} strokeWidth={1} />
          </div>

          <h2 className="text-4xl md:text-7xl font-serif text-white mb-3 md:mb-6 tracking-tight drop-shadow-md leading-tight">
            The <span className="italic text-grace-gold">Sweetness</span>
          </h2>
          <p className="text-gray-200 text-sm md:text-lg font-sans font-light leading-relaxed mb-6 md:mb-10 opacity-90 max-w-[280px] md:max-w-none mx-auto">
            Edible artistry tailored to your taste.
          </p>

          <motion.button 
            onClick={() => setModalState({ isOpen: true, type: 'cake' })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="group px-6 py-3 md:px-8 md:py-4 bg-white/10 backdrop-blur-xl border border-white/30 text-white rounded-full flex items-center gap-2 md:gap-3 mx-auto hover:bg-white hover:text-grace-navy transition-all duration-300 text-sm md:text-base"
          >
            <span className="font-medium tracking-wide">Browse Flavors</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* =========================================
          CENTER BRANDING (Floating Glass Pill)
         ========================================= */}
      <div className="absolute top-6 md:top-10 left-1/2 transform -translate-x-1/2 z-30 pointer-events-none w-max">
         <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-grace-navy/40 backdrop-blur-2xl border border-white/20 px-5 py-2 md:px-8 md:py-3 rounded-full shadow-2xl flex items-center gap-2 md:gap-3"
         >
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-grace-gold animate-pulse" />
            {/* Reduced text size for mobile */}
            <h1 className="text-white font-serif tracking-[0.15em] md:tracking-[0.2em] text-[10px] md:text-xs font-bold uppercase">
                Grace & Backdrop <span className="opacity-50 mx-1 md:mx-2">|</span> Portal
            </h1>
         </motion.div>
      </div>

      <InquiryOverlay 
        isOpen={modalState.isOpen} 
        type={modalState.type} 
        onClose={() => setModalState({ ...modalState, isOpen: false })} 
      />

    </div>
  );
};

export default HeroSplit;