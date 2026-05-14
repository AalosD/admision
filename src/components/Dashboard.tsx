import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PlusSquare, 
  Edit3, 
  FileText, 
  Calendar, 
  CheckSquare, 
  Ticket, 
  BadgeDollarSign,
  ChevronDown,
  ChevronRight,
  Check,
  AlertCircle,
  CalendarDays,
  Clock,
  Camera,
  Plus
} from 'lucide-react';

const toolbarItems = [
  { 
    icon: PlusSquare, 
    label: 'Agregar ficha',
    hasDropdown: true,
    dropdownItems: [
      { icon: Plus, label: 'Nueva ficha' },
      { icon: Edit3, label: 'Editar ficha' },
    ]
  },
  { icon: Camera, label: 'Subir fotografía' },
  { icon: FileText, label: 'Boleta de pago' },
  { icon: Calendar, label: 'Fecha de examen' },
  { icon: CheckSquare, label: 'Confirmar fecha' },
  { icon: Ticket, label: 'Pase de entrada' },
  { icon: BadgeDollarSign, label: 'Facturación' },
];

const steps = [
  { label: 'Agregar ficha', completed: true },
  { label: 'Boleta de pago', completed: false },
  { label: 'Fecha de examen', completed: false },
  { label: 'Confirmar fecha', completed: false },
  { label: 'Pase de entrada', completed: false },
];
export default function Dashboard({ onAddTicket, onUploadPhoto }: { onAddTicket?: () => void, onUploadPhoto?: () => void }) {
  const [showProgress, setShowProgress] = useState(true);
  const [activeTab, setActiveTab] = useState('Agregar ficha');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#2D3958] text-white px-8 py-4.5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold">Proceso de Admisión</h1>
            <span className="text-xl lg:text-3xl font-bold">Agosto - Diciembre 2026</span>
          </div>

          {/* Improved UX Toolbar - No blue background */}
          <div className="bg-white text-gray-600 border-b border-gray-100 relative z-30">
            <nav className="flex items-center px-2 py-2 overflow-visible">
              <div className="flex flex-wrap gap-1">
                {toolbarItems.map((item, index) => {
                  const isActive = item.label === 'Agregar ficha';
                  
                  if (item.hasDropdown) {
                    return (
                      <div key={index} className="relative">
                        <button 
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          className={`
                            flex items-center gap-2.5 px-5 py-3 rounded-lg transition-all duration-300
                            text-xs lg:text-[13px] font-bold whitespace-nowrap relative group
                            ${isActive 
                              ? 'bg-blue-50 text-[#1a5fb4] shadow-sm' 
                              : 'text-gray-400 hover:text-blue-600 hover:bg-gray-50 cursor-default'}
                          `}
                        >
                          <div className="flex items-center gap-2.5">
                            <item.icon size={16} strokeWidth={isActive ? 3 : 2} className="transition-transform group-hover:-translate-y-0.5" />
                            {item.label}
                            <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                          </div>
                          {isActive && (
                            <motion.div 
                              layoutId="activeTabUnderline"
                              className="absolute bottom-1 left-4 right-4 h-0.5 bg-blue-500 rounded-full"
                            />
                          )}
                        </button>
                        
                        <AnimatePresence>
                          {isDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                            >
                              {item.dropdownItems?.map((dropItem, dropIndex) => (
                                <button
                                  key={dropIndex}
                                  onClick={() => {
                                    setIsDropdownOpen(false);
                                    if (dropItem.label === 'Nueva ficha') onAddTicket?.();
                                  }}
                                  className="w-full flex items-center gap-3 px-4 py-3 text-xs lg:text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-[#1a5fb4] transition-colors text-left"
                                >
                                  <dropItem.icon size={16} />
                                  {dropItem.label}
                                  <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <button 
                      key={index}
                      onClick={() => {
                        if (item.label === 'Subir fotografía') {
                          onUploadPhoto?.();
                        }
                      }}
                      className={`
                        flex items-center gap-2.5 px-5 py-3 rounded-lg transition-all duration-300
                        text-xs lg:text-[13px] font-bold whitespace-nowrap relative group
                        ${item.label === 'Subir fotografía' ? 'text-gray-600 hover:text-blue-600 hover:bg-gray-50' : 'text-gray-400 cursor-default'}
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <item.icon size={16} strokeWidth={2} className="transition-transform group-hover:-translate-y-0.5" />
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="p-6 lg:p-10 space-y-8">
            {/* User Info Card */}
            <div className="bg-white rounded-xl border-2 border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] p-6 lg:p-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-[#1a5fb4] mb-6">Aspirantes Registrados</h2>
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b-2 border-orange-400/20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-6 lg:gap-12">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Nombre</p>
                    <p className="text-[#1a5fb4] text-lg font-bold">Fulanito Pérez López</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">CURP</p>
                    <p className="text-[#1a5fb4] text-lg font-bold">DENJ070809HCHRT2</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Fichas</p>
                    <p className="text-[#1a5fb4] text-lg font-bold text-center lg:text-left">1</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setShowProgress(!showProgress)}
                  className="flex items-center justify-center gap-2 text-[#1a5fb4] font-bold text-lg hover:opacity-80 transition-all group"
                >
                  Ver progreso 
                  <motion.div
                    animate={{ rotate: showProgress ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <ChevronDown size={24} className="group-hover:translate-y-0.5 transition-transform" />
                  </motion.div>
                </button>
              </div>

              {/* Collapsible Progress Steps */}
              <AnimatePresence>
                {showProgress && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-12 pt-4">
                      <h3 className="text-[#1a5fb4] font-bold text-lg mb-10 px-4 flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-orange-400 rounded-full" />
                        Tu progreso
                      </h3>
                      <div className="relative px-4 pb-4">
                        {/* Progress Line */}
                        <div className="absolute top-4 left-6 right-6 h-1 bg-gray-100 rounded-full">
                          <div className="h-full w-1/4 bg-gray-300 rounded-full" />
                        </div>
                        
                        <div className="relative flex justify-between">
                          {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center gap-4 group">
                              <div className={`
                                w-9 h-9 rounded-full flex items-center justify-center z-10 
                                transition-all duration-300 shadow-sm
                                ${step.completed ? 'bg-gray-300 scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}
                              `}>
                                {step.completed ? (
                                  <Check size={20} className="text-white" strokeWidth={3.5} />
                                ) : (
                                  <div className="w-2.5 h-2.5 bg-gray-300 rounded-full" />
                                )}
                              </div>
                              <span className={`
                                text-[10px] lg:text-xs text-center font-bold max-w-[80px] leading-tight transition-colors
                                ${step.completed ? 'text-[#555]' : 'text-gray-400'}
                              `}>
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Deadline Section */}
            <div className="flex flex-col items-center pt-8 text-center bg-white/50 rounded-2xl py-10 border border-transparent hover:border-gray-100 transition-colors">
              <p className="text-[#666] font-semibold text-lg lg:text-xl mb-8">
                Fecha límite para selección de fecha y hora de examen:
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 lg:gap-12 items-center mb-12">
                <div className="flex items-center gap-4 text-red-500 bg-red-50/50 px-6 py-4 rounded-2xl border border-red-100 shadow-sm">
                  <CalendarDays size={32} />
                  <span className="text-3xl lg:text-4xl font-black tracking-tight">14/mar/2026</span>
                </div>
                <div className="flex items-center gap-4 text-red-400 bg-red-50/30 px-6 py-4 rounded-2xl border border-red-50 shadow-sm">
                  <Clock size={32} />
                  <span className="text-3xl lg:text-4xl font-black tracking-tight">11:59 p. m.</span>
                </div>
              </div>

              {/* Attention Box */}
              <div className="w-full max-w-3xl bg-blue-50/40 rounded-2xl p-10 border border-blue-100/50 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#F97373]" />
                <div className="flex flex-col items-center relative z-10">
                  <div className="flex items-center gap-4 text-[#F97373] mb-6">
                    <div className="p-2 bg-red-50 rounded-xl">
                      <AlertCircle size={36} />
                    </div>
                    <span className="text-2xl lg:text-3xl font-black text-gray-800 uppercase tracking-wide">Atención</span>
                  </div>
                  <div className="w-32 h-1 bg-[#F97373]/20 mb-8 rounded-full" />
                  <p className="text-gray-600 font-bold text-lg lg:text-xl leading-relaxed max-w-xl">
                    Si no <span className="text-red-500 underline decoration-red-200 underline-offset-4">confirmas</span> la fecha y hora, no podrás <br className="hidden lg:block" />
                    acceder al pase de entrada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
