import React, { useState } from 'react';
import { 
  ShoppingBag, Calendar, AlertCircle, CheckSquare, Briefcase, PlusCircle, 
  Filter, ChevronRight, ArrowRight, DollarSign, Zap, Droplet, Wifi, 
  Users, CreditCard, FileText, Settings, Truck, AlertTriangle, Lightbulb
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { useParams } from 'react-router-dom';

// --- Mock Data ---

// 1. Resumen Data
const upcomingPayments = [
  { date: '20 Feb', to: 'Edesur', desc: 'Factura Luz', amount: 85000, urgency: 'Alta', status: 'Pendiente' },
  { date: '22 Feb', to: 'MedSupply', desc: 'Insumos #402', amount: 125000, urgency: 'Media', status: 'Programado' },
  { date: '25 Feb', to: 'Nómina', desc: 'Quincena 2 Feb', amount: 1200000, urgency: 'Alta', status: 'Pendiente' },
  { date: '28 Feb', to: 'Altice', desc: 'Internet Fibra', amount: 8500, urgency: 'Baja', status: 'Pendiente' },
];

const expenseDistribution = [
  { name: 'Nómina', value: 1200000, color: '#3B82F6' },
  { name: 'Proveedores', value: 450000, color: '#10B981' },
  { name: 'Servicios', value: 125000, color: '#F59E0B' },
  { name: 'Impuestos', value: 85000, color: '#8B5CF6' },
];

// 2. Proveedores Data
const suppliers = [
  { name: 'MedSupply Corp', credit: 500000, used: 125000, lastPay: '15 Ene', invoices: 3 },
  { name: 'PharmaDist', credit: 300000, used: 85000, lastPay: '10 Feb', invoices: 2 },
  { name: 'Equipos Médicos RD', credit: 1000000, used: 450000, lastPay: '20 Ene', invoices: 1 },
];

const purchaseOrders = [
  { id: 'PO-2024-085', vendor: 'MedSupply', date: '15 Feb', total: 'RD$ 45,000', status: 'Aprobado' },
  { id: 'PO-2024-086', vendor: 'PharmaDist', date: '18 Feb', total: 'RD$ 28,000', status: 'En Proceso' },
  { id: 'PO-2024-087', vendor: 'CleanServ', date: '20 Feb', total: 'RD$ 12,000', status: 'Pendiente' },
];

// 3. Servicios Data
const utilityBills = [
  { service: 'Electricidad', provider: 'Edesur', avg: 82000, current: 85000, status: 'Por Vencer', icon: Zap, color: 'amber' },
  { service: 'Agua Potable', provider: 'CAASD', avg: 12000, current: 11500, status: 'Al Día', icon: Droplet, color: 'blue' },
  { service: 'Internet / Tel', provider: 'Altice', avg: 8500, current: 8500, status: 'Al Día', icon: Wifi, color: 'blue' },
  { service: 'Mantenimiento', provider: 'CleanServ', avg: 25000, current: 28000, status: 'Programado', icon: Settings, color: 'gray' },
];

// 4. Nomina Data
const payrollSummary = [
  { type: 'Personal Médico', count: 12, amount: 850000, status: 'Pendiente' },
  { type: 'Enfermería', count: 25, amount: 650000, status: 'Pendiente' },
  { type: 'Administrativo', count: 8, amount: 250000, status: 'Pendiente' },
  { type: 'Seguridad / Otros', count: 10, amount: 150000, status: 'Listo' },
];

// --- Sub-Views ---

const ResumenView = () => (
  <div className="space-y-6 animate-fade-in">
    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-40 group hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-red-50 text-red-600 rounded-2xl"><AlertCircle size={24} /></div>
             <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">Urgente</span>
          </div>
          <div>
             <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Vence esta semana</p>
             <h3 className="text-2xl font-black text-gray-800">RD$ 215k</h3>
          </div>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-40 group hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><DollarSign size={24} /></div>
             <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">Total</span>
          </div>
          <div>
             <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total por Pagar</p>
             <h3 className="text-2xl font-black text-gray-800">RD$ 1.8M</h3>
          </div>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-40 group hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-green-50 text-green-600 rounded-2xl"><CheckSquare size={24} /></div>
          </div>
          <div>
             <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Pagado este mes</p>
             <h3 className="text-2xl font-black text-emerald-600">RD$ 450k</h3>
          </div>
       </div>
       <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-3xl shadow-lg text-white flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-white/20 rounded-2xl"><Calendar size={24} /></div>
          </div>
          <div>
             <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Próximo Corte</p>
             <h3 className="text-xl font-bold">28 Feb</h3>
          </div>
       </div>
    </div>

    {/* Split View: Chart & List */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
             <AlertTriangle size={20} className="text-amber-500" /> Próximos Vencimientos
          </h3>
          <div className="space-y-4">
             {upcomingPayments.map((pay, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-gray-200 transition-all">
                   <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm text-gray-800 font-bold leading-none">
                         <span className="text-[10px] uppercase text-gray-400">{pay.date.split(' ')[1]}</span>
                         <span className="text-xl">{pay.date.split(' ')[0]}</span>
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-800">{pay.to}</h4>
                         <p className="text-xs text-gray-500">{pay.desc}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-black text-gray-800">RD$ {(pay.amount/1000).toFixed(1)}k</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                         pay.urgency === 'Alta' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>{pay.urgency}</span>
                   </div>
                </div>
             ))}
          </div>
       </div>

       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
          <h3 className="font-bold text-gray-800 mb-2 w-full text-left">Distribución del Gasto</h3>
          <div className="h-64 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={expenseDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {expenseDistribution.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                   </Pie>
                   <Tooltip />
                   <Legend verticalAlign="bottom" height={36} />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                <span className="text-3xl font-black text-gray-800">1.8M</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Gasto</span>
             </div>
          </div>
       </div>
    </div>
  </div>
);

const ProveedoresView = () => (
   <div className="space-y-6 animate-fade-in">
      {/* Suppliers Cards */}
      <h3 className="font-bold text-gray-600 uppercase text-xs tracking-widest ml-1">Estado de Crédito con Suplidores</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {suppliers.map((sup, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group hover:border-blue-200 transition-all">
               <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                     <Truck size={20} />
                  </div>
                  <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded uppercase">{sup.invoices} Facts.</span>
               </div>
               <h4 className="font-bold text-gray-800 text-lg mb-4">{sup.name}</h4>
               
               <div className="space-y-3">
                  <div>
                     <div className="flex justify-between text-xs mb-1 font-medium text-gray-500">
                        <span>Línea Usada</span>
                        <span>{((sup.used/sup.credit)*100).toFixed(0)}%</span>
                     </div>
                     <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: `${(sup.used/sup.credit)*100}%`}}></div>
                     </div>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-700 pt-2 border-t border-gray-50">
                     <span>Saldo:</span>
                     <span>RD$ {sup.used.toLocaleString()}</span>
                  </div>
               </div>
            </div>
         ))}
      </div>

      {/* PO Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
            <h3 className="font-bold text-gray-800">Órdenes de Compra Recientes</h3>
            <button className="text-sm font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
               + Nueva Orden
            </button>
         </div>
         <table className="w-full text-left">
            <thead className="bg-[#F8FAFC] text-gray-500 text-xs font-bold uppercase tracking-wider">
               <tr>
                  <th className="px-6 py-4">Orden #</th>
                  <th className="px-6 py-4">Suplidor</th>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4 text-center">Estado</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {purchaseOrders.map((po, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                     <td className="px-6 py-4 font-bold text-gray-800">{po.id}</td>
                     <td className="px-6 py-4 text-gray-600">{po.vendor}</td>
                     <td className="px-6 py-4 text-sm text-gray-500">{po.date}</td>
                     <td className="px-6 py-4 text-right font-black text-gray-800">{po.total}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                           po.status === 'Aprobado' ? 'bg-green-100 text-green-700' : 
                           po.status === 'En Proceso' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                        }`}>{po.status}</span>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   </div>
);

const ServiciosView = () => (
   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      {utilityBills.map((util, i) => (
         <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-blue-200 transition-colors">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-md ${
               util.color === 'amber' ? 'bg-amber-500 shadow-amber-200' : 
               util.color === 'blue' ? 'bg-blue-500 shadow-blue-200' : 'bg-gray-500 shadow-gray-200'
            }`}>
               <util.icon size={32} />
            </div>
            <div className="flex-1">
               <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-800 text-lg">{util.service}</h4>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                     util.status === 'Por Vencer' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>{util.status}</span>
               </div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{util.provider}</p>
               <div className="flex justify-between items-end border-t border-gray-50 pt-3">
                  <div>
                     <p className="text-[10px] text-gray-400">Promedio Mensual</p>
                     <p className="text-sm font-bold text-gray-600">RD$ {util.avg.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] text-gray-400">Factura Actual</p>
                     <p className="text-xl font-black text-gray-800">RD$ {util.current.toLocaleString()}</p>
                  </div>
               </div>
            </div>
         </div>
      ))}
      {/* Add Alert Box */}
      <div className="md:col-span-2 bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-center gap-4">
         <Lightbulb className="text-blue-600" size={32} />
         <div>
            <h4 className="font-bold text-blue-800 text-sm">Consejo de Ahorro</h4>
            <p className="text-sm text-blue-700/80">El consumo eléctrico ha subido un 12% respecto al mes anterior. Revise los aires acondicionados del Área 2.</p>
         </div>
      </div>
   </div>
);

