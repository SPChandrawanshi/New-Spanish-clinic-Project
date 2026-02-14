import React, { useState } from 'react';
import { 
  DollarSign, Clock, AlertTriangle, Send, MoreVertical, Filter, Download, 
  User, Activity, FileText, CheckCircle, Search, Calendar, ChevronDown 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { useParams } from 'react-router-dom';

// --- Mock Data ---

// 1. Resumen Data
const agingSummaryData = [
  { name: 'Corriente', amount: 850000 },
  { name: '1-30 Días', amount: 450000 },
  { name: '31-60 Días', amount: 250000 },
  { name: '61-90 Días', amount: 120000 },
  { name: '90+ Días', amount: 55000 },
];

const topDebtors = [
  { name: 'ARS Palic', type: 'Seguro', lastInv: '10 Oct', days: 45, balance: 'RD$ 450,000', color: 'blue' },
  { name: 'Seguros Banreservas', type: 'Seguro', lastInv: '05 Oct', days: 50, balance: 'RD$ 320,000', color: 'blue' },
  { name: 'ARS Humano', type: 'Seguro', lastInv: '20 Oct', days: 35, balance: 'RD$ 1,150,000', color: 'blue' },
];

// 2. Facturas Data
const invoicesData = [
  { id: 'FAC-2024-001', entity: 'ARS Humano', date: '12/Feb/2026', total: 'RD$ 125,000', pagado: 'RD$ 0', status: 'Pendiente' },
  { id: 'FAC-2024-002', entity: 'Juan Perez', date: '10/Feb/2026', total: 'RD$ 15,000', pagado: 'RD$ 5,000', status: 'Parcial' },
  { id: 'FAC-2024-003', entity: 'ARS Palic', date: '05/Feb/2026', total: 'RD$ 85,000', pagado: 'RD$ 0', status: 'Vencido' },
  { id: 'FAC-2024-004', entity: 'Maria Lopez', date: '14/Feb/2026', total: 'RD$ 4,500', pagado: 'RD$ 4,500', status: 'Pagado' },
  { id: 'FAC-2024-005', entity: 'Seguros Universal', date: '15/Feb/2026', total: 'RD$ 245,000', pagado: 'RD$ 0', status: 'Pendiente' },
  { id: 'FAC-2024-006', entity: 'Pedro Diaz', date: '01/Feb/2026', total: 'RD$ 8,200', pagado: 'RD$ 0', status: 'Vencido' },
];

// 3. Antigüedad Data
const detailedAgingData = [
  { range: '1-30 Días', value: 450000, color: '#10B981' }, // Emerald
  { range: '31-60 Días', value: 250000, color: '#F59E0B' }, // Amber
  { range: '61-90 Días', value: 120000, color: '#EF4444' }, // Red
  { range: '+90 Días', value: 55000, color: '#7F1D1D' },   // Dark Red
];

// 4. Entidades Data
const entityBalances = [
  { name: 'ARS Humano', tipo: 'ARS', patientCount: 45, balance: 1150000, status: 'Al Día' },
  { name: 'ARS Palic', tipo: 'ARS', patientCount: 32, balance: 450000, status: 'Retraso Leve' },
  { name: 'Seguros Banreservas', tipo: 'Seguro', patientCount: 28, balance: 320000, status: 'Atención' },
  { name: 'Pacientes Privados', tipo: 'Grupo', patientCount: 15, balance: 85000, status: 'Crítico' },
  { name: 'Senasa', tipo: 'ARS', patientCount: 55, balance: 890000, status: 'Al Día' },
];


// --- Sub-Views ---

const ResumenView = () => (
  <div className="space-y-6 animate-fade-in">
    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-3xl shadow-lg shadow-blue-200 text-white">
          <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <DollarSign size={24} />
             </div>
             <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded-full uppercase tracking-wider">Total</span>
          </div>
          <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Cuentas por Cobrar Total</p>
          <h3 className="text-3xl font-black">RD$ 1.7M</h3>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Recaudado este mes</p>
            <h3 className="text-2xl font-black text-emerald-600">RD$ 850k</h3>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
             <Activity size={24} />
          </div>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Facturas Vencidas</p>
            <h3 className="text-2xl font-black text-red-600">12</h3>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
             <AlertTriangle size={24} />
          </div>
       </div>
    </div>

    {/* Aging Chart & Top Debtors */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
             <Activity size={20} className="text-blue-500" />
             Antigüedad General de Saldos
          </h3>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={agingSummaryData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 600}} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                   <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                   <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
             </ResponsiveContainer>
          </div>
       </div>

       <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6">Top Deudores</h3>
          <div className="space-y-4">
             {topDebtors.map((debtor, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-xs shadow-sm">
                         {debtor.name.charAt(0)}
                      </div>
                      <div>
                         <p className="font-bold text-sm text-gray-800">{debtor.name}</p>
                         <p className="text-[10px] font-bold text-red-500 flex items-center gap-1">
                            <Clock size={10} /> {debtor.days} días
                         </p>
                      </div>
                   </div>
                   <span className="font-black text-sm text-gray-700">{debtor.balance}</span>
                </div>
             ))}
             <button className="w-full mt-4 py-3 border border-gray-200 text-gray-600 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-gray-50 transition-colors">
                Ver Lista Completa
             </button>
          </div>
       </div>
    </div>
  </div>
);

const FacturasView = () => (
   <div className="space-y-6 animate-fade-in">
      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
               type="text" 
               placeholder="Buscar por factura, entidad o paciente..." 
               className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-100">
               <Calendar size={18} /> Este Mes
            </button>
            <button className="flex-1 md:flex-none px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-100">
               <Filter size={18} /> Estado
            </button>
         </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
               <tr>
                  <th className="px-6 py-4">Factura</th>
                  <th className="px-6 py-4">Entidad</th>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4 text-right">Pagado</th>
                  <th className="px-6 py-4 text-center">Estado</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {invoicesData.map((inv, i) => (
                  <tr key={i} className="hover:bg-blue-50/10 transition-colors">
                     <td className="px-6 py-4 font-medium text-blue-600">{inv.id}</td>
                     <td className="px-6 py-4 font-bold text-gray-800">{inv.entity}</td>
                     <td className="px-6 py-4 text-sm text-gray-500">{inv.date}</td>
                     <td className="px-6 py-4 text-right font-black text-gray-800">{inv.total}</td>
                     <td className="px-6 py-4 text-right font-medium text-emerald-600">{inv.pagado}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider ${
                           inv.status === 'Pagado' ? 'bg-green-100 text-green-700' :
                           inv.status === 'Vencido' ? 'bg-red-100 text-red-700' : 
                           inv.status === 'Parcial' ? 'bg-amber-100 text-amber-700' :
                           'bg-blue-100 text-blue-700'
                        }`}>
                           {inv.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <button className="text-gray-400 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50">
                           <MoreVertical size={18} />
                        </button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   </div>
);

const AntiguedadView = () => (
   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
         <h2 className="text-xl font-bold text-gray-800 mb-2">Distribución de Saldos Vencidos</h2>
         <p className="text-gray-400 text-sm mb-8 text-center px-8">Visualización proporcional de los montos pendientes por rango de días de vencimiento.</p>
         <div className="w-full h-80 relative">
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                     data={detailedAgingData}
                     cx="50%"
                     cy="50%"
                     innerRadius={80}
                     outerRadius={120}
                     paddingAngle={5}
                     dataKey="value"
                  >
                     {detailedAgingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                     ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
               </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
               <span className="text-3xl font-black text-gray-800">RD$ 875k</span>
               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Vencido</span>
            </div>
         </div>
      </div>

      <div className="space-y-6">
         {detailedAgingData.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-colors">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{backgroundColor: item.color}}>
                     {i+1}
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">{item.range}</h3>
                     <p className="text-xs text-gray-400">{((item.value / 875000) * 100).toFixed(1)}% del total vencido</p>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-xl font-black text-gray-800">RD$ {(item.value/1000).toFixed(0)}k</p>
                  <button className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-wider mt-1">Ver Detalles</button>
               </div>
            </div>
         ))}
      </div>
   </div>
);

const EntidadesView = () => (
   <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {entityBalances.slice(0, 4).map((ent, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                     ent.status === 'Crítico' ? 'bg-red-500' : ent.status === 'Atención' ? 'bg-amber-500' : 'bg-blue-500'
                  }`}>
                     {ent.name.substring(0,2).toUpperCase()}
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                     ent.status === 'Crítico' ? 'bg-red-100 text-red-700' : ent.status === 'Atención' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                     {ent.status}
                  </span>
               </div>
               <h3 className="font-bold text-gray-800 mb-1 truncate">{ent.name}</h3>
               <p className="text-xs text-gray-500 mb-4">{ent.patientCount} Pacientes activos</p>
               <div className="pt-4 border-t border-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Balance Total</p>
                  <p className="text-xl font-black text-gray-800">RD$ {(ent.balance/1000).toFixed(0)}k</p>
               </div>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
         <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <User size={20} className="text-blue-600" /> Detalle de Balances por Entidad
         </h3>
         <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
               <tr>
                  <th className="px-6 py-4">Entidad</th>
                  <th className="px-6 py-4">Tipo</th>
                  <th className="px-6 py-4 text-center">Pacientes</th>
                  <th className="px-6 py-4 text-right">Balance Total</th>
                  <th className="px-6 py-4 text-center">Estado</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {entityBalances.map((ent, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                     <td className="px-6 py-4 font-bold text-gray-800">{ent.name}</td>
                     <td className="px-6 py-4 text-sm text-gray-500">{ent.tipo}</td>
                     <td className="px-6 py-4 text-center font-medium text-gray-700">{ent.patientCount}</td>
                     <td className="px-6 py-4 text-right font-black text-gray-800">RD$ {ent.balance.toLocaleString()}</td>
                     <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                           <div className={`w-2 h-2 rounded-full ${
                              ent.status === 'Crítico' ? 'bg-red-500' : ent.status === 'Atención' ? 'bg-amber-500' : 'bg-emerald-500'
                           }`}></div>
                           <span className="text-xs font-bold text-gray-600">{ent.status}</span>
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   </div>
);


const Cxc = () => {
  const { view } = useParams();
  const currentView = view || 'resumen';

  const getHeader = () => {
    switch(currentView) {
      case 'facturas': return { title: 'Gestión de Facturas', subtitle: 'Registro y seguimiento de documentos' };
      case 'antiguedad': return { title: 'Antigüedad de Saldos', subtitle: 'Análisis de vencimiento de deuda' };
      case 'entidades': return { title: 'Balance por Entidad', subtitle: 'Desglose por ARS y clientes' };
      default: return { title: 'Resumen Financiero CxC', subtitle: 'Visión general de cuentas por cobrar' };
    }
  };

  const { title, subtitle } = getHeader();

  return (
    <div className="min-h-screen bg-gray-50/30 p-6 md:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
         <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
               {title}
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{subtitle}</p>
         </div>
         <div className="flex gap-3">
             <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm hover:bg-gray-50 transition-colors">
                <Download size={18} /> Exportar
             </button>
             <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                <Send size={18} /> Enviar Recordatorios
             </button>
         </div>
      </div>

      {/* Content Switcher */}
      <div className="min-h-[400px]">
         {currentView === 'facturas' && <FacturasView />}
         {currentView === 'antiguedad' && <AntiguedadView />}
         {currentView === 'entidades' && <EntidadesView />}
         {(!view || currentView === 'resumen') && <ResumenView />}
      </div>
    </div>
  );
};

export default Cxc;
