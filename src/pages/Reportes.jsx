import React from 'react';
import { FileText, Download, Filter, BarChart2, PieChart, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const dataIncome = [
  { name: 'Ene', income: 450000, expense: 240000 },
  { name: 'Feb', income: 520000, expense: 210000 },
  { name: 'Mar', income: 480000, expense: 410000 },
  { name: 'Abr', income: 610000, expense: 320000 },
  { name: 'May', income: 590000, expense: 380000 },
  { name: 'Jun', income: 720000, expense: 350000 },
  { name: 'Jul', income: 850000, expense: 420000 },
];

const reportCategories = [
    { title: 'Reportes Financieros', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50', items: ['Estado de Resultados (P&L)', 'Balance General', 'Flujo de Caja (Cash Flow)', 'Antigüedad de Cuentas'] },
    { title: 'Reportes Médicos', icon: FileText, color: 'text-green-600', bg: 'bg-green-50', items: ['Visitas por Médico', 'Estadísticas de Diagnósticos', 'Tendencia de Recetas', 'Volumen de Laboratorio'] },
    { title: 'Reportes Operativos', icon: BarChart2, color: 'text-purple-600', bg: 'bg-purple-50', items: ['Citas No Asistidas', 'Productividad Staff', 'Uso de Inventario', 'Utilización de Equipos'] }, 
];

const Reportes = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold">Reportes y Analítica</h1>
           <p className="text-gray-500 text-sm">Generación y exportación de reportes detallados del sistema.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-white border border-gray-100 text-gray-600 px-4 py-2 rounded-xl hover:bg-gray-50 flex items-center gap-2 text-sm font-bold shadow-sm transition-all text-gray-500">
                <Calendar size={18} />
                Últimos 30 Días
            </button>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
                <Download size={18} />
                Exportar Todo
            </button>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
         <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-gray-800">Resumen Financiero (Ingresos vs Gastos)</h3>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Ingresos</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Gastos</span>
               </div>
            </div>
         </div>
         <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={dataIncome} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                     <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                     </linearGradient>
                     <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                     </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(value) => `RD$ ${value/1000}k`} />
                  <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                  <Tooltip 
                     contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} 
                     itemStyle={{fontSize: '12px'}}
                  />
                  <Area type="monotone" dataKey="income" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
                  <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={3} dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {reportCategories.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-all">
               <div className="p-6 border-b border-gray-50 bg-gray-50/20">
                  <div className={`w-12 h-12 rounded-2xl ${cat.bg} flex items-center justify-center mb-4 shadow-sm transition-transform group-hover:scale-110`}>
                     <cat.icon size={24} className={cat.color} />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800">{cat.title}</h3>
               </div>
               <div className="p-3 flex-1">
                  {cat.items.map((item, i) => (
                     <button key={i} className="w-full text-left px-4 py-3 hover:bg-blue-50/50 rounded-2xl flex items-center justify-between group/item transition-all">
                        <span className="text-gray-600 text-[11px] font-black uppercase tracking-widest group-hover/item:text-blue-600">{item}</span>
                        <Download size={14} className="text-gray-300 group-hover/item:text-blue-500 opacity-0 group-hover/item:opacity-100 transition-all" />
                     </button>
                  ))}
               </div>
               <div className="p-4 bg-gray-50/50 border-t border-gray-50 text-center">
                  <button className="text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2 w-full">
                     Ver Todos los {cat.title}
                     <ChevronRight size={14} />
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default Reportes;
