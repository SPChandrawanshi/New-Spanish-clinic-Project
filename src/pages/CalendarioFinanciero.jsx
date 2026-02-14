import React, { useState } from 'react';
import { 
  Calendar, Clock, DollarSign, FileText, Bell, ChevronLeft, ChevronRight, 
  Filter, ArrowUpRight, ArrowDownLeft, Flag, CalendarCheck, TrendingUp, 
  AlertTriangle, Briefcase, Building, CreditCard, PieChart as PieChartIcon,
  CheckCircle, XCircle, AlertCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';

// --- Mock Data ---

const cxcData = [
  { day: 'Lun', amount: 45000 },
  { day: 'Mar', amount: 85000 },
  { day: 'Mié', amount: 62000 },
  { day: 'Jue', amount: 95000 },
  { day: 'Vie', amount: 55000 },
];

const invoices = [
  { id: 'INV-001', client: 'ARS Humano', date: '12/Feb', amount: 'RD$ 125,000', status: 'Pendiente', color: 'text-orange-500 bg-orange-50' },
  { id: 'INV-002', client: 'ARS Palic', date: '10/Feb', amount: 'RD$ 85,000', status: 'Vencido', color: 'text-red-500 bg-red-50' },
  { id: 'INV-003', client: 'Banco Central', date: '14/Feb', amount: 'RD$ 245,000', status: 'Pagado', color: 'text-green-500 bg-green-50' },
  { id: 'INV-004', client: 'Seguros Banreservas', date: '15/Feb', amount: 'RD$ 65,000', status: 'Procesando', color: 'text-blue-500 bg-blue-50' },
];

const cxpPayments = [
  { id: 1, provider: 'Farmacia Carol', concept: 'Suministros Médicos', amount: 'RD$ 45,200', due: '15 Feb', priority: 'Alta' },
  { id: 2, provider: 'Edesur', concept: 'Electricidad - Local 1', amount: 'RD$ 28,500', due: '18 Feb', priority: 'Media' },
  { id: 3, provider: 'Laboratorio Ref.', concept: 'Servicios Externos', amount: 'RD$ 12,800', due: '20 Feb', priority: 'Baja' },
  { id: 4, provider: 'TecnoMed', concept: 'Mantenimiento Equipos', amount: 'RD$ 95,000', due: '22 Feb', priority: 'Alta' },
];

const payrollEvents = [
  { date: '15 Feb', title: 'Nómina Quincenal', amount: 'RD$ 1.2M', status: 'Pendiente' },
  { date: '18 Feb', title: 'Pago TSS', amount: 'RD$ 245k', status: 'Programado' },
  { date: '25 Feb', title: 'Comisiones Médicas', amount: 'RD$ 850k', status: 'Estimado' },
  { date: '28 Feb', title: 'Nómina Fin de Mes', amount: 'RD$ 1.2M', status: 'Futuro' },
];

const taxEvents = [
  { day: 20, title: 'Declaración IT-1', type: 'Impuesto' },
  { day: 15, title: 'Anticipo ISR', type: 'Impuesto' },
  { day: 28, title: 'Cierre Fiscal Mensual', type: 'Contabilidad' },
];


// --- Sub-Views ---

const CxCView = () => (
  <div className="space-y-6 animate-fade-in">
    {/* KPI Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Facturado</p>
             <h3 className="text-2xl font-black text-gray-800">RD$ 4.2M</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><FileText size={24} /></div>
       </div>
       <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Recaudado (Mes)</p>
             <h3 className="text-2xl font-black text-emerald-600">RD$ 2.8M</h3>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><ArrowUpRight size={24} /></div>
       </div>
       <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Pendiente de Cobro</p>
             <h3 className="text-2xl font-black text-amber-600">RD$ 1.4M</h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Clock size={24} /></div>
       </div>
    </div>

    {/* Split Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       {/* Invoice List */}
       <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Bell size={18} className="text-blue-500" /> Facturas Recientes
          </h3>
          <div className="space-y-3">
             {invoices.map((inv, i) => (
               <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-3">
                     <div className={`w-2 h-10 rounded-full ${inv.status === 'Pagado' ? 'bg-green-500' : inv.status === 'Vencido' ? 'bg-red-500' : 'bg-amber-400'}`}></div>
                     <div>
                        <p className="font-bold text-gray-800 text-sm">{inv.client}</p>
                        <p className="text-xs text-gray-400">{inv.id} • {inv.date}</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="font-black text-gray-700">{inv.amount}</p>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${inv.color}`}>{inv.status}</span>
                  </div>
               </div>
             ))}
          </div>
       </div>

       {/* Chart */}
       <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-500" /> Proyección de Recaudos
          </h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cxcData}>
                   <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                         <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                   <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                   <Tooltip cursor={{stroke: '#10B981', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                   <Area type="monotone" dataKey="amount" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                </AreaChart>
             </ResponsiveContainer>
          </div>
       </div>
    </div>
  </div>
);

const CxPView = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
     {/* Left Sidebar - Urgent */}
     <div className="lg:col-span-4 space-y-4">
        <div className="bg-red-500 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
           <div className="relative z-10">
              <h3 className="font-black text-lg uppercase tracking-tight mb-1 flex items-center gap-2">
                 <AlertTriangle size={20} /> Urgente
              </h3>
              <p className="text-red-100 text-sm mb-6">Compromisos que vencen en 48h</p>
              
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 mb-3">
                 <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold text-red-100">Alquiler Local</span>
                    <span className="text-xs font-black text-white">$120,000</span>
                 </div>
                 <div className="w-full bg-black/20 rounded-full h-1.5 mt-2">
                    <div className="bg-white h-1.5 rounded-full w-[85%]"></div>
                 </div>
              </div>
              
              <button className="w-full mt-4 py-3 bg-white text-red-600 rounded-xl font-bold text-sm uppercase tracking-wide hover:bg-gray-50 transition-colors shadow-md">
                 Pagar Ahora
              </button>
           </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
           <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><PieChartIcon size={18} className="text-gray-400" /> Distribución</h4>
           <div className="space-y-4">
              {['Proveedores (45%)', 'Servicios (30%)', 'Mantenimiento (25%)'].map((item, i) => (
                 <div key={i}>
                    <div className="flex justify-between text-xs mb-1 font-medium text-gray-600">
                       <span>{item.split(' ')[0]}</span>
                       <span>{item.split('(')[1].replace(')', '')}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                       <div className={`h-2 rounded-full ${i===0?'bg-blue-500':i===1?'bg-indigo-500':'bg-purple-500'}`} style={{width: item.split('(')[1].replace('%)', '%')}}></div>
                    </div>
                 </div>
              ))}
           </div>
        </div>
     </div>

     {/* Main Content - Table */}
     <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
           <h2 className="text-lg font-black text-gray-800 tracking-tight">Agenda de Pagos a Proveedores</h2>
           <button className="text-sm font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
              + Nuevo Pago
           </button>
        </div>
        <div className="p-0">
           <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                 <tr>
                    <th className="px-6 py-4">Proveedor</th>
                    <th className="px-6 py-4">Concepto</th>
                    <th className="px-6 py-4">Vencimiento</th>
                    <th className="px-6 py-4 text-right">Monto</th>
                    <th className="px-6 py-4 text-center">Prioridad</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                 {cxpPayments.map((pay) => (
                    <tr key={pay.id} className="hover:bg-gray-50/50 transition-colors">
                       <td className="px-6 py-4 font-bold text-gray-800">{pay.provider}</td>
                       <td className="px-6 py-4 text-sm text-gray-500">{pay.concept}</td>
                       <td className="px-6 py-4 text-sm font-medium text-gray-600">{pay.due}</td>
                       <td className="px-6 py-4 text-right font-black text-gray-800">{pay.amount}</td>
                       <td className="px-6 py-4 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                             pay.priority === 'Alta' ? 'bg-red-100 text-red-600' :
                             pay.priority === 'Media' ? 'bg-amber-100 text-amber-600' :
                             'bg-blue-100 text-blue-600'
                          }`}>
                             {pay.priority}
                          </span>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
     </div>
  </div>
);

const PagosView = () => (
  <div className="flex flex-col lg:flex-row gap-6 animate-fade-in">
     {/* Timeline */}
     <div className="flex-1 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-black text-gray-800 mb-8 flex items-center gap-3">
           <CalendarCheck size={24} className="text-blue-600" /> Línea de Tiempo de Pagos
        </h2>
        <div className="relative border-l-2 border-dashed border-blue-200 ml-4 space-y-8 pl-8 py-2">
           {payrollEvents.map((evt, i) => (
              <div key={i} className="relative group">
                 {/* Dot */}
                 <div className={`absolute -left-[41px] top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                    evt.status === 'Pendiente' ? 'bg-amber-400' : 
                    evt.status === 'Programado' ? 'bg-blue-500' : 
                    evt.status === 'Estimado' ? 'bg-gray-300' : 'bg-gray-200'
                 }`}>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all bg-gray-50/30">
                    <div>
                       <span className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1 block">{evt.date}</span>
                       <h3 className="font-bold text-gray-800 text-lg">{evt.title}</h3>
                       <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          {evt.status === 'Pendiente' ? <AlertCircle size={14} className="text-amber-500" /> : <CheckCircle size={14} className="text-green-500" />}
                          Estado: {evt.status}
                       </p>
                    </div>
                    <div className="text-right">
                       <span className="block text-2xl font-black text-gray-800">{evt.amount}</span>
                       <button className="text-xs font-bold text-blue-600 hover:underline mt-1">Ver Detalle</button>
                    </div>
                 </div>
              </div>
           ))}
        </div>
     </div>

     {/* Summary Right */}
     <div className="w-full lg:w-80 space-y-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl">
           <p className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-2">Total a Pagar (Feb)</p>
           <h3 className="text-3xl font-black mb-6">RD$ 3.8M</h3>
           <div className="space-y-3">
              <div className="flex justify-between text-sm py-2 border-b border-white/10">
                 <span className="text-blue-100">Nómina</span>
                 <span className="font-bold">2.4M</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-white/10">
                 <span className="text-blue-100">Comisiones</span>
                 <span className="font-bold">850k</span>
              </div>
              <div className="flex justify-between text-sm py-2 pt-2">
                 <span className="text-blue-100">Impuestos</span>
                 <span className="font-bold">550k</span>
              </div>
           </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
           <h4 className="font-bold text-gray-800 mb-4">Acciones Rápidas</h4>
           <div className="space-y-3">
              <button className="w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 text-left flex items-center gap-3 transition-colors">
                 <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-blue-600"><FileText size={16}/></div>
                 Generar Nómina
              </button>
              <button className="w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 text-left flex items-center gap-3 transition-colors">
                 <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-blue-600"><DollarSign size={16}/></div>
                 Aprobar Comisiones
              </button>
           </div>
        </div>
     </div>
  </div>
);

const EventosView = () => (
   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
         <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-gray-800 flex items-center gap-2"><Briefcase size={22} className="text-purple-600" /> Calendario Fiscal & Legal</h2>
            <div className="flex gap-2">
               <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
               <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
            </div>
         </div>
         {/* Calendar Grid */}
         <div className="grid grid-cols-7 gap-4">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => (
               <div key={d} className="text-center font-bold text-gray-400 text-xs mb-2">{d}</div>
            ))}
            {[...Array(28)].map((_, i) => {
               const day = i + 1;
               const hasEvent = taxEvents.find(e => e.day === day);
               return (
                  <div key={i} className={`aspect-square rounded-2xl border flex flex-col items-center justify-center relative cursor-pointer transition-all ${
                     hasEvent 
                        ? 'bg-purple-50 border-purple-100 hover:shadow-md' 
                        : 'bg-white border-gray-50 text-gray-400 hover:border-gray-200'
                  }`}>
                     <span className={`text-sm font-bold ${hasEvent ? 'text-purple-600' : ''}`}>{day}</span>
                     {hasEvent && <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1"></div>}
                  </div>
               );
            })}
         </div>
      </div>

      <div className="space-y-6">
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Próximos Vencimientos</h3>
            <div className="space-y-4">
               {taxEvents.map((ev, i) => (
                  <div key={i} className="flex gap-4 items-start p-3 hover:bg-gray-50 rounded-xl transition-colors">
                     <div className="flex-shrink-0 w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex flex-col items-center justify-center">
                        <span className="text-xs font-bold uppercase">FEB</span>
                        <span className="text-lg font-black leading-none">{ev.day}</span>
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-800 text-sm">{ev.title}</h4>
                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded mt-1 inline-block">{ev.type}</span>
                     </div>
                  </div>
               ))}
            </div>
         </div>
         
         <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
            <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
               <AlertTriangle size={18} /> Nota Importante
            </h3>
            <p className="text-sm text-amber-900/80 leading-relaxed">
               Recuerde completar la declaración jurada IR-17 antes del día 10 del mes siguiente para evitar moras y recargos.
            </p>
         </div>
      </div>
   </div>
);


// --- Main Component ---

const CalendarioFinanciero = ({ filter }) => {
  const getHeaderInfo = () => {
    switch(filter) {
      case 'cxc': return { title: 'Cuentas por Cobrar', subtitle: 'Gestión de Facturación y Recaudos', icon: TrendingUp, color: 'text-emerald-600' };
      case 'cxp': return { title: 'Cuentas por Pagar', subtitle: 'Control de Proveedores y Gastos', icon: ArrowDownLeft, color: 'text-red-600' };
      case 'pagos': return { title: 'Pagos Programados', subtitle: 'Nómina, Préstamos y Servicios', icon: Clock, color: 'text-blue-600' };
      case 'eventos': return { title: 'Calendario Fiscal', subtitle: 'Impuestos y Obligaciones Legales', icon: Flag, color: 'text-purple-600' };
      default: return { title: 'Calendario Estratégico', subtitle: 'Visión General de Finanzas', icon: Calendar, color: 'text-gray-800' };
    }
  };

  const { title, subtitle, icon: Icon, color } = getHeaderInfo();

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 min-h-screen bg-gray-50/30 font-sans">
      {/* Dynamic Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
         <div className="relative z-10">
            <h1 className={`text-2xl font-black italic tracking-tight flex items-center gap-3 ${color}`}>
               <Icon size={32} strokeWidth={2.5} />
               {title}
            </h1>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1 ml-1">{subtitle}</p>
         </div>
         
         {/* Month Selector */}
         <div className="flex items-center gap-3 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 relative z-10">
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-gray-400 hover:text-gray-800">
               <ChevronLeft size={20} />
            </button>
            <div className="px-4 font-black text-sm uppercase tracking-tighter text-gray-700">
               Febrero 2026
            </div>
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-gray-400 hover:text-gray-800">
               <ChevronRight size={20} />
            </button>
         </div>
      </div>

      {/* Dynamic Content */}
      <div className="min-h-[500px]">
         {filter === 'cxc' && <CxCView />}
         {filter === 'cxp' && <CxPView />}
         {filter === 'pagos' && <PagosView />}
         {filter === 'eventos' && <EventosView />}
         {!filter && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
               <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
               <p className="text-gray-400 font-bold">Seleccione una vista del menú lateral</p>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8 px-4">
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-700 font-bold text-sm">CxC</div>
                  <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-red-700 font-bold text-sm">CxP</div>
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-blue-700 font-bold text-sm">Pagos</div>
                  <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-purple-700 font-bold text-sm">Eventos</div>
               </div>
            </div>
         )}
      </div>
    </div>
  );
};

export default CalendarioFinanciero;
