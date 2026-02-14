import React from 'react';
import { UserPlus, FileText, Clipboard, Activity, Save, X, Search, HeartPulse, Microscope, Pill } from 'lucide-react';

const RegistroMedico = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Nuevo Registro Médico / Consulta</h1>
          <p className="text-gray-500 text-sm">Entrada de datos clínicos para pacientes en consulta.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 border border-gray-200 rounded-full text-sm font-bold text-gray-400 hover:bg-gray-50 transition-all flex items-center gap-2">
            <X size={18} /> Cancelar
          </button>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-full text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center gap-2">
            <Save size={18} /> Guardar Consulta
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Selection & Vital Signs */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
              <Search size={14} /> Seleccionar Paciente
            </h3>
            <div className="relative mb-4">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Nombre o Cédula..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50 flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                <UserPlus size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">Maria Rodriguez</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">ID: 001-0234567-8</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
              <Activity size={16} /> Signos Vitales
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-red-50/30 rounded-2xl border border-red-50 space-y-1">
                <p className="text-[10px] text-red-500 font-black uppercase tracking-widest">Pulsaciones</p>
                <div className="flex items-baseline gap-1">
                   <h4 className="text-xl font-black text-gray-800">72</h4>
                   <span className="text-[10px] text-gray-400 font-bold">bpm</span>
                </div>
              </div>
              <div className="p-4 bg-orange-50/30 rounded-2xl border border-orange-50 space-y-1">
                <p className="text-[10px] text-orange-500 font-black uppercase tracking-widest">Temperatura</p>
                <div className="flex items-baseline gap-1">
                   <h4 className="text-xl font-black text-gray-800">36.5</h4>
                   <span className="text-[10px] text-gray-400 font-bold">°C</span>
                </div>
              </div>
              <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-50 space-y-1">
                <p className="text-[10px] text-blue-500 font-black uppercase tracking-widest">Respiración</p>
                <div className="flex items-baseline gap-1">
                   <h4 className="text-xl font-black text-gray-800">18</h4>
                   <span className="text-[10px] text-gray-400 font-bold">/min</span>
                </div>
              </div>
              <div className="p-4 bg-green-50/30 rounded-2xl border border-green-50 space-y-1">
                <p className="text-[10px] text-green-500 font-black uppercase tracking-widest">Presión Art.</p>
                <div className="flex items-baseline gap-1">
                   <h4 className="text-xl font-black text-gray-800">120/80</h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical History & Orders */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 min-h-[400px]">
            <div className="flex gap-8 mb-8 border-b border-gray-50">
              <button className="pb-4 border-b-4 border-blue-500 text-sm font-black text-gray-800 uppercase tracking-widest">
                <Clipboard size={16} className="inline mr-2" /> Antecedentes
              </button>
              <button className="pb-4 border-b-4 border-transparent text-sm font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600">
                <HeartPulse size={16} className="inline mr-2" /> Motivo Consulta
              </button>
              <button className="pb-4 border-b-4 border-transparent text-sm font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600">
                <FileText size={16} className="inline mr-2" /> Exploración Física
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Diagnóstico (CIE-10)</label>
                <input type="text" placeholder="Buscar diagnóstico..." className="w-full p-4 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-gray-50/30" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Observaciones y Notas Clínicas</label>
                <textarea rows="6" className="w-full p-4 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-gray-50/30 resize-none" placeholder="Escriba aquí los detalles de la consulta..."></textarea>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white font-black text-xs uppercase tracking-widest">
             <button className="flex items-center justify-center gap-3 p-5 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-lg shadow-indigo-100 hover:scale-[1.02] transition-transform">
                <Microscope size={20} /> Generar Orden de Estudios
             </button>
             <button className="flex items-center justify-center gap-3 p-5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg shadow-purple-100 hover:scale-[1.02] transition-transform">
                <Pill size={20} /> Imprimir Receta Médica
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistroMedico;
