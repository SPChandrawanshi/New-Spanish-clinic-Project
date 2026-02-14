import React, { useState } from 'react';
import { 
  Wallet, Landmark, ArrowUpRight, ArrowDownLeft, RefreshCcw, Download, 
  CreditCard, ArrowRightLeft, CheckCircle, AlertCircle, FileText, 
  TrendingUp, Calendar, Search, Filter, Briefcase, DollarSign
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { useParams } from 'react-router-dom';

// --- Mock Data ---

// 1. Resumen Data (Global Liquidity)
const accounts = [
  { name: 'Banreservas Principal', type: 'Ahorros', number: '**** 4582', balance: 1250000, trend: '+12%', color: 'green' },
  { name: 'BHD León Operativa', type: 'Corriente', number: '**** 9921', balance: 320000, trend: '-5%', color: 'amber' },
  { name: 'Caja Chica General', type: 'Efectivo', number: 'N/A', balance: 45200, trend: '+2%', color: 'blue' },
  { name: 'Caja Sucursal Norte', type: 'Efectivo', number: 'N/A', balance: 12500, trend: '-1%', color: 'gray' },
];

const liquidityTrend = [
  { day: 'Lun', balance: 1500000 },
  { day: 'Mar', balance: 1580000 },
  { day: 'Mie', balance: 1540000 },
  { day: 'Jue', balance: 1620000 },
  { day: 'Vie', balance: 1627700 }, // Total approx
];

// 2. Movimientos Data (Ledger)
const transactions = [
  { id: 'TRX-9901', date: '12 Feb, 10:30 AM', desc: 'Pago Seguros Humano', cat: 'Ingreso', amount: 125000, type: 'in', method: 'Transferencia' },
  { id: 'TRX-9902', date: '12 Feb, 02:15 PM', desc: 'Compra Insumos #402', cat: 'Gasto', amount: 45000, type: 'out', method: 'Cheque' },
  { id: 'TRX-9903', date: '11 Feb, 09:00 AM', desc: 'Depósito Efec. Diario', cat: 'Depósito', amount: 32500, type: 'in', method: 'Efectivo' },
  { id: 'TRX-9904', date: '11 Feb, 04:45 PM', desc: 'Pago Nómina Admin', cat: 'Gasto', amount: 120000, type: 'out', method: 'Transferencia' },
  { id: 'TRX-9905', date: '10 Feb, 11:30 AM', desc: 'Reembolso Pcte', cat: 'Gasto', amount: 2500, type: 'out', method: 'Efectivo' },
];

// 3. Conciliacion Data
const bankStatements = [
  { id: 1, date: '10 Feb', desc: 'CHEQUE 4058 PAGADO', debit: 45000, credit: 0, status: 'Conciliado', sysId: 'TRX-9855' },
  { id: 2, date: '11 Feb', desc: 'TRANSFERENCIA RECIBIDA', debit: 0, credit: 32500, status: 'Pendiente', sysId: null },
  { id: 3, date: '11 Feb', desc: 'COMISION BANCARIA', debit: 150, credit: 0, status: 'No Registrado', sysId: null },
];

// 4. Flujo Data (Cash Flow)
const cashFlowData = [
  { name: 'Sem 1', ingresos: 450000, egresos: 320000 },
  { name: 'Sem 2', ingresos: 520000, egresos: 480000 },
  { name: 'Sem 3', ingresos: 480000, egresos: 250000 },
  { name: 'Sem 4', ingresos: 610000, egresos: 550000 },
];

// --- Sub-Views ---

const ResumenView = () => (
  <div className="space-y-6 animate-fade-in">
    {/* Headline Totals */}
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
       <div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Liquidez Total Disponible</p>
          <h2 className="text-5xl font-black tracking-tight">RD$ 1,627,700</h2>
          <div className="flex items-center gap-2 mt-2">
             <span className="bg-green-500/20 text-green-300 px-2 py-0.5 rounded text-xs font-bold">+5.2% vs mes anterior</span>
             <span className="text-gray-500 text-xs">Actualizado: Hoy, 10:00 AM</span>
          </div>
       </div>
       <div className="flex gap-3">
          <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg">
             + Nuevo Depósito
          </button>
          <button className="bg-gray-700 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-600 transition-colors border border-gray-600">
             Transferir
          </button>
       </div>
    </div>

    {/* Accounts Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
       {accounts.map((acc, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
             <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${
                   acc.color === 'green' ? 'bg-emerald-50 text-emerald-600' :
                   acc.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                   acc.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-600'
                }`}>
                   {acc.type === 'Efectivo' ? <Wallet size={24} /> : <Landmark size={24} />}
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                   acc.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>{acc.trend}</span>
             </div>
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{acc.type}</p>
             <h3 className="text-lg font-black text-gray-800 leading-tight mb-1">{acc.name}</h3>
             <p className="text-xs text-gray-500 mb-4">{acc.number}</p>
             <div className="pt-4 border-t border-gray-50">
                <p className="text-xl font-black text-gray-900">RD$ {acc.balance.toLocaleString()}</p>
             </div>
          </div>
       ))}
    </div>

    {/* Liquidity Chart Area */}
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
       <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
          <TrendingUp size={20} className="text-blue-600" /> Tendencia de Liquidez (Última Semana)
       </h3>
       <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={liquidityTrend}>
                <defs>
                   <linearGradient id="colorLiq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '3 3'}} />
                <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLiq)" />
             </AreaChart>
          </ResponsiveContainer>
       </div>
    </div>
  </div>
);

