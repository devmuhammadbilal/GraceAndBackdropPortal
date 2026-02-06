// src/components/LandingPage.jsx
import React from 'react';
import HeroSplit from './HeroSplit';
import FeaturedWorks from './FeaturedWorks';
import Services from './Services';
import { Instagram, Mail, Phone, ArrowRight, MapPin } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="bg-white overflow-x-hidden">
      
      {/* 1. The Interactive Hook */}
      <HeroSplit />

      {/* 2. The Services (Value Stack) */}
      <Services />

      {/* 3. The Portfolio (Versatility) */}
      <FeaturedWorks />

      {/* 4. Luxury Footer */}
      <footer className="bg-grace-navy text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
        
        {/* Background Texture */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-grace-gold/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
            
            {/* BRAND COLUMN (Col span 4) */}
            <div className="md:col-span-4 text-center md:text-left">
              <h2 className="text-3xl font-serif font-bold tracking-wide">Grace & Backdrop</h2>
              <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-xs mx-auto md:mx-0">
                Elevating events in Miami & surrounding areas with bespoke styling and confectionary artistry.
              </p>
              
              <div className="flex gap-4 justify-center md:justify-start mt-6">
                 <SocialIcon icon={<Instagram size={18} />} />
                 <SocialIcon icon={<Mail size={18} />} />
                 <SocialIcon icon={<Phone size={18} />} />
              </div>
            </div>

            {/* LINKS COLUMN (Col span 2) */}
            <div className="md:col-span-2 text-center md:text-left">
               <h4 className="text-grace-gold text-xs font-bold uppercase tracking-widest mb-6">Explore</h4>
               <ul className="space-y-4 text-sm text-gray-300">
                  <FooterLink label="Portfolio" />
                  <FooterLink label="Services" />
                  <FooterLink label="About Us" />
                  <FooterLink label="Client Portal" />
               </ul>
            </div>

             {/* CONTACT COLUMN (Col span 3) */}
             <div className="md:col-span-3 text-center md:text-left">
               <h4 className="text-grace-gold text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
               <ul className="space-y-4 text-sm text-gray-300">
                  <li className="flex flex-col md:flex-row items-center md:items-start gap-2">
                    <MapPin size={16} className="text-grace-gold mt-1" />
                    <span>Coral Gables, FL 33134</span>
                  </li>
                  <li className="flex flex-col md:flex-row items-center md:items-start gap-2">
                    <Mail size={16} className="text-grace-gold mt-1" />
                    <span>hello@gracebackdrop.com</span>
                  </li>
                  <li className="flex flex-col md:flex-row items-center md:items-start gap-2">
                    <Phone size={16} className="text-grace-gold mt-1" />
                    <span>(305) 555-0123</span>
                  </li>
               </ul>
            </div>

            {/* NEWSLETTER COLUMN (Col span 3) */}
            <div className="md:col-span-3">
               <h4 className="text-grace-gold text-xs font-bold uppercase tracking-widest mb-6 text-center md:text-left">Stay Updated</h4>
               <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-grace-gold transition-colors"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-grace-gold text-grace-navy rounded-md hover:bg-white transition-colors">
                     <ArrowRight size={16} />
                  </button>
               </div>
               <p className="text-[10px] text-gray-500 mt-3 text-center md:text-left">
                 Join our list for seasonal inspiration.
               </p>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="text-gray-500 text-xs text-center md:text-left">
                © 2024 Grace & Backdrop Events. All rights reserved.
            </div>
            <div className="flex gap-6 text-xs text-gray-500">
               <a href="#" className="hover:text-white transition">Privacy Policy</a>
               <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

// --- Sub-components for cleaner code ---

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-grace-gold hover:text-grace-navy transition-all duration-300">
    {icon}
  </a>
);

const FooterLink = ({ label }) => (
  <li>
    <a href="#" className="hover:text-grace-gold transition-colors">{label}</a>
  </li>
);

export default LandingPage;