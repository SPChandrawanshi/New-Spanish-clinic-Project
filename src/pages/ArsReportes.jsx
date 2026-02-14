import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Download, Filter, Calendar, TrendingUp } from 'lucide-react';

const ArsReportes = () => {
  const monthlyData = [
    { name: 'Ene', humano: 4000, universal: 2400, senasa: 2400 },
    { name: 'Feb', humano: 3000, universal: 1398, senasa: 2210 },
    { name: 'Mar', humano: 2000, universal: 9800, senasa: 2290 },
    { name: 'Abr', humano: 2780, universal: 3908, senasa: 2000 },
    { name: 'May', humano: 1890, universal: 4800, senasa: 2181 },
    { name: 'Jun', humano: 2390, universal: 3800, senasa: 2500 },
  ];

  const pieData = [
    { name: 'Pagado', value: 75, color: '#22C55E' },
    { name: 'Auditado', value: 15, color: '#3B82F6' },
    { name: 'Pendiente', value: 7, color: '#EAB308' },
    { name: 'Rechazado', value: 3, color: '#EF4444' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Reportes por ARS</h1>
          <p className="text-sm text-gray-500">Análisis detallado de glosas, tiempos de respuesta y rentabilidad por seguro.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-50">
              <Calendar size={18} /> Últimos 6 Meses
           </button>
           <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2">
              <Download size={18} /> Exportar PDF
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Chart 1: Revenue by ARS */}
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-600 uppercase text-xs tracking-widest">Ingresos Mensuales por ARS</h3>
               <TrendingUp size={18} className="text-green-500" />
            </div>
            <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                     <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                     <Bar dataKey="humano" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={15} />
                     <Bar dataKey="universal" fill="#EAB308" radius={[4, 4, 0, 0]} barSize={15} />
                     <Bar dataKey="senasa" fill="#22C55E" radius={[4, 4, 0, 0]} barSize={15} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Chart 2: Status Distribution */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
               <h3 className="font-bold text-gray-600 uppercase text-xs tracking-widest self-start mb-4">Estado de Carteras</h3>
               <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                           {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />)}
                        </Pie>
                        <Tooltip />
                     </PieChart>
                  </ResponsiveContainer>
               </div>
               <div className="grid grid-cols-2 gap-2 mt-4 w-full">
                  {pieData.map((item, idx) => (
                     <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-[10px] font-bold text-gray-500">{item.name}</span>
                     </div>
                  ))}
               </div>
            </div>

            <div className="space-y-4">
               <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                  <p className="text-[10px] font-bold text-blue-600 uppercase">Tasa de Aceptación</p>
                  <h2 className="text-3xl font-black text-blue-700">92.4%</h2>
               </div>
               <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
                  <p className="text-[10px] font-bold text-green-600 uppercase">Días Promedio Pago</p>
                  <h2 className="text-3xl font-black text-green-700">22</h2>
               </div>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
             <Filter size={18} className="text-blue-600" /> Analítica de Glosas por ARS
          </h3>
          <div className="overflow-x-auto">
             <table className="w-full text-left text-sm">
                <thead>
                   <tr className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                      <th className="pb-4">Motivo de Glosa</th>
                      <th className="pb-4 text-center">Frecuencia</th>
                      <th className="pb-4 text-right">Impacto Financiero (RD$)</th>
                      <th className="pb-4 text-center">Tendencia</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
                   <tr>
                      <td className="py-4 text-gray-700">Falta de Autorización</td>
                      <td className="py-4 text-center">15.2%</td>
                      <td className="py-4 text-right">125,400.00</td>
                      <td className="py-4 text-center text-red-500">↑</td>
                   </tr>
                   <tr>
                      <td className="py-4 text-gray-700">Copago Incorrecto</td>
                      <td className="py-4 text-center">8.4%</td>
                      <td className="py-4 text-right">45,210.00</td>
                      <td className="py-4 text-center text-green-500">↓</td>
                   </tr>
                   <tr>
                      <td className="py-4 text-gray-700">Código de Servicio No Cubierto</td>
                      <td className="py-4 text-center">12.1%</td>
                      <td className="py-4 text-right">88,300.00</td>
                      <td className="py-4 text-center text-gray-400">→</td>
                   </tr>
                </tbody>
             </table>
          </div>
      </div>
    </div>
  );
};

export default ArsReportes;
