// src/components/FeaturedWorks.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "La Dolce Vita",
    category: "Luxury Styling",
    location: "Vizcaya Museum",
    /* OPTION 2: High-End Mediterranean Table Setting */
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=1200&auto=format&fit=crop",
    colSpan: "md:col-span-7", 
    height: "h-[400px] md:h-[500px]" // Responsive Height
  },
  {
    id: 2,
    title: "Anime Saga",
    category: "Character Themes",
    location: "Private Residence",
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=800&auto=format&fit=crop",
    colSpan: "md:col-span-5",
    height: "h-[400px] md:h-[500px]"
  },
  {
    id: 3,
    title: "Golden Jubilee",
    category: "Bespoke Cakes",
    location: "Faena Hotel",
    image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=800&auto=format&fit=crop",
    colSpan: "md:col-span-5",
    height: "h-[400px] md:h-[500px]"
  },
  {
    id: 4,
    title: "Miami Nights",
    category: "Event Production",
    location: "Rooftop 42",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    colSpan: "md:col-span-7",
    height: "h-[400px] md:h-[500px]"
  }
];

const FeaturedWorks = () => {
  return (
    // Responsive Padding: py-20 mobile, py-32 desktop
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-grace-gold/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
               <span className="h-[1px] w-8 md:w-12 bg-grace-gold"></span>
               <span className="text-grace-gold text-xs font-bold tracking-[0.2em] uppercase">Selected Works</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              // Responsive Typography
              className="text-4xl md:text-6xl font-serif text-grace-navy leading-tight"
            >
              Versatility in <br/> <span className="italic text-gray-400">Every Detail.</span>
            </motion.h2>
          </div>

          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="hidden md:block"
          >
             <button className="group flex items-center gap-2 text-grace-navy font-medium border-b border-grace-navy/30 pb-1 hover:border-grace-navy transition-all">
                View Full Portfolio <ArrowUpRight size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
             </button>
          </motion.div>
        </div>

        {/* The Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`relative group overflow-hidden rounded-xl cursor-pointer ${project.colSpan} ${project.height}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Image Container */}
              <div className="w-full h-full overflow-hidden">
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
              </div>

              {/* Overlay Gradient (Stronger on Mobile for text readability) */}
              <div className="absolute inset-0 bg-gradient-to-t from-grace-navy/90 via-grace-navy/20 to-transparent opacity-80 md:opacity-60 md:group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content & Floating Icon */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                
                {/* Top Right: Glass Arrow */}
                {/* Mobile: Always Visible (opacity-100). Desktop: Visible on Hover */}
                <div className="flex justify-end opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0">
                   <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white hover:text-grace-navy transition-colors">
                      <ArrowUpRight size={20} />
                   </div>
                </div>

                {/* Bottom Left: Text Info */}
                {/* Mobile: Static position. Desktop: Slides up on hover */}
                <div className="transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                   <motion.div 
                     initial={{ opacity: 0 }}
                     whileInView={{ opacity: 1 }} 
                     className="flex items-center gap-3 mb-2"
                   >
                     <span className="text-grace-gold text-[10px] font-bold uppercase tracking-widest bg-grace-navy/50 backdrop-blur-sm px-2 py-1 rounded">
                       {project.category}
                     </span>
                   </motion.div>
                   
                   <h3 className="text-2xl md:text-3xl font-serif text-white mb-1 group-hover:text-grace-gold transition-colors duration-300">
                     {project.title}
                   </h3>
                   
                   {/* Mobile: Always visible. Desktop: Fades in */}
                   <p className="text-gray-300 text-sm font-light tracking-wide opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100">
                     {project.location}
                   </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Mobile View More Button */}
        <div className="mt-12 text-center md:hidden">
            <button className="px-8 py-4 bg-grace-navy text-white rounded-full font-medium w-full shadow-lg">View Full Portfolio</button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedWorks;