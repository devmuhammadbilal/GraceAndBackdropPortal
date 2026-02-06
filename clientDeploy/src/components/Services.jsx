// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Cake, Star, Check, ArrowRight } from 'lucide-react';

const Services = () => {
  return (
    // Responsive Padding: py-20 for mobile, py-32 for desktop
    <section className="py-20 md:py-32 bg-grace-cream relative overflow-hidden">
      
      {/* Background Decor (Subtle Golden Glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px] bg-grace-gold/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
             <span className="h-[1px] w-8 bg-grace-navy/30"></span>
             <span className="text-grace-navy/60 text-xs font-bold tracking-[0.2em] uppercase">Our Expertise</span>
             <span className="h-[1px] w-8 bg-grace-navy/30"></span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            // Responsive Font Size
            className="text-3xl md:text-5xl font-serif text-grace-navy"
          >
            Curated Packages
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          
          {/* =========================================
              SERVICE 1: DECOR (Clean & Minimal)
             ========================================= */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }} // Framer Motion handles touch/hover gracefully
            // Responsive Padding: p-8 mobile, p-10 desktop
            className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="w-14 h-14 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-300">
              <Palette size={24} strokeWidth={1.5} />
            </div>
            
            <h3 className="text-2xl font-serif font-medium text-grace-navy mb-4">Event Styling</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8 font-light">
              Immersive environments tailored to your theme. Whether it's "La Dolce Vita" or a superhero saga, we build the world around you.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-blue-100 text-blue-600"><Check size={10} strokeWidth={3} /></div> 
                 Custom Backdrops
              </li>
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-blue-100 text-blue-600"><Check size={10} strokeWidth={3} /></div> 
                 Prop Fabrication
              </li>
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-blue-100 text-blue-600"><Check size={10} strokeWidth={3} /></div> 
                 Table Settings
              </li>
            </ul>

            <button className="text-blue-900 text-sm font-bold border-b border-blue-900/20 pb-1 hover:border-blue-900 transition-colors flex items-center gap-2 group-hover:gap-3">
                Explore Decor <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* =========================================
              SERVICE 2: BAKERY (Clean & Minimal)
             ========================================= */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="w-14 h-14 bg-rose-50 text-rose-900 rounded-full flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-300">
              <Cake size={24} strokeWidth={1.5} />
            </div>
            
            <h3 className="text-2xl font-serif font-medium text-grace-navy mb-4">Bespoke Bakery</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8 font-light">
              Not just a cake, but a centerpiece. From flavor profiles to structural integrity, our confectionary is designed to wow.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-rose-100 text-rose-600"><Check size={10} strokeWidth={3} /></div> 
                 Custom Flavors
              </li>
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-rose-100 text-rose-600"><Check size={10} strokeWidth={3} /></div> 
                 Sugar Artistry
              </li>
              <li className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-3">
                 <div className="p-1 rounded-full bg-rose-100 text-rose-600"><Check size={10} strokeWidth={3} /></div> 
                 Dessert Tables
              </li>
            </ul>

            <button className="text-rose-900 text-sm font-bold border-b border-rose-900/20 pb-1 hover:border-rose-900 transition-colors flex items-center gap-2 group-hover:gap-3">
                View Menu <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* =========================================
              SERVICE 3: VIP (High Value / "Black Card")
             ========================================= */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -15 }}
            // Responsive Transform: Only apply negative margin on MD (Desktop) screens
            className="relative bg-gradient-to-br from-grace-navy to-[#050914] p-8 md:p-10 rounded-2xl shadow-2xl transform md:-translate-y-8 border border-grace-gold/20 group overflow-hidden mt-6 md:mt-0"
          >
            {/* Glossy Overlay Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6 md:mb-8">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md text-grace-gold rounded-full flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300">
                        <Star size={24} fill="currentColor" className="text-grace-gold" />
                    </div>
                    <span className="bg-grace-gold text-grace-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                        Signature
                    </span>
                </div>
                
                <h3 className="text-2xl font-serif font-medium text-white mb-4">The Full Experience</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 md:mb-8 font-light">
                The ultimate peace of mind. We handle both the decor and the cake, ensuring perfect color matching and seamless delivery.
                </p>
                
                <ul className="space-y-4 mb-10">
                 <li className="text-xs font-bold text-gray-300 uppercase tracking-wide flex items-center gap-3">
                    <div className="p-1 rounded-full bg-grace-gold text-grace-navy"><Check size={10} strokeWidth={3} /></div> 
                    All-Inclusive Planning
                </li>
                <li className="text-xs font-bold text-gray-300 uppercase tracking-wide flex items-center gap-3">
                    <div className="p-1 rounded-full bg-grace-gold text-grace-navy"><Check size={10} strokeWidth={3} /></div> 
                    Priority Date Booking
                </li>
                <li className="text-xs font-bold text-gray-300 uppercase tracking-wide flex items-center gap-3">
                    <div className="p-1 rounded-full bg-grace-gold text-grace-navy"><Check size={10} strokeWidth={3} /></div> 
                    Delivery & Setup Included
                </li>
                </ul>

                <button className="w-full py-4 bg-grace-gold text-grace-navy font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2">
                 Get VIP Quote <ArrowRight size={18} />
                </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;