// src/components/InquiryOverlay.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Palette, Layers, ArrowRight, Check } from 'lucide-react';

const InquiryOverlay = ({ isOpen, onClose, type }) => {
  const isDecor = type === 'decor';
  
  // Luxury Color Logic
  const accentColor = isDecor ? 'text-blue-900' : 'text-rose-900';
  const iconBg = isDecor ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600';
  const ringFocus = isDecor ? 'focus:ring-blue-500/20' : 'focus:ring-rose-500/20';
  
  // Submit Button Gradient
  const buttonGradient = isDecor 
    ? 'bg-gradient-to-r from-blue-700 to-blue-900 hover:shadow-blue-900/20' 
    : 'bg-gradient-to-r from-rose-600 to-rose-800 hover:shadow-rose-900/20';

  const title = isDecor ? "Design Your Event" : "Curate Your Cake";
  const subtitle = isDecor ? "Tell us about the atmosphere you want to create." : "Let's define the flavors for your celebration.";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. High-End Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-grace-navy/80 backdrop-blur-md z-40"
          />

          {/* 2. Sliding Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            // Responsive Width: w-full on mobile, fixed 600px on desktop
            className="fixed top-0 right-0 h-full w-full md:w-[600px] bg-white z-50 shadow-2xl overflow-hidden flex flex-col"
          >
            
            {/* === HEADER === */}
            {/* Responsive Padding: px-6 mobile, px-10 desktop */}
            <div className="px-6 py-6 md:px-10 md:py-8 border-b border-gray-100 bg-white sticky top-0 z-10 flex justify-between items-start">
              <div>
                <span className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-2 block ${accentColor} opacity-70`}>
                    {isDecor ? 'Step 1: Decor Inquiry' : 'Step 1: Bakery Order'}
                </span>
                {/* Responsive Title Size */}
                <h2 className="text-2xl md:text-4xl font-serif text-grace-navy leading-tight">{title}</h2>
                <p className="text-gray-400 text-xs md:text-sm mt-2 font-light max-w-[80%] md:max-w-none">{subtitle}</p>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 md:p-3 bg-gray-50 rounded-full hover:bg-gray-100 hover:rotate-90 transition-all duration-300 text-grace-navy"
              >
                <X size={20} />
              </button>
            </div>

            {/* === SCROLLABLE FORM BODY === */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {/* Responsive Padding: p-6 mobile, p-10 desktop */}
              <form className="p-6 md:p-10 space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
                
                {/* 1. Date Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Event Date</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-grace-gold transition-colors">
                        <Calendar size={18} />
                    </div>
                    <input 
                        type="date" 
                        className={`w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-xl text-grace-navy font-medium outline-none focus:bg-white focus:border-gray-200 focus:ring-4 transition-all duration-300 ${ringFocus}`} 
                    />
                  </div>
                </div>

                {/* === DECOR FIELDS === */}
                {isDecor && (
                  <>
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Theme & Vibe</label>
                      <div className="relative group">
                        <div className={`absolute left-4 top-1/2 -translate-y-1/2 p-1.5 rounded-md ${iconBg}`}>
                            <Palette size={14} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="e.g. 'La Dolce Vita' or 'Dragon Ball Z'" 
                            className={`w-full pl-14 pr-4 py-4 bg-gray-50 border border-transparent rounded-xl text-grace-navy font-medium outline-none focus:bg-white focus:border-gray-200 focus:ring-4 transition-all duration-300 ${ringFocus}`}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Venue Setting</label>
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                          {['Indoor', 'Outdoor'].map((option) => (
                            <label key={option} className="cursor-pointer relative">
                                <input type="radio" name="venue" className="peer sr-only" />
                                <div className="p-4 rounded-xl border border-gray-200 text-center hover:bg-gray-50 peer-checked:border-blue-600 peer-checked:bg-blue-50 peer-checked:text-blue-700 transition-all duration-200">
                                    <span className="font-medium text-sm">{option}</span>
                                </div>
                                <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 text-blue-600 scale-0 peer-checked:scale-100 transition-all">
                                    <Check size={16} />
                                </div>
                            </label>
                          ))}
                      </div>
                    </div>
                  </>
                )}

                {/* === CAKE FIELDS === */}
                {!isDecor && (
                  <>
                     <div className="space-y-3">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Flavor Profile</label>
                      <div className="relative group">
                         <div className={`absolute left-4 top-1/2 -translate-y-1/2 p-1.5 rounded-md ${iconBg}`}>
                            <Layers size={14} />
                        </div>
                        <select className={`w-full pl-14 pr-4 py-4 bg-gray-50 border border-transparent rounded-xl text-grace-navy font-medium outline-none focus:bg-white focus:border-gray-200 focus:ring-4 transition-all duration-300 ${ringFocus} appearance-none`}>
                            <option>Vanilla Bean with Raspberry</option>
                            <option>Double Chocolate Ganache</option>
                            <option>Red Velvet & Cream Cheese</option>
                            <option>Lemon Zest with Curd</option>
                        </select>
                         <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                            <ArrowRight size={16} className="rotate-90" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                         <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Estimated Guests</label>
                         <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Select Range</span>
                      </div>
                      <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                         <div className="flex items-center gap-4 text-gray-400 mb-2">
                            <Users size={18} />
                            <span className="text-sm font-medium text-grace-navy">Serving Size</span>
                         </div>
                         <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-rose-600" />
                         <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
                             <span>Intimate (10)</span>
                             <span>Party (50)</span>
                             <span>Event (100+)</span>
                         </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Common Field: Notes */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Vision & Details</label>
                  <textarea 
                      rows="4" 
                      placeholder="Describe your vision, color palettes, or any allergies we should know about..." 
                      className={`w-full p-4 bg-gray-50 border border-transparent rounded-xl text-grace-navy outline-none focus:bg-white focus:border-gray-200 focus:ring-4 transition-all duration-300 ${ringFocus} resize-none`}
                  ></textarea>
                </div>
              </form>
            </div>

            {/* === FOOTER === */}
            <div className="p-6 md:p-8 border-t border-gray-100 bg-white z-10">
              <button 
                className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 ${buttonGradient}`}
              >
                {isDecor ? 'Check Availability' : 'Request Cake Quote'}
                <ArrowRight size={20} />
              </button>
              
              <div className="flex justify-center items-center gap-2 mt-4 opacity-50">
                <span className="w-1 h-1 rounded-full bg-grace-navy"></span>
                <p className="text-[10px] text-grace-navy uppercase tracking-widest">
                    Grace & Backdrop Secured Portal
                </p>
                <span className="w-1 h-1 rounded-full bg-grace-navy"></span>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default InquiryOverlay;