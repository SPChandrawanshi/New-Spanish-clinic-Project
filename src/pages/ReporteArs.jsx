import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Filter, Heart, Activity, ShieldCheck, ChevronRight } from 'lucide-react';

const data = [
  { name: 'ARS Humano', value: 2450000, color: '#3b82f6' },
  { name: 'Senasa', value: 1850000, color: '#10b981' },
  { name: 'Universal', value: 1200000, color: '#f59e0b' },
  { name: 'Mapfre', value: 950000, color: '#ef4444' },
  { name: 'Otras', value: 500000, color: '#8b5cf6' },
];

const ReporteArs = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Reportes por ARS / Seguros</h1>
          <p className="text-gray-500 text-sm">Distribución de facturación por aseguradora y efectividad de glosas.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Download size={18} /> Exportar Analítica ARS
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
            <h3 className="font-bold text-gray-800 mb-8 w-full">Participación por ARS (%)</h3>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                     >
                        {data.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Pie>
                     <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} />
                  </PieChart>
               </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
               {data.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                     <span className="text-[10px] font-bold text-gray-500 uppercase truncate">{item.name}</span>
                  </div>
               ))}
            </div>
         </div>

         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-8">Efectividad de Glosas (Objetivos)</h3>
            <div className="space-y-6">
               <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div className="flex justify-between items-center mb-3">
                     <div className="flex items-center gap-2">
                        <Activity size={18} className="text-blue-600" />
                        <span className="text-xs font-black uppercase tracking-widest text-gray-800">Tasa de Aceptación</span>
                     </div>
                     <span className="text-sm font-black text-blue-600">94.2%</span>
                  </div>
                  <div className="h-2 w-full bg-blue-100/50 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-600 rounded-full" style={{ width: '94.2%' }}></div>
                  </div>
               </div>
               <div className="p-5 bg-orange-50/50 rounded-2xl border border-orange-100">
                  <div className="flex justify-between items-center mb-3">
                     <div className="flex items-center gap-2">
                        <ShieldCheck size={18} className="text-orange-600" />
                        <span className="text-xs font-black uppercase tracking-widest text-gray-800">Gloses en Reclamación</span>
                     </div>
                     <span className="text-sm font-black text-orange-600">5.8%</span>
                  </div>
                  <div className="h-2 w-full bg-orange-100/50 rounded-full overflow-hidden">
                     <div className="h-full bg-orange-600 rounded-full" style={{ width: '5.8%' }}></div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReporteArs;
