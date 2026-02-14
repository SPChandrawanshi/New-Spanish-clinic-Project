import React from 'react';
import { Activity, FileText, CheckCircle, XCircle, Search, Filter, Download } from 'lucide-react';

const KPICard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-black text-gray-800 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${color} shadow-lg shadow-current/20`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const Ars = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Gestión de ARS / Seguros</h1>
           <p className="text-gray-500 text-sm">Administre catálogos de seguros, tarifarios y reclamaciones.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
            <Download size={18} />
            Descargar Reportes
        </button>
      </div>

      {/* Tarjetas de Indicadores (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Reclamaciones" value="1,240" icon={Activity} color="bg-blue-500" />
        <KPICard title="Pendientes de Aprobación" value="45" icon={FileText} color="bg-amber-500" />
        <KPICard title="Aprobadas / Pagadas" value="1,150" icon={CheckCircle} color="bg-green-500" />
        <KPICard title="Rechazadas" value="45" icon={XCircle} color="bg-red-500" />
      </div>

      {/* Catálogo ARS y Reclamaciones Recientes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Lista de ARS */}
         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 font-bold text-gray-800 bg-gray-50/50">Proveedores ARS</div>
            <div className="divide-y divide-gray-100">
               {[
                  { name: 'ARS Humano', color: 'bg-blue-100 text-blue-700', percentage: '45%' },
                  { name: 'Seguros Universal', color: 'bg-amber-100 text-amber-700', percentage: '25%' },
                  { name: 'Senasa Contributivo', color: 'bg-green-100 text-green-700', percentage: '20%' },
                  { name: 'Mapfre Salud', color: 'bg-red-100 text-red-700', percentage: '10%' },
               ].map((ars, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-blue-50/30 cursor-pointer transition-colors group">
                     <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${ars.color} shadow-sm group-hover:scale-110 transition-transform`}>
                           {ars.name.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-gray-700">{ars.name}</span>
                     </div>
                     <span className="text-xs font-black text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{ars.percentage}</span>
                  </div>
               ))}
            </div>
            <div className="p-4 text-center border-t border-gray-100">
               <button className="text-sm text-blue-600 font-bold hover:underline transition-all">Ver Todos los Proveedores</button>
            </div>
         </div>

         {/* Tabla de Reclamaciones */}
         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
               <h3 className="font-bold text-gray-800">Reclamaciones Recientes</h3>
               <div className="flex gap-2">
                  <div className="relative">
                     <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                     <input type="text" placeholder="Buscar reclamación..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto bg-white transition-all" />
                  </div>
                  <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
                     <Filter size={18} />
                  </button>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[10px] font-bold tracking-widest">
                     <tr>
                        <th className="px-6 py-4">ID Reclamación</th>
                        <th className="px-6 py-4">Proveedor</th>
                        <th className="px-4 py-4">Paciente</th>
                        <th className="px-6 py-4 text-right">Monto</th>
                        <th className="px-6 py-4 text-center">Estado</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {[
                        { id: 'CLM-8832', ars: 'Humano', patient: 'Maria Rodriguez', amount: 'RD$ 4,500', status: 'Aprobado', color: 'green' },
                        { id: 'CLM-8833', ars: 'Senasa', patient: 'Jose Perez', amount: 'RD$ 2,200', status: 'Pendiente', color: 'amber' },
                        { id: 'CLM-8834', ars: 'Universal', patient: 'Ana Gomez', amount: 'RD$ 8,000', status: 'Rechazado', color: 'red' },
                        { id: 'CLM-8835', ars: 'Humano', patient: 'Luis Torres', amount: 'RD$ 1,500', status: 'Aprobado', color: 'green' },
                        { id: 'CLM-8836', ars: 'Mapfre', patient: 'Carlos Ruiz', amount: 'RD$ 3,100', status: 'Pendiente', color: 'amber' },
                     ].map((claim, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/20 transition-colors group">
                           <td className="px-6 py-4 font-bold text-gray-800 group-hover:text-blue-600">#{claim.id}</td>
                           <td className="px-6 py-4 text-gray-600 font-medium">{claim.ars}</td>
                           <td className="px-4 py-4 text-gray-600 font-medium">{claim.patient}</td>
                           <td className="px-6 py-4 font-black text-gray-800 text-right">{claim.amount}</td>
                           <td className="px-6 py-4">
                              <div className="flex justify-center">
                                 <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                                    claim.color === 'green' ? 'bg-green-50 text-green-700 border-green-100' :
                                    claim.color === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                    'bg-red-50 text-red-700 border-red-100'
                                 }`}>
                                    {claim.status}
                                 </span>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Ars;
