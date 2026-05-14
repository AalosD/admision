import { motion } from 'motion/react';

interface AdmissionNoticeProps {
  onActionClick: () => void;
}

export default function AdmissionNotice({ onActionClick }: AdmissionNoticeProps) {
  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden"
        >
          {/* Header Card Section */}
          <div className="bg-[#2D3958] text-white px-8 py-4.5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold">Proceso de Admisión</h1>
            <span className="text-xl lg:text-3xl font-bold opacity-100">Agosto - Diciembre 2026</span>
          </div>

          {/* Main Content Area */}
          <div className="pt-16 pb-20 px-6 sm:px-10 flex flex-col items-center">
            {/* Custom Alert Message Bubble Icon */}
            <div className="relative mb-10">
              <svg 
                width="130" 
                height="114" 
                viewBox="0 0 130 114" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#F97373]"
              >
                <path d="M125 5H5V85H50L65 105L80 85H125V5Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
                <rect x="62" y="24" width="6" height="34" rx="3" fill="currentColor" />
                <circle cx="65" cy="72" r="4" fill="currentColor" />
              </svg>
            </div>

            <h2 className="text-xl lg:text-2xl font-bold text-[#555] mb-8 tracking-wide uppercase">
              INFORMACIÓN IMPORTANTE
            </h2>

            <div className="mb-14 relative inline-block text-center px-4">
              <p className="text-xl lg:text-3xl font-bold text-[#666] leading-tight">
                El periodo de emision de fichas ha concluido
              </p>
              <div className="h-[5px] bg-[#F97373] w-full mt-4 rounded-sm" />
            </div>

            <div className="text-center mb-12">
              <p className="text-[#777] text-sm lg:text-base font-medium max-w-[450px] leading-relaxed">
                Si requiere imprimir ficha de pago o pase de entrada <br className="hidden sm:block" />
                seleccione la opción de <span className="font-bold text-[#555]">"Aspirantes registrados"</span>
              </p>
            </div>

            <button 
              onClick={onActionClick}
              className="bg-[#DDE7F2] text-[#2D3958] px-12 py-3.5 rounded-lg font-bold text-base lg:text-lg hover:bg-[#D0DEED] transition-all shadow-sm active:scale-95"
            >
              Aspirantes registrados
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

