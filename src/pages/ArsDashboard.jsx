import React from 'react';
import { Activity, CreditCard, PieChart as PieIcon, TrendingUp, TrendingDown, Users, DollarSign, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const data = [
  { name: 'Semana 1', facturado: 45000, cobrado: 38000 },
  { name: 'Semana 2', facturado: 52000, cobrado: 42000 },
  { name: 'Semana 3', facturado: 48000, cobrado: 45000 },
  { name: 'Semana 4', facturado: 61000, cobrado: 50000 },
];

const ArsDashboard = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Resumen General ARS</h1>
          <p className="text-sm text-gray-500">Monitor en tiempo real de la facturación y cobranza a aseguradoras.</p>
        </div>
        <div className="flex gap-2">
           <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">H</div>
              <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">S</div>
              <div className="w-8 h-8 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">U</div>
           </div>
           <button className="ml-4 text-blue-600 font-bold text-xs hover:underline">Configurar ARS</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                  <CreditCard size={20} />
               </div>
               <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp size={10} /> +12%
               </span>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Facturación ARS</p>
            <h3 className="text-2xl font-black mt-1">RD$ 2.4M</h3>
         </div>

         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
                  <DollarSign size={20} />
               </div>
               <span className="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">
                  <TrendingDown size={10} /> -3%
               </span>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Facturación ARS</p>
            <h3 className="text-2xl font-black mt-1">RD$ 1.8M</h3>
         </div>

         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                  <Activity size={20} />
               </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tasa de Aprobación</p>
            <h3 className="text-2xl font-black mt-1">94.2%</h3>
         </div>

         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
                  <Users size={20} />
               </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pacientes Asegurados</p>
            <h3 className="text-2xl font-black mt-1">842</h3>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center justify-between">
               Facturación vs Recaudo ARS
               <span className="text-xs text-blue-600 cursor-pointer font-bold hover:underline">Ver Reporte completo</span>
            </h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                     <defs>
                        <linearGradient id="colorFact" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                           <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#22C55E" stopOpacity={0.1}/>
                           <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                     <Tooltip contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                     <Area type="monotone" dataKey="facturado" stroke="#3B82F6" fillOpacity={1} fill="url(#colorFact)" strokeWidth={3} />
                     <Area type="monotone" dataKey="cobrado" stroke="#22C55E" fillOpacity={1} fill="url(#colorRec)" strokeWidth={3} />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col h-full">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center justify-between">
               Estados Críticos (Glosis)
               <span className="p-1 px-3 bg-red-50 text-red-600 rounded-full text-[10px] font-bold">5 ALERTA</span>
            </h3>
            <div className="flex-1 space-y-4">
               {[
                  { ars: 'ARS Humano', reason: 'Falta firma en factura', amount: '12,500', severity: 'Alta' },
                  { ars: 'Seguros Universal', reason: 'Diferencia en copago', amount: '1,200', severity: 'Media' },
                  { ars: 'Senasa', reason: 'Código duplicado', amount: '4,500', severity: 'Baja' },
               ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-colors border border-gray-50">
                     <div className={`w-2 h-10 rounded-full ${item.severity === 'Alta' ? 'bg-red-500' : item.severity === 'Media' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.ars}</p>
                        <h4 className="font-bold text-sm text-gray-800">{item.reason}</h4>
                     </div>
                     <div className="text-right">
                        <p className="text-xs font-black text-gray-800">RD$ {item.amount}</p>
                        <button className="text-[10px] text-blue-600 font-bold hover:underline flex items-center gap-1 justify-end">Resolver <ArrowRight size={10} /></button>
                     </div>
                  </div>
               ))}
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-2xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors">Ver Todas las Glosas</button>
         </div>
      </div>
    </div>
  );
};

export default ArsDashboard;
