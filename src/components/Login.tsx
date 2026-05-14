import { motion } from 'motion/react';

interface LoginProps {
  onContinue: () => void;
}

export default function Login({ onContinue }: LoginProps) {
  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden min-h-[600px]"
        >
          {/* Header Card Section */}
          <div className="bg-[#2D3958] text-white px-8 py-4.5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold">Proceso de Admisión</h1>
            <span className="text-xl lg:text-3xl font-bold opacity-100">Agosto - Diciembre 2026</span>
          </div>

          {/* Main Content Area */}
          <div className="pt-10 pb-20 px-6 sm:px-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1a5fb4] mb-12">
              Inicio de sesión
            </h2>

            <div className="max-w-xl mx-auto flex flex-col items-center">
              {/* CURP Field */}
              <div className="w-full mb-8">
                <label className="block text-center text-[#555] font-medium mb-3 text-base lg:text-lg">
                  Ingresa tu Clave Única de Registro de Población (CURP)
                </label>
                <input 
                  type="text"
                  className="w-full h-14 border-2 border-[#D1D5DB] rounded-lg px-4 focus:border-[#1a5fb4] focus:outline-none transition-colors text-lg text-center uppercase"
                  placeholder=""
                />
              </div>

              {/* NIP Field */}
              <div className="w-full mb-12">
                <label className="block text-center text-[#555] font-medium mb-3 text-base lg:text-lg">
                  Número de Identificación Personal (NIP)
                </label>
                <div className="max-w-xs mx-auto">
                  <input 
                    type="password"
                    className="w-full h-14 border-2 border-[#D1D5DB] rounded-lg px-4 focus:border-[#1a5fb4] focus:outline-none transition-colors text-lg text-center"
                    placeholder=""
                  />
                </div>
              </div>

              {/* Action Button */}
              <button 
                onClick={onContinue}
                className="bg-[#DDE7F2] text-[#2D3958] px-16 py-4 rounded-lg font-bold text-lg hover:bg-[#D0DEED] transition-all shadow-sm active:scale-95 mb-6"
              >
                Continuar
              </button>

              {/* Links */}
              <div className="text-center space-y-2">
                <p className="text-[#555] font-medium">No recuerdo mi NIP</p>
                <a 
                  href="#" 
                  className="text-[#1a5fb4] font-medium underline decoration-1 underline-offset-4 hover:text-[#144a8c] transition-colors"
                >
                  Enviar mi NIP a mi correo electrónico registrado
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
