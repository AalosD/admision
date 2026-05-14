import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  PlusSquare, 
  ChevronDown, 
  ChevronRight,
  Edit3, 
  FileText, 
  Calendar, 
  CheckSquare, 
  Ticket, 
  BadgeDollarSign,
  Camera,
  Plus,
  Info,
  ExternalLink,
  User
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
  { label: 'Ficha agregada', status: 'completed' },
  { label: 'Subir fotografía', status: 'active' },
  { label: 'Boleta de pago', status: 'pending' },
  { label: 'Fecha de examen', status: 'pending' },
  { label: 'Confirmar fecha', status: 'pending' },
  { label: 'Pase de entrada', status: 'pending' },
];

export default function UploadPhoto({ onAddTicket, onUploadPhoto, onBack }: { onAddTicket?: () => void, onUploadPhoto?: () => void, onBack?: () => void }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showProgress, setShowProgress] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Main Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#2D3958] text-white px-8 py-4.5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Proceso de Admisión</h1>
            <span className="text-xl lg:text-3xl font-bold tracking-tight">Agosto - Diciembre 2026</span>
          </div>

          {/* Improved UX Toolbar - No blue background */}
          <div className="bg-white text-gray-600 border-b border-gray-100 relative z-30">
            <nav className="flex items-center px-2 py-2 overflow-visible">
              <div className="flex flex-wrap gap-1 text-center items-center justify-center sm:justify-start">
                {toolbarItems.map((item, index) => {
                  const isActive = item.label === 'Subir fotografía';
                  const isAddActive = item.label === 'Agregar ficha';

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
                              : 'text-gray-400 hover:text-blue-600 hover:bg-gray-50'}
                          `}
                        >
                          <div className="flex items-center gap-2.5">
                            <item.icon size={16} strokeWidth={isActive ? 3 : 2} className="transition-transform group-hover:-translate-y-0.5" />
                            {item.label}
                            <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                          </div>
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
                                  className="w-full flex items-center gap-3 px-4 py-3 text-xs lg:text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-[#1a5fb4] transition-colors text-left group"
                                >
                                  <dropItem.icon size={16} />
                                  {dropItem.label}
                                  <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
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
                        } else if (item.label === 'Boleta de pago' || item.label === 'Pase de entrada') {
                          onBack?.();
                        }
                      }}
                      className={`
                        flex items-center gap-2.5 px-5 py-3 rounded-lg transition-all duration-300
                        text-xs lg:text-[13px] font-bold whitespace-nowrap relative group
                        ${isActive 
                          ? 'bg-blue-50 text-[#1a5fb4] shadow-sm' 
                          : 'text-gray-400 hover:text-blue-600 hover:bg-gray-50'}
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <item.icon size={16} strokeWidth={isActive ? 3 : 2} className="transition-transform group-hover:-translate-y-0.5" />
                        {item.label}
                      </div>
                      {isActive && (
                        <motion.div 
                          layoutId="activeTabUnderlinePhoto"
                          className="absolute bottom-1 left-4 right-4 h-0.5 bg-blue-500 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          <div className="p-6 lg:p-10 space-y-8">
            {/* Registered Applicant Header Section */}
            <div className="space-y-4">
               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h2 className="text-[#005da3] text-xl lg:text-2xl font-bold tracking-tight">Aspirantes Registrados</h2>
                  <div className="flex items-center gap-8">
                     <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Nombre</span>
                        <span className="text-gray-600 font-bold text-sm lg:text-base">López Cosme Fulanito</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-bold uppercase">CURP</span>
                        <span className="text-gray-600 font-bold text-sm lg:text-base">XXXX070809HCHRT2</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Fichas solicitadas</span>
                        <span className="text-gray-600 font-bold text-sm lg:text-base">1</span>
                     </div>
                     <button 
                      onClick={() => setShowProgress(!showProgress)}
                      className="flex items-center gap-2 text-[#005da3] font-bold text-sm lg:text-base hover:opacity-80 transition-opacity"
                    >
                        Ver progreso
                        <ChevronDown size={20} className={`transition-transform ${showProgress ? 'rotate-180' : ''}`} />
                     </button>
                  </div>
               </div>
               
               <AnimatePresence>
                 {showProgress && (
                   <motion.div 
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: 'auto', opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     className="bg-white rounded-xl border border-gray-100 shadow-sm p-8"
                   >
                     <div className="max-w-4xl mx-auto">
                        <h3 className="text-[#1a5fb4] font-bold text-sm mb-10 flex items-center gap-2">
                           <div className="w-1 h-5 bg-orange-400 rounded-full" />
                           Tu progreso
                        </h3>
                        <div className="relative">
                           <div className="absolute top-4 left-6 right-6 h-0.5 bg-gray-100" />
                           <div className="relative flex justify-between">
                              {steps.map((step, index) => (
                                 <div key={index} className="flex flex-col items-center gap-3 relative z-10">
                                    <div className={`
                                       w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm
                                       ${step.status === 'completed' ? 'bg-green-500 scale-110' : step.status === 'active' ? 'bg-blue-100 ring-2 ring-blue-50' : 'bg-gray-100'}
                                    `}>
                                       {step.status === 'completed' ? (
                                          <Check size={20} className="text-white" strokeWidth={3.5} />
                                       ) : (
                                          <div className={`w-2.5 h-2.5 rounded-full ${step.status === 'active' ? 'bg-blue-500' : 'bg-white'}`} />
                                       )}
                                    </div>
                                    <span className={`text-[10px] font-bold text-center max-w-[70px] leading-tight ${step.status === 'completed' ? 'text-green-600' : step.status === 'active' ? 'text-blue-600 font-black' : 'text-gray-400'}`}>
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

            {/* Subir Fotografía Action Card */}
            <div className="bg-white border-2 border-gray-50 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden">
               <div className="bg-[#2D60A8] px-8 py-5 flex items-center gap-3 text-white font-bold">
                  <Camera size={24} />
                  <span className="tracking-tight uppercase text-sm lg:text-base">Subir fotografía</span>
               </div>
               <div className="p-6 lg:p-10 space-y-6">
                  <p className="text-xs lg:text-sm text-[#005da3] font-bold flex items-center gap-2">
                     <span className="bg-blue-50 px-2 py-0.5 rounded">Seleccionado:</span>
                     <span className="text-gray-700">Nuevo ingreso / Ciudad Juárez / IADA / Arquitectura</span>
                  </p>

                  <div className="w-full h-[2px] bg-orange-400/20 rounded-full" />

                  {/* Upload Area */}
                  <div className="flex flex-col items-center">
                     <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-8 lg:p-12 text-center space-y-8 max-w-sm w-full">
                        <div className="space-y-1">
                           <p className="text-gray-400 text-[10px] lg:text-xs font-bold font-mono">Fecha límite para subir fotografía</p>
                           <p className="text-red-500 font-bold text-xs lg:text-sm">4 de marzo del 2026 a las 23:59 PM</p>
                        </div>

                        <div className="relative inline-block group">
                           <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-dashed border-blue-200 flex items-center justify-center bg-blue-50/20 group-hover:bg-blue-50/50 transition-colors cursor-pointer overflow-hidden">
                              {previewUrl ? (
                                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              ) : (
                                <User size={64} className="text-blue-200" strokeWidth={1} />
                              )}
                              <div className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-lg border border-gray-100 text-[#005da3]">
                                 <Camera size={20} />
                              </div>
                           </div>
                        </div>

                        <label className="w-full bg-[#E3EAF3] hover:bg-blue-100 text-[#005da3] font-bold py-3.5 rounded-lg transition-colors text-xs lg:text-sm cursor-pointer inline-flex items-center justify-center">
                           <span>{selectedFile ? 'Cambiar foto' : 'Seleccionar foto'}</span>
                           <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleFileChange}
                           />
                        </label>
                     </div>
                  </div>

                  {/* Instructions Card */}
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 lg:p-10 space-y-6">
                     <div className="flex items-center gap-3 text-[#005da3] font-bold">
                        <Camera size={20} />
                        <h3 className="uppercase text-sm lg:text-base">Fotografías</h3>
                     </div>
                     <div className="w-full h-[2px] bg-orange-400/80 rounded-full" />
                     
                     <div className="space-y-6 text-gray-500 text-xs lg:text-sm leading-relaxed">
                        <p>
                           Recuerde que, la fotografía se utiliza para generar el pase de entrada de examen y si es aceptado en la universidad, se generará la credencial digital universitaria, expediente electrónico y también para documentos oficiales. Debe ser una fotografía DIGITAL, es recomendable que sea de un estudio fotográfico profesional.
                        </p>

                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 list-disc list-inside">
                           <li>Tamaño credencial rectangular blanco y negro o de color</li>
                           <li>Imagen digital formato jpg.</li>
                           <li>Debe ser reciente que refleje su apariencia actual (seis meses de antiguedad, máximo).</li>
                           <li>De frente con el rostro completamente centrado en la imagen.</li>
                           <li>El fondo de la fotografía debe ser en una superficie lisa, de un color blanco.</li>
                           <li>Rostro, frente y oídos despejados. El cabello recogido.</li>
                           <li>Sin accesorios (lentes, aretes, collares, piercings, gorras, sombreros, objetos en el cabello).</li>
                           <li>Camisa o blusa con mangas. Sin estampados o logos.</li>
                           <li>Mujeres con maquillaje discreto.</li>
                        </ul>
                        
                        <div className="pt-6 space-y-4">
                           <p className="font-bold text-gray-700">Si tienes dudas puedes consultar las características de la fotografía aquí:</p>
                           <div className="flex flex-col gap-3">
                              <a href="#" className="text-[#005da3] font-bold hover:underline flex items-center gap-2">
                                 Ver las características
                              </a>
                              <a href="#" className="text-[#005da3] font-medium hover:underline break-all">
                                 https://www.uacj.mx/admision/licenciaturas/preguntas-frecuentes.html
                              </a>
                              <a href="#" className="text-[#005da3] font-medium hover:underline break-all">
                                 https://www.uacj.mx/admision/documentos/licenciatura/fotografia.webp
                              </a>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