const MovimientosView = () => (
   <div className="space-y-6 animate-fade-in">
      {/* Filters Toolbar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
         <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md">Todos</button>
            <button className="bg-gray-50 text-gray-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-100">Ingresos</button>
            <button className="bg-gray-50 text-gray-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-100">Egresos</button>
         </div>
         <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
               type="text" 
               placeholder="Buscar movimiento..." 
               className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
         </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-gray-500 text-xs font-bold uppercase tracking-wider border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4">ID / Fecha</th>
                  <th className="px-6 py-4">Descripción</th>
                  <th className="px-6 py-4">Método</th>
                  <th className="px-6 py-4 text-center">Categoría</th>
                  <th className="px-6 py-4 text-right">Monto</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {transactions.map((tx, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                     <td className="px-6 py-4">
                        <p className="font-bold text-gray-800 text-xs">{tx.id}</p>
                        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">{tx.date}</p>
                     </td>
                     <td className="px-6 py-4">
                        <span className="font-bold text-gray-700">{tx.desc}</span>
                     </td>
                     <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-2">
                        {tx.method === 'Efectivo' ? <Wallet size={14} /> : <CreditCard size={14} />}
                        {tx.method}
                     </td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                           tx.type === 'in' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                        }`}>{tx.cat}</span>
                     </td>
                     <td className={`px-6 py-4 text-right font-black ${
                        tx.type === 'in' ? 'text-green-600' : 'text-gray-900'
                     }`}>
                        {tx.type === 'in' ? '+' : '-'} RD$ {tx.amount.toLocaleString()}
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   </div>
);

const ConciliacionView = () => (
   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-800">Estado de Cuenta Bancario (Importado)</h3>
            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">Banreservas **** 4582</span>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-[#F8FAFC] text-gray-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                     <th className="px-6 py-3">Fecha</th>
                     <th className="px-6 py-3">Descripción Banco</th>
                     <th className="px-6 py-3 text-right">Débito</th>
                     <th className="px-6 py-3 text-right">Crédito</th>
                     <th className="px-6 py-3 text-center">Estado</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {bankStatements.map((stm, i) => (
                     <tr key={i} className={`hover:bg-gray-50 transition-colors ${stm.status === 'No Registrado' ? 'bg-red-50/10' : ''}`}>
                        <td className="px-6 py-4 text-gray-500 font-medium">{stm.date}</td>
                        <td className="px-6 py-4 font-bold text-gray-700">{stm.desc}</td>
                        <td className="px-6 py-4 text-right text-gray-800">{stm.debit > 0 ? stm.debit.toLocaleString() : '-'}</td>
                        <td className="px-6 py-4 text-right text-green-600 font-bold">{stm.credit > 0 ? stm.credit.toLocaleString() : '-'}</td>
                        <td className="px-6 py-4 text-center">
                           <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 ${
                              stm.status === 'Conciliado' ? 'bg-green-100 text-green-700' : 
                              stm.status === 'Pendiente' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                           }`}>
                              {stm.status === 'Conciliado' && <CheckCircle size={10} />}
                              {stm.status}
                           </span>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Action Panel */}
      <div className="space-y-6">
         <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-lg shadow-blue-200">
            <h3 className="font-bold text-lg mb-1">Acciones Pendientes</h3>
            <p className="text-blue-100 text-xs mb-6">2 transacciones requieren atención.</p>
            <button className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-blue-50 transition-colors">
               Conciliar Manualmente
            </button>
         </div>
         
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-800 text-sm mb-4">Resumen de Conciliación</h4>
            <div className="space-y-3">
               <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Saldo en Libros</span>
                  <span className="font-bold text-gray-800">RD$ 1,250,000</span>
               </div>
               <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Saldo en Banco</span>
                  <span className="font-bold text-gray-800">RD$ 1,250,150</span>
               </div>
               <div className="border-t border-gray-100 pt-3 flex justify-between text-sm">
                  <span className="text-red-500 font-bold">Diferencia</span>
                  <span className="font-black text-red-500">- RD$ 150</span>
               </div>
            </div>
         </div>
      </div>
   </div>
);

