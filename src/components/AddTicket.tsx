import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  PlusSquare, 
  ChevronUp, 
  ChevronDown, 
  ChevronRight,
  MapPin, 
  ExternalLink,
  Edit3, 
  FileText, 
  Calendar, 
  CheckSquare, 
  Ticket, 
  BadgeDollarSign,
  Camera,
  Plus
} from 'lucide-react';
import ConfirmationModal from './ConfirmationModal';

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
  { label: 'Agregar ficha', status: 'completed' },
  { label: 'Subir fotografía', status: 'pending' },
  { label: 'Boleta de pago', status: 'pending' },
  { label: 'Fecha de examen', status: 'pending' },
  { label: 'Confirmar fecha', status: 'pending' },
  { label: 'Pase de entrada', status: 'pending' },
];

const section1Items = [
  'Nuevo ingreso',
  'Cambio de programa - Alumno UACJ',
  'Inicio de otro programa - Alumno UACJ',
  'Equivalencia de estudios de educación superior realizados en México',
  'Revalidación de estudios de educación superior realizados en el extranjero'
];

export default function AddTicket({ onAddTicket, onUploadPhoto, onBack }: { onAddTicket?: () => void, onUploadPhoto?: () => void, onBack?: () => void }) {
  const [expandedSection1, setExpandedSection1] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState('Agregar ficha');
  const [selectedCity, setSelectedCity] = useState(0);
  const [selectedCampus, setSelectedCampus] = useState(1);
  const [selectedProgram, setSelectedProgram] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <ConfirmationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={() => {
          setIsModalOpen(false);
          alert('Ficha confirmada exitosamente');
        }} 
      />
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Main Content Card */}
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
                              : 'text-gray-400 hover:text-blue-600 hover:bg-gray-50'}
                          `}
                        >
                          <div className="flex items-center gap-2.5">
                            <item.icon size={16} strokeWidth={isActive ? 3 : 2} className="transition-transform group-hover:-translate-y-0.5" />
                            {item.label}
                            <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                          </div>
                          {isActive && (
                            <motion.div 
                              layoutId="activeTabUnderlineAdd"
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
                          // Generic back to dashboard if they click other tabs for now
                          onBack?.();
                        }
                      }}
                      className={`
                        flex items-center gap-2.5 px-5 py-3 rounded-lg transition-all duration-300
                        text-xs lg:text-[13px] font-bold whitespace-nowrap relative group
                        ${item.label === 'Subir fotografía' ? 'text-gray-600 hover:text-blue-600 hover:bg-gray-50' : 'text-gray-400 cursor-default'}
                      `}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2.5"
                      >
                        <item.icon size={16} strokeWidth={2} className="transition-transform group-hover:-translate-y-0.5" />
                        {item.label}
                      </motion.div>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          <div className="p-6 lg:p-10 space-y-8">
            {/* Progress Bar Subsection */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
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
                          ${step.status === 'completed' ? 'bg-green-500 scale-110' : 'bg-gray-100'}
                        `}>
                          {step.status === 'completed' ? (
                            <Check size={20} className="text-white" strokeWidth={3.5} />
                          ) : (
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                          )}
                        </div>
                        <span className={`text-[10px] font-bold text-center max-w-[70px] leading-tight ${step.status === 'completed' ? 'text-green-600' : 'text-gray-400'}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Sections Container */}
            <div className="space-y-6">
              {/* 1. Selecciona el tipo de trámite */}
              <Section 
                number={1} 
                title="Selecciona el tipo de trámite"
              >
                <div className="space-y-3">
                  {section1Items.map((item, index) => {
                    const isExpanded = expandedSection1 === index;
                    return (
                      <div 
                        key={index} 
                        className={`border rounded-lg overflow-hidden transition-all duration-300 ${isExpanded ? 'border-blue-200 shadow-md ring-1 ring-blue-50' : 'border-gray-100'}`}
                      >
                        <button 
                          onClick={() => setExpandedSection1(isExpanded ? null : index)}
                          className={`w-full flex p-4 justify-between items-center transition-colors ${isExpanded ? 'bg-blue-50/50 text-[#1a5fb4] font-bold' : 'text-gray-600 font-semibold hover:bg-gray-50'}`}
                        >
                          <span className="text-sm text-left">{item}</span>
                          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-6 pt-2 text-xs lg:text-sm text-gray-500 leading-relaxed">
                                <p className="mb-6">
                                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </p>
                                <div className="flex justify-center">
                                  <button className="bg-[#005da3] text-white px-8 py-2.5 rounded-md flex items-center gap-2 text-xs font-bold hover:bg-[#004a82] transition-transform active:scale-95 shadow-sm">
                                    <PlusSquare size={16} /> Seleccionar
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </Section>

              {/* 2. Selecciona la ciudad */}
              <Section number={2} title="Selecciona la ciudad donde presentarás el examen">
                 <div className="space-y-1">
                    <p className="text-xs text-[#005da3] font-bold mb-5 flex items-center gap-2">
                       <span className="bg-blue-50 px-2 py-0.5 rounded">Seleccionado:</span>
                       <span className="text-gray-700">{section1Items[expandedSection1 ?? 0]}</span>
                    </p>
                    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                      <table className="w-full text-xs lg:text-sm">
                        <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
                          <tr>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Ciudad</th>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Información de sede</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {[
                            { name: 'Ciudad Juárez' },
                            { name: 'Nuevo Casas Grandes' },
                            { name: 'Cuauhtémoc' }
                          ].map((city, i) => (
                            <tr key={i} className={`hover:bg-blue-50/20 transition-colors cursor-pointer ${selectedCity === i ? 'bg-blue-50/30' : ''}`} onClick={() => setSelectedCity(i)}>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selectedCity === i ? 'border-blue-500 bg-white' : 'border-gray-300'}`}>
                                    {selectedCity === i && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                                  </div>
                                  <span className={selectedCity === i ? 'font-bold text-[#333]' : 'text-gray-600'}>{city.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <button className="p-2 hover:bg-white rounded-full transition-shadow">
                                  <MapPin size={18} className="text-sky-500" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-8 flex justify-center">
                      <button className="bg-[#005da3] text-white px-10 py-3 rounded-md flex items-center gap-2 text-xs font-bold shadow-md hover:bg-[#004a82] transition-transform active:scale-95">
                        <PlusSquare size={16} /> Seleccionar
                      </button>
                    </div>
                 </div>
              </Section>

              {/* 3. Selecciona el campus */}
              <Section number={3} title="Selecciona el campus de tu preferencia para ver los programas disponibles">
                 <div className="space-y-1">
                    <p className="text-xs text-[#005da3] font-bold mb-5 flex items-center gap-2">
                       <span className="bg-blue-50 px-2 py-0.5 rounded">Seleccionado:</span>
                       <span className="text-gray-700">{section1Items[expandedSection1 ?? 0]} / Ciudad Juárez</span>
                    </p>
                    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                      <table className="w-full text-xs lg:text-sm">
                        <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
                          <tr>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Descripción</th>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Campus</th>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Ciudad</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {[
                            { desc: 'Division Multidisciplinaria Cuauhtemoc', campus: 'DMC', city: 'Cuahutemoc' },
                            { desc: 'Ciudad Universitaria', campus: 'DMCU', city: 'Cd. Juárez' },
                            { desc: 'Division Multidisciplinaria Nuevo Casas Grandes', campus: 'DMNCG', city: 'Nuevo Casas Grandes' },
                            { desc: 'Instituto de Arquitectura, Diseño y Arte', campus: 'IADA', city: 'Cd. Juárez' },
                            { desc: 'Instituto de Ciencias Biomédicas', campus: 'ICB', city: 'Cd. Juárez' },
                          ].map((item, i) => (
                            <tr key={i} className={`hover:bg-blue-50/20 transition-colors cursor-pointer ${selectedCampus === i ? 'bg-blue-50/30' : ''}`} onClick={() => setSelectedCampus(i)}>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                  <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selectedCampus === i ? 'border-blue-500 bg-white' : 'border-gray-300'}`}>
                                    {selectedCampus === i && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                                  </div>
                                  <span className={`transition-colors ${selectedCampus === i ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>{item.desc}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-500 font-bold">{item.campus}</td>
                              <td className="px-6 py-4 text-gray-500 font-medium">{item.city}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-6 flex justify-center">
                      <button className="bg-[#005da3] text-white px-10 py-3 rounded-md font-bold text-xs shadow-md hover:bg-[#004a82] active:scale-95 transition-transform">
                        Seleccionar
                      </button>
                    </div>
                 </div>
              </Section>

              {/* 4. Selecciona el programa */}
              <Section number={4} title="Selecciona el programa">
                 <div className="space-y-1">
                    <p className="text-xs text-[#005da3] font-bold mb-5 flex items-center gap-2">
                       <span className="bg-blue-50 px-2 py-0.5 rounded">Seleccionado:</span>
                       <span className="text-gray-700">{section1Items[expandedSection1 ?? 0]} / Ciudad Juárez / IADA</span>
                    </p>
                    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                      <table className="w-full text-xs lg:text-sm">
                        <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
                          <tr>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Programa</th>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Clave</th>
                            <th className="px-6 py-4 text-left uppercase tracking-wider text-[10px]">Información</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {[
                            { name: 'Licenciatura en Diseño y Gestión de la Moda', code: '52310' },
                            { name: 'Licenciatura en Diseño Interior Arquitectónico', code: '52370' },
                            { name: 'Licenciatura en Diseño Industrial', code: '52400' },
                            { name: 'Licenciatura en Publicidad', code: '52700' },
                            { name: 'Licenciatura en Diseño Gráfico', code: '52800' },
                            { name: 'Licenciatura en Diseño Digital de Medios Interactivos', code: '52900' },
                            { name: 'Arquitectura', code: '53100' },
                          ].map((item, i) => (
                            <tr key={i} className={`hover:bg-blue-50/20 transition-colors cursor-pointer ${selectedProgram === i ? 'bg-blue-50/30' : ''}`} onClick={() => setSelectedProgram(i)}>
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-4">
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selectedProgram === i ? 'border-blue-500 bg-white' : 'border-gray-300'}`}>
                                      {selectedProgram === i && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                                    </div>
                                    <span className={selectedProgram === i ? 'text-gray-900 font-bold' : 'text-gray-600'}>{item.name}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-gray-500 font-bold">{item.code}</td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <ExternalLink size={18} className="text-sky-500 hover:scale-110 transition-transform" />
                                  {i === 0 && (
                                    <span className="bg-blue-600 text-white text-[9px] px-2 py-0.5 rounded shadow-sm font-bold animate-pulse">Ver página web</span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-8 flex justify-center">
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="bg-[#005da3] text-white px-12 py-3.5 rounded-md font-bold text-xs shadow-lg hover:bg-[#004a82] active:scale-95 transition-all"
                      >
                        Seleccionar
                      </button>
                    </div>
                 </div>
              </Section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Section({ 
  number, 
  title, 
  children, 
}: { 
  number: number; 
  title: string; 
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border-2 border-gray-50 shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden">
      <div className="px-8 py-5 flex items-center gap-3 text-[#005da3] font-bold text-sm lg:text-base border-b border-transparent">
        <span className="text-xl opacity-50">{number}.</span>
        <span className="tracking-tight uppercase text-xs lg:text-sm">{title}</span>
      </div>
      <div className="p-6 lg:p-10 bg-white">
        <div className="w-full h-[2px] bg-orange-400/20 mb-10 rounded-full" />
        {children}
      </div>
    </div>
  );
}
