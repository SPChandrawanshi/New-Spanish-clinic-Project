import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Download, Filter, TrendingUp, DollarSign, Calendar } from 'lucide-react';

const data = [
  { month: 'Ene', billed: 1200000, collected: 950000 },
  { month: 'Feb', billed: 1450000, collected: 1100000 },
  { month: 'Mar', billed: 1100000, collected: 1250000 },
  { month: 'Abr', billed: 1600000, collected: 1400000 },
  { month: 'May', billed: 1350000, collected: 1300000 },
  { month: 'Jun', billed: 1800000, collected: 1550000 },
];

const ReporteFacturacion = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Facturado vs Cobrado</h1>
          <p className="text-gray-500 text-sm">Análisis comparativo de facturación generada frente a cobros reales percibidos.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-white border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500 px-4 py-2.5 rounded-xl hover:bg-gray-50 flex items-center gap-2 shadow-sm transition-all">
                <Filter size={16} /> Filtrar Fechas
            </button>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
                <Download size={18} /> Exportar Reporte
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Facturado</p>
           <h3 className="text-2xl font-black text-gray-800">RD$ 8,500,000</h3>
           <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-md">+12% vs año anterior</span>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Cobrado</p>
           <h3 className="text-2xl font-black text-blue-600">RD$ 7,550,000</h3>
           <span className="text-[10px] text-gray-400 font-bold tracking-tight">Efectividad de Cobro: 88.8%</span>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Brecha (Facturado - Cobrado)</p>
           <h3 className="text-2xl font-black text-orange-600">RD$ 950,000</h3>
           <span className="text-[10px] text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded-md">En Cuentas por Cobrar</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-8">
           <h3 className="font-bold text-gray-800">Tendencia Mensual de Recuado</h3>
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                 <span className="text-[10px] font-bold text-gray-400 uppercase">Facturado</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
                 <span className="text-[10px] font-bold text-gray-400 uppercase">Cobrado</span>
              </div>
           </div>
        </div>
        <div className="h-96 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                 <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(value) => `RD$ ${value/1000000}M`} />
                 <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} 
                 />
                 <Bar dataKey="billed" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} name="Facturado" />
                 <Bar dataKey="collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} name="Cobrado" />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ReporteFacturacion;
