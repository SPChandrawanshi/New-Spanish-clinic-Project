import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Download, Filter, Activity, Microscope, Heart, Info } from 'lucide-react';

const data = [
  { service: 'Ciruigía General', revenue: 1450000, margin: 45 },
  { service: 'Laboratorio', revenue: 850000, margin: 60 },
  { service: 'Consulta Cardio', revenue: 450000, margin: 30 },
  { service: 'Imágenes / Rayos X', revenue: 720000, margin: 55 },
  { service: 'Emergencia', revenue: 320000, margin: 25 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

const ReporteRentabilidadServicio = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Rentabilidad por Servicio</h1>
          <p className="text-gray-500 text-sm">Análisis de ingresos y márgenes operativos por departamento y procedimiento.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Download size={18} /> Exportar Excel
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-8">Ingresos por Servicio (RD$)</h3>
            <div className="h-80 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                     <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                     <XAxis dataKey="service" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9, fontWeight: 700}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(v) => `${v/1000}k`} />
                     <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} />
                     <Bar dataKey="revenue" radius={[6, 6, 0, 0]} barSize={40}>
                        {data.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-8">Margen Operativo por Servicio (%)</h3>
            <div className="space-y-6">
               {data.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                     <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase text-gray-500 tracking-widest">{item.service}</span>
                        <span className="text-sm font-black text-gray-800">{item.margin}%</span>
                     </div>
                     <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100/50">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.margin}%`, backgroundColor: COLORS[idx] }}></div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 border-l-4 border-l-blue-500">
         <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
            <Info size={20} />
         </div>
         <p className="text-xs text-gray-500 font-bold leading-relaxed">
            <span className="text-gray-800">Nota Legal:</span> Los márgenes mostrados son aproximados basados en costos directos (insumos y honorarios). No incluyen gastos fijos de estructura general.
         </p>
      </div>
    </div>
  );
};

export default ReporteRentabilidadServicio;
