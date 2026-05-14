import { Home, Users, Crosshair, LineChart, Search, UserCircle, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType } from '../App';

const menuItems = [
  { icon: Home, label: 'Inicio', view: 'notice' as ViewType },
  { icon: Users, label: 'Aspirantes Registrados', view: 'login' as ViewType },
  { icon: Crosshair, label: 'Demo Excoba' },
  { icon: LineChart, label: 'Puntaje de Examen' },
  { icon: Search, label: 'Consulta de Resultados' },
  { icon: UserCircle, label: 'Datos Generales' },
  { icon: LogOut, label: 'Cerrar Sesión' },
];

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  onLogout: () => void;
}

export default function Sidebar({ activeView, onViewChange, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (view?: ViewType, label?: string) => {
    if (label === 'Cerrar Sesión') {
       onLogout();
       setIsOpen(false);
       return;
    }
    if (view) {
      onViewChange(view);
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-2.5 right-4 z-50 p-1.5 bg-transparent text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Content */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white flex flex-col py-8
          transition-transform duration-300 ease-in-out border-r border-[#E5E7EB]
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="flex-1 px-2 space-y-1">
          {menuItems.map((item, index) => {
            const isActive = activeView === item.view || 
                           (item.view === 'notice' && activeView === 'inicio') ||
                           (item.view === 'login' && (activeView === 'dashboard' || activeView === 'addTicket' || activeView === 'uploadPhoto'));
            return (
              <button
                key={index}
                onClick={() => handleClick(item.view, item.label)}
                className={`
                  w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-all text-left group
                  ${isActive ? 'text-[#333] font-semibold bg-gray-50' : 'text-[#777] hover:bg-gray-100 hover:text-[#1a5fb4]'}
                `}
              >
                <item.icon 
                  size={18} 
                  className={`transition-colors ${isActive ? 'text-[#444]' : 'text-[#888] group-hover:text-[#1a5fb4]'}`} 
                  strokeWidth={1.5} 
                />
                <span className="text-[13px] tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-xs z-30"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