const FlujoView = () => (
   <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-2">Ingresos vs Egresos (Proyección)</h3>
            <p className="text-gray-400 text-sm mb-6">Comparativa semanal de flujo de efectivo operativo.</p>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cashFlowData}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                     <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                     />
                     <Legend />
                     <Bar dataKey="ingresos" name="Entradas" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
                     <Bar dataKey="egresos" name="Salidas" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={20} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
         
         <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 flex flex-col justify-center items-center text-center">
               <div className="p-4 bg-white rounded-full text-emerald-600 shadow-sm mb-4">
                  <ArrowUpRight size={32} />
               </div>
               <p className="text-emerald-800/60 text-xs font-bold uppercase tracking-widest">Total Entradas</p>
               <h3 className="text-3xl font-black text-emerald-700 mt-1">RD$ 2.06M</h3>
            </div>
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100 flex flex-col justify-center items-center text-center">
               <div className="p-4 bg-white rounded-full text-red-600 shadow-sm mb-4">
                  <ArrowDownLeft size={32} />
               </div>
               <p className="text-red-800/60 text-xs font-bold uppercase tracking-widest">Total Salidas</p>
               <h3 className="text-3xl font-black text-red-700 mt-1">RD$ 1.60M</h3>
            </div>
         </div>
      </div>
   </div>
);


const Caja = () => {
  const { view } = useParams();
  const currentView = view || 'resumen';

  const getHeader = () => {
    switch(currentView) {
      case 'movimientos': return { title: 'Registro de Movimientos', subtitle: 'Libro diario de caja y bancos', icon: ArrowRightLeft };
      case 'conciliacion': return { title: 'Conciliación Bancaria', subtitle: 'Auditoría y cruce de transacciones', icon: CheckCircle };
      case 'flujo': return { title: 'Flujo de Efectivo', subtitle: 'Análisis de entradas y salidas', icon: TrendingUp };
      default: return { title: 'Control de Caja y Bancos', subtitle: 'Gestión de liquidez y cuentas', icon: Wallet };
    }
  };

  const { title, subtitle, icon: Icon } = getHeader();

  return (
    <div className="min-h-screen bg-gray-50/30 p-6 md:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
         <div className="relative z-10">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
               <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Icon size={24} />
               </div>
               {title}
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1 ml-14">{subtitle}</p>
         </div>
         <div className="relative z-10 flex gap-3">
             <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
                <Download size={18} /> Reporte
             </button>
         </div>
      </div>

      {/* Content Switcher */}
      <div className="min-h-[400px]">
         {currentView === 'movimientos' && <MovimientosView />}
         {currentView === 'conciliacion' && <ConciliacionView />}
         {currentView === 'flujo' && <FlujoView />}
         {(!view || currentView === 'resumen') && <ResumenView />}
      </div>
    </div>
  );
};

export default Caja;
