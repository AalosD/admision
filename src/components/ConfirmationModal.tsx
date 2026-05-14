import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  XCircle, 
  CheckSquare, 
  IdCard, 
  User, 
  FileText, 
  Building2, 
  MapPin, 
  BookOpen, 
  CircleDollarSign, 
  Calendar 
} from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmationModal({ isOpen, onClose, onConfirm }: ConfirmationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100"
          >
            {/* Blue Header */}
            <div className="bg-[#2D60A8] py-4 text-center">
              <h2 className="text-white font-bold text-xl lg:text-2xl tracking-wider uppercase">
                Confirmación
              </h2>
            </div>

            {/* Content Body */}
            <div className="p-6 lg:p-10">
              <div className="text-center mb-8">
                <h3 className="text-[#444] font-bold text-lg lg:text-xl">
                  Solicitud de ficha para examen de admisión
                </h3>
                <div className="w-full h-[2px] bg-orange-400 mt-3 rounded-full opacity-80" />
              </div>

              {/* Main Info Card (CURP & Name) */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.06)] p-6 lg:p-10 mb-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-20">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-blue-50/50 rounded-full flex items-center justify-center text-[#2D60A8]">
                    <IdCard size={28} />
                  </div>
                  <div>
                    <p className="text-[#2D60A8] font-bold text-sm uppercase">Curp</p>
                    <p className="text-[#2D60A8] font-black text-lg">XXXX050607MCHSBNA7</p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-blue-50/50 rounded-full flex items-center justify-center text-[#2D60A8]">
                    <User size={28} />
                  </div>
                  <div>
                    <p className="text-[#2D60A8] font-bold text-sm uppercase">Nombre</p>
                    <p className="text-[#2D60A8] font-black text-lg">Pérez López Cosme Fulanito</p>
                  </div>
                </div>
              </div>

              {/* Grid Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 px-4 lg:px-10 mb-12">
                <DetailItem 
                  icon={FileText} 
                  label="Trámite" 
                  value="Nuevo ingreso" 
                />
                <DetailItem 
                  icon={Building2} 
                  label="Ciudad de Aplicación" 
                  value="Cd. Juárez" 
                />
                <DetailItem 
                  icon={MapPin} 
                  label="Campus" 
                  value="IADA Instituto de Arquitectura, Diseño y Arte" 
                />
                <DetailItem 
                  icon={BookOpen} 
                  label="Programa" 
                  value="53100-Arquitectura" 
                />
                <DetailItem 
                  icon={CircleDollarSign} 
                  label="Costo del examen" 
                  value="700.00 MXN" 
                />
                <DetailItem 
                  icon={Calendar} 
                  label="Periodo" 
                  value="Agosto - Diciembre 2026" 
                />
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-10">
                <button 
                  onClick={onClose}
                  className="w-full sm:w-auto min-w-[200px] border-2 border-red-200 text-red-500 font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-3 hover:bg-red-50 transition-colors active:scale-95"
                >
                  <XCircle size={22} strokeWidth={2.5} />
                  Cancelar
                </button>
                <button 
                  onClick={onConfirm}
                  className="w-full sm:w-auto min-w-[200px] bg-[#2D60A8] text-white font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-3 hover:bg-[#254f8a] transition-all shadow-lg shadow-blue-900/10 active:scale-95"
                >
                  <CheckSquare size={22} strokeWidth={2.5} />
                  Confirmar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DetailItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="border-b-2 border-blue-50/50 pb-3 flex flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-blue-50/50 rounded-full flex items-center justify-center text-[#2D60A8]">
          <Icon size={22} />
        </div>
        <div className="flex flex-col">
          <p className="text-gray-500 text-[11px] lg:text-xs font-bold uppercase tracking-wider mb-0.5">{label}</p>
          <p className="text-[#444] font-black text-sm lg:text-base leading-tight">{value}</p>
        </div>
      </div>
    </div>
  );
}
