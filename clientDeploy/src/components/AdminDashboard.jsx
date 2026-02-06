// src/components/AdminDashboard.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  Settings, 
  Search, 
  Bell, 
  MoreVertical,
  Cake,
  Sparkles,
  Clock,
  TrendingUp,
  Users,
  CheckCircle2,
  Menu, // Added for Mobile
  X     // Added for Mobile
} from 'lucide-react';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f3f4f6] text-grace-navy font-sans overflow-hidden">
      
      {/* 1. EXECUTIVE SIDEBAR 
        - Mobile: Fixed, Slide-in (z-50)
        - Desktop: Static, Always visible
      */}
      
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div className={`
        fixed inset-y-0 left-0 w-72 bg-grace-navy text-white flex flex-col shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:static md:flex
      `}>
        <div className="p-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-serif font-bold tracking-wider flex items-center gap-2">
              Grace<span className="text-grace-gold">Portal</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Admin Workspace</p>
          </div>
          {/* Close Button (Mobile Only) */}
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <SidebarItem icon={<Calendar size={20} />} label="Schedule" />
          <SidebarItem icon={<Users size={20} />} label="Clients" />
          <div className="pt-4 pb-2">
            <p className="px-4 text-[10px] uppercase font-bold text-gray-500 tracking-widest">Pipelines</p>
          </div>
          <SidebarItem icon={<Sparkles size={20} />} label="Decor Requests" />
          <SidebarItem icon={<Cake size={20} />} label="Cake Orders" />
        </nav>
        
        <div className="p-6 border-t border-white/10">
           <SidebarItem icon={<Settings size={20} />} label="System Settings" />
           <div className="mt-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-grace-gold flex items-center justify-center text-grace-navy font-bold">GB</div>
              <div>
                  <p className="text-sm font-medium">Grace Admin</p>
                  <p className="text-xs text-gray-400">Owner Access</p>
              </div>
           </div>
        </div>
      </div>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col overflow-hidden relative w-full">
        
        {/* Top Header */}
        <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-4 md:px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            {/* Mobile Toggle Button */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-grace-navy hover:bg-gray-100 rounded-lg md:hidden"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="font-serif text-lg md:text-2xl font-bold text-grace-navy">Dashboard</h2>
              <p className="text-[10px] md:text-xs text-gray-500 hidden md:flex items-center gap-2">
                  Last updated: <span className="font-mono">Today, 10:42 AM</span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative group hidden sm:block">
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-grace-navy transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search orders..." 
                    className="pl-10 pr-4 py-2 bg-gray-100 rounded-full border border-transparent focus:bg-white focus:border-gray-300 focus:outline-none transition-all w-40 md:w-64 text-sm"
                />
            </div>
            {/* Mobile Search Icon Only */}
            <button className="sm:hidden p-2 text-gray-500 bg-gray-100 rounded-full">
               <Search size={20} />
            </button>

            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          
          {/* A. KPI METRICS ROW */}
          {/* Responsive Grid: 1 col mobile, 2 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-10">
            <StatCard 
                title="Pending Inquiries" 
                value="12" 
                icon={<Bell className="text-white" size={20} />}
                color="bg-grace-navy"
                trend="+3 New"
            />
             <StatCard 
                title="Decor Revenue" 
                value="$4.2k" 
                icon={<Sparkles className="text-white" size={20} />}
                color="bg-blue-600"
                trend="+12% vs last mo"
            />
             <StatCard 
                title="Bakery Sales" 
                value="$2.8k" 
                icon={<Cake className="text-white" size={20} />}
                color="bg-rose-500"
                trend="On Target"
            />
             <StatCard 
                title="Upcoming Events" 
                value="8" 
                icon={<Calendar className="text-white" size={20} />}
                color="bg-grace-gold"
                textColor="text-grace-navy"
                trend="This Week"
            />
          </div>

          {/* B. THE SPLIT PIPELINE (Kanban Board) */}
          {/* Responsive Grid: 1 col mobile/tablet, 2 cols large desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-20">
            
            {/* COLUMN 1: DECOR WORKFLOW */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end mb-2 px-1">
                <h3 className="font-bold flex items-center gap-3 text-grace-navy text-lg">
                  <span className="w-2 h-8 rounded-full bg-blue-600"></span>
                  Decor Inquiries
                </h3>
                <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">5 Action Items</span>
              </div>

              <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 min-h-[300px] md:min-h-[500px] flex flex-col gap-4">
                  {/* Card 1 */}
                  <InquiryCard 
                    id="#DEC-2024"
                    name="Sarah Jenkins"
                    type="decor"
                    title="La Dolce Vita Theme"
                    detail="Outdoor Venue • 50 Guests"
                    date="Oct 12"
                    status="New Request"
                    price="Est. $1,500"
                  />
                  {/* Card 2 */}
                  <InquiryCard 
                    id="#DEC-2025"
                    name="Mike Ross"
                    type="decor"
                    title="Dragon Ball Z Setup"
                    detail="Indoor Hall • Large Backdrop"
                    date="Nov 05"
                    status="In Discussion"
                    price="Est. $2,200"
                  />
                  {/* Card 3 */}
                  <InquiryCard 
                    id="#DEC-2026"
                    name="Amanda Waller"
                    type="decor"
                    title="Elegant White Wedding"
                    detail="Ballroom • 200 Guests"
                    date="Dec 12"
                    status="Deposit Paid"
                    price="$5,000"
                    isPaid
                  />
              </div>
            </div>

            {/* COLUMN 2: CAKE WORKFLOW */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end mb-2 px-1">
                <h3 className="font-bold flex items-center gap-3 text-grace-navy text-lg">
                  <span className="w-2 h-8 rounded-full bg-rose-500"></span>
                  Cake Orders
                </h3>
                <span className="text-xs font-bold bg-rose-100 text-rose-700 px-3 py-1 rounded-full">7 Action Items</span>
              </div>

              <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100 min-h-[300px] md:min-h-[500px] flex flex-col gap-4">
                   {/* Card 1 */}
                  <InquiryCard 
                    id="#CAK-892"
                    name="Emily Blunt"
                    type="cake"
                    title="3-Tier Vanilla Bean"
                    detail="Floral Accents • Gluten Free"
                    date="Sep 28"
                    status="New Order"
                    price="$450"
                  />
                   {/* Card 2 */}
                   <InquiryCard 
                    id="#CAK-895"
                    name="John Doe"
                    type="cake"
                    title="Chocolate Drip Cake"
                    detail="Servings: 20 • Gold Leaf"
                    date="Oct 02"
                    status="Baking"
                    price="$180"
                    isPaid
                  />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

// --- Sub-components ---

const SidebarItem = ({ icon, label, active }) => (
  <div className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl cursor-pointer transition-all duration-200 group ${active ? 'bg-white/10 text-white shadow-lg backdrop-blur-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
    <div className={`${active ? 'text-grace-gold' : 'group-hover:text-grace-gold transition-colors'}`}>
        {icon}
    </div>
    <span className="text-sm font-medium tracking-wide">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-grace-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]" />}
  </div>
);

const StatCard = ({ title, value, icon, color, trend, textColor = "text-white" }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group"
  >
    <div className="flex justify-between items-start z-10">
        <div>
            <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider">{title}</h4>
            <span className="text-2xl font-bold text-grace-navy mt-1 block">{value}</span>
        </div>
        <div className={`w-10 h-10 rounded-xl ${color} ${textColor} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
            {icon}
        </div>
    </div>
    <div className="z-10 mt-auto">
        <span className="text-[10px] font-bold bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">
            {trend}
        </span>
    </div>
    {/* Background Decoration */}
    <div className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-10 ${color}`} />
  </motion.div>
);

const InquiryCard = ({ id, name, type, title, detail, date, status, price, isPaid }) => {
  const isDecor = type === 'decor';
  const accentColor = isDecor ? 'text-blue-600' : 'text-rose-600';
  const bgBadge = isDecor ? 'bg-blue-50 text-blue-700' : 'bg-rose-50 text-rose-700';
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
      className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 cursor-pointer relative group"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{id}</span>
        <button className="text-gray-300 hover:text-gray-600"><MoreVertical size={16} /></button>
      </div>
      
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white ${isDecor ? 'bg-blue-600' : 'bg-rose-500'}`}>
            {name.charAt(0)}
        </div>
        <div>
            <h4 className="font-bold text-grace-navy text-sm leading-tight">{title}</h4>
            <span className="text-xs text-gray-500">{name}</span>
        </div>
      </div>
      
      <div className="py-3 border-t border-b border-gray-50 my-3">
         <p className="text-xs text-gray-500 flex items-center gap-2">
             <span className={`w-1.5 h-1.5 rounded-full ${isDecor ? 'bg-blue-400' : 'bg-rose-400'}`}></span>
             {detail}
         </p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
             <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${bgBadge} uppercase tracking-wide`}>
                {status}
             </span>
             {isPaid && <span className="text-green-500"><CheckCircle2 size={16} /></span>}
        </div>
        
        <div className="flex flex-col items-end">
             <span className="text-xs font-bold text-grace-navy">{price}</span>
             <div className="flex items-center gap-1 text-[10px] text-gray-400">
                <Clock size={10} /> {date}
             </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;