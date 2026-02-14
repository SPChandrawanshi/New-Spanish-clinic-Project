import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, Filter, Wallet, ArrowUpRight, ArrowDownLeft, TrendingUp } from 'lucide-react';

const data = [
  { name: 'Lun', cash: 150000 },
  { name: 'Mar', cash: 220000 },
  { name: 'Mié', cash: 180000 },
  { name: 'Jue', cash: 280000 },
  { name: 'Vie', cash: 450000 },
  { name: 'Sáb', cash: 320000 },
  { name: 'Dom', cash: 210000 },
];

const ReporteFlujoCaja = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Flujo de Caja (Cash Flow)</h1>
          <p className="text-gray-500 text-sm">Monitoreo de liquidez en tiempo real basado en entradas y salidas de efectivo.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
                <Download size={18} /> Descargar PDF
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Saldo Actual</p>
           <h3 className="text-xl font-black text-gray-800 tracking-tight">RD$ 2,450,800</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Entradas (Mes)</p>
           <h3 className="text-xl font-black text-green-600 tracking-tight">RD$ 1,220,000</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Salidas (Mes)</p>
           <h3 className="text-xl font-black text-red-600 tracking-tight">RD$ 840,000</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Neto Mensual</p>
           <h3 className="text-xl font-black text-blue-600 tracking-tight">+ RD$ 380,000</h3>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-8 font-bold">
           <h3 className="text-gray-800 flex items-center gap-2 italic">
              <TrendingUp size={18} className="text-blue-500" /> Disponibilidad de Efectivo Diaria
           </h3>
           <span className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Semana Actual</span>
        </div>
        <div className="h-80 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                 <defs>
                    <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                 </defs>
                 <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(v) => `RD$ ${v/1000}k`} />
                 <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} 
                 />
                 <Area type="monotone" dataKey="cash" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCash)" strokeWidth={4} />
              </AreaChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ReporteFlujoCaja;