const NominaView = () => (
   <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200">
         <div>
            <h2 className="text-2xl font-black mb-1">Nómina Quincenal</h2>
            <p className="text-indigo-200 text-sm font-bold uppercase tracking-widest">Periodo: 16-28 Feb, 2026</p>
         </div>
         <div className="text-right">
            <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Total a Dispersar</p>
            <h3 className="text-4xl font-black">RD$ 1.9M</h3>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-[#F8FAFC] text-gray-500 text-xs font-bold uppercase tracking-wider">
               <tr>
                  <th className="px-6 py-4">Departamento</th>
                  <th className="px-6 py-4 text-center">Empleados</th>
                  <th className="px-6 py-4 text-right">Monto Bruto</th>
                  <th className="px-6 py-4 text-center">Estado</th>
                  <th className="px-6 py-4 text-center">Acción</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {payrollSummary.map((dept, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                     <td className="px-6 py-4 font-bold text-gray-800">{dept.type}</td>
                     <td className="px-6 py-4 text-center font-medium text-gray-600">{dept.count}</td>
                     <td className="px-6 py-4 text-right font-black text-gray-800">RD$ {dept.amount.toLocaleString()}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                           dept.status === 'Pendiente' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                        }`}>{dept.status}</span>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <button className="text-blue-600 font-bold text-xs hover:underline">Revisar</button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   </div>
);

const MescView = () => (
   <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
         <FileText size={24} className="text-gray-400" />
      </div>
      <h3 className="text-gray-800 font-bold text-lg">Control de Gastos Menores</h3>
      <p className="text-gray-500 text-sm max-w-sm mx-auto mt-2">Gestión de caja chica, reembolsos y gastos no recurrentes.</p>
      <button className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-lg hover:bg-gray-800 transition-all">
         + Registrar Gasto Menor
      </button>
   </div>
);


const Cxp = () => {
  const { view } = useParams();
  const currentView = view || 'resumen';

  const getHeader = () => {
    switch(currentView) {
      case 'proveedores': return { title: 'Gestión de Proveedores', subtitle: 'Órdenes de compra y crédito', icon: Truck };
      case 'servicios': return { title: 'Servicios Básicos', subtitle: 'Electricidad, Agua y Comunicaciones', icon: Zap };
      case 'nomina': return { title: 'Nómina por Pagar', subtitle: 'Gestión de Salarios y TSS', icon: Users };
      case 'otros': return { title: 'Otros Gastos', subtitle: 'Caja Chica y Misceláneos', icon: FileText };
      default: return { title: 'Obligaciones por Pagar', subtitle: 'Visión general de deudas y compromisos', icon: ShoppingBag };
    }
  };

  const { title, subtitle, icon: Icon } = getHeader();

  return (
    <div className="min-h-screen bg-gray-50/30 p-6 md:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
         <div className="relative z-10">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
               <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Icon size={24} />
               </div>
               {title}
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1 ml-14">{subtitle}</p>
         </div>
         <div className="relative z-10 flex gap-3">
             <button className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg hover:bg-gray-800 transition-all">
                <PlusCircle size={18} /> Registrar Gasto
             </button>
         </div>
      </div>

      {/* Content Switcher */}
      <div className="min-h-[400px]">
         {currentView === 'proveedores' && <ProveedoresView />}
         {currentView === 'servicios' && <ServiciosView />}
         {currentView === 'nomina' && <NominaView />}
         {currentView === 'otros' && <MescView />}
         {(!view || currentView === 'resumen') && <ResumenView />}
      </div>
    </div>
  );
};

export default Cxp;
