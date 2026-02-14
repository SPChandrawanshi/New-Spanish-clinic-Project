import React, { useState } from 'react';
import { Save, User, Building, CreditCard, Database, Bell, Shield, Globe, ChevronRight } from 'lucide-react';

const ConfigSection = ({ title, icon: Icon, children }) => (
  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6 animate-fade-in hover:shadow-md transition-shadow">
    <div className="p-6 border-b border-gray-100 flex items-center gap-4 bg-gray-50/20">
      <div className="p-3 bg-white rounded-2xl border border-gray-100 text-blue-600 shadow-sm">
        <Icon size={20} />
      </div>
      <h3 className="font-bold text-gray-800 uppercase text-xs tracking-widest">{title}</h3>
    </div>
    <div className="p-8">
      {children}
    </div>
  </div>
);

const Configuracion = () => {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: Building },
        { id: 'users', label: 'Usuarios y Roles', icon: User },
        { id: 'financial', label: 'Facturación / NCF', icon: CreditCard },
        { id: 'system', label: 'Sistema / Seguridad', icon: Database },
    ];

  return (
    <div className="space-y-6 text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold">Configuración del Sistema</h1>
           <p className="text-gray-500 text-sm">Gestiona ajustes globales, usuarios y preferencias del establecimiento.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
            <Save size={18} />
            Guardar Cambios
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
         {/* Sidebar Navigation */}
         <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden p-2">
               {tabs.map((tab) => (
                  <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={`w-full text-left px-5 py-4 rounded-2xl flex items-center justify-between font-bold transition-all group ${
                        activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                        : 'text-gray-500 hover:bg-blue-50/50 hover:text-blue-600'
                     }`}
                  >
                     <div className="flex items-center gap-3">
                        <tab.icon size={20} />
                        <span className="text-[11px] uppercase tracking-widest">{tab.label}</span>
                     </div>
                     <ChevronRight size={14} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
                  </button>
               ))}
            </div>
         </div>

         {/* Content Area */}
         <div className="flex-1">
            {activeTab === 'general' && (
               <ConfigSection title="Información del Establecimiento" icon={Building}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-1.5">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nombre Comercial</label>
                        <input type="text" defaultValue="Clínica Médica eFacturaX" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">RNC / Identificación Fiscal</label>
                        <input type="text" defaultValue="130-12345-6" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                     </div>
                     <div className="md:col-span-2 space-y-1.5">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Dirección Física</label>
                        <input type="text" defaultValue="Av. Winston Churchill, Santo Domingo, Rep. Dom." className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Teléfono</label>
                        <input type="text" defaultValue="(809) 555-0123" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Correo Electrónico</label>
                        <input type="email" defaultValue="admin@efacturax.com" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                     </div>
                  </div>
               </ConfigSection>
            )}

            {activeTab === 'users' && (
               <ConfigSection title="Gestión de Accesos y Roles" icon={User}>
                  <div className="space-y-6">
                     <div className="flex justify-between items-center bg-blue-50/50 p-4 rounded-2xl border border-blue-50">
                        <h4 className="font-bold text-blue-800 text-xs uppercase tracking-widest">Usuarios Activos</h4>
                        <button className="text-[10px] font-black text-blue-600 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-blue-100 hover:bg-blue-600 hover:text-white transition-all">+ NUEVO USUARIO</button>
                     </div>
                     <div className="overflow-hidden border border-gray-100 rounded-3xl">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                           <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
                              <tr>
                                 <th className="px-6 py-4">Nombre Usuario</th>
                                 <th className="px-6 py-4">Rol Asignado</th>
                                 <th className="px-6 py-4 text-center">Estado</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
                              <tr className="hover:bg-blue-50/10">
                                 <td className="px-6 py-4 font-bold text-gray-800">Dr. Pedro Martínez</td>
                                 <td className="px-6 py-4 text-gray-400">Médico Especialista</td>
                                 <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                       <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">ACTIVO</span>
                                    </div>
                                 </td>
                              </tr>
                              <tr className="hover:bg-blue-50/10">
                                 <td className="px-6 py-4 font-bold text-gray-800">Lic. Ana Ramírez</td>
                                 <td className="px-6 py-4 text-gray-400">Administrador Full</td>
                                 <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                       <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">ACTIVO</span>
                                    </div>
                                 </td>
                              </tr>
                           </tbody>
                        </table>
                     </div>
                  </div>
               </ConfigSection>
            )}

            {activeTab === 'financial' && (
               <ConfigSection title="Configuración Fiscal y Facturación" icon={CreditCard}>
                  <div className="space-y-10">
                     {/* Básico */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-1.5">
                           <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Impuesto por Defecto (ITBIS)</label>
                           <input type="text" defaultValue="18%" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                        </div>
                        <div className="space-y-1.5">
                           <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Retención de Honorarios</label>
                           <input type="text" defaultValue="10%" className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all font-bold text-gray-800" />
                        </div>
                     </div>

                     {/* NCF Sequences */}
                     <div className="space-y-6">
                        <h4 className="font-bold text-gray-800 text-sm italic flex items-center gap-2">
                           <ChevronRight size={18} className="text-blue-600" /> Secuencias NCF / e-NCF
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                           <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Crédito Fiscal (E31)</p>
                              <div className="flex items-center gap-2">
                                 <input type="text" defaultValue="E3100000001" className="w-full text-xs font-mono font-bold bg-white p-2 rounded-lg border border-gray-100 text-blue-600" />
                              </div>
                           </div>
                           <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Consumidor Final (E32)</p>
                              <div className="flex items-center gap-2">
                                 <input type="text" defaultValue="E3200000001" className="w-full text-xs font-mono font-bold bg-white p-2 rounded-lg border border-gray-100 text-blue-600" />
                              </div>
                           </div>
                           <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Notas de Crédito (E34)</p>
                              <div className="flex items-center gap-2">
                                 <input type="text" defaultValue="E3400000001" className="w-full text-xs font-mono font-bold bg-white p-2 rounded-lg border border-gray-100 text-blue-600" />
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Comisión / Honorarios */}
                     <div className="space-y-6">
                        <h4 className="font-bold text-gray-800 text-sm italic flex items-center gap-2">
                           <ChevronRight size={18} className="text-blue-600" /> Reglas de Comisiones
                        </h4>
                        <div className="overflow-hidden border border-gray-100 rounded-3xl">
                           <table className="w-full text-sm text-left">
                              <thead className="bg-gray-50 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                 <tr>
                                    <th className="px-6 py-4">Categoría Servicio</th>
                                    <th className="px-6 py-4 text-center">Clínica %</th>
                                    <th className="px-6 py-4 text-center">Médico %</th>
                                    <th className="px-6 py-4 text-right">Aplicar</th>
                                 </tr>
                              </thead>
                              <tbody className="text-[10px] font-black text-gray-800 uppercase divide-y divide-gray-50">
                                 <tr>
                                    <td className="px-6 py-4">Consulta General</td>
                                    <td className="px-6 py-4 text-center text-blue-600">30%</td>
                                    <td className="px-6 py-4 text-center text-green-600">70%</td>
                                    <td className="px-6 py-4 text-right">
                                       <button className="text-gray-300 hover:text-blue-600">EDITAR</button>
                                    </td>
                                 </tr>
                                 <tr>
                                    <td className="px-6 py-4">Cirugías Mayores</td>
                                    <td className="px-6 py-4 text-center text-blue-600">20%</td>
                                    <td className="px-6 py-4 text-center text-green-600">80%</td>
                                    <td className="px-6 py-4 text-right">
                                       <button className="text-gray-300 hover:text-blue-600">EDITAR</button>
                                    </td>
                                 </tr>
                                 <tr>
                                    <td className="px-6 py-4">Procedimientos Especiales</td>
                                    <td className="px-6 py-4 text-center text-blue-600">40%</td>
                                    <td className="px-6 py-4 text-center text-green-600">60%</td>
                                    <td className="px-6 py-4 text-right">
                                       <button className="text-gray-300 hover:text-blue-600">EDITAR</button>
                                    </td>
                                 </tr>
                              </tbody>
                           </table>
                        </div>
                     </div>

                     <div className="p-6 bg-blue-600 rounded-3xl text-white flex items-center justify-between shadow-xl shadow-blue-100">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center border border-white/30 backdrop-blur-sm">
                              <Globe size={24} />
                           </div>
                           <div>
                              <p className="font-black text-lg italic tracking-tight uppercase">e-NCF Digital</p>
                              <p className="text-[10px] opacity-80 font-bold uppercase tracking-widest">Facturación Electrónica Activa</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                           <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                           <span className="text-[10px] font-black tracking-widest">CERTIFICADO</span>
                        </div>
                     </div>
                  </div>
               </ConfigSection>
            )}

             {activeTab === 'system' && (
               <ConfigSection title="Preferencias de Sistema" icon={Database}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="flex items-center justify-between p-5 bg-gray-50/50 hover:bg-white rounded-3xl border border-transparent hover:border-gray-100 transition-all group">
                        <div className="flex items-center gap-4">
                           <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                              <Bell size={20} />
                           </div>
                           <div>
                              <p className="font-black text-gray-800 text-[11px] uppercase tracking-widest">Notificaciones</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">Alertas Email / Push</p>
                           </div>
                        </div>
                        <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600 border-gray-300 rounded cursor-pointer" />
                     </div>
                     <div className="flex items-center justify-between p-5 bg-gray-50/50 hover:bg-white rounded-3xl border border-transparent hover:border-gray-100 transition-all group">
                        <div className="flex items-center gap-4">
                           <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl group-hover:scale-110 transition-transform">
                              <Shield size={20} />
                           </div>
                           <div>
                              <p className="font-black text-gray-800 text-[11px] uppercase tracking-widest">MFA (2-Pasos)</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">Seguridad Extra</p>
                           </div>
                        </div>
                        <button className="text-[9px] font-black text-purple-600 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-purple-100 hover:bg-purple-600 hover:text-white transition-all uppercase">ACTIVAR</button>
                     </div>
                  </div>
               </ConfigSection>
            )}
         </div>
      </div>
    </div>
  );
};

export default Configuracion;
