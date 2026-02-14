import React from 'react';
import { ShoppingCart, Calendar, Download, Search, Briefcase, FileText, MoreHorizontal, ArrowDownRight, Clock } from 'lucide-react';

const ReporteCxP = () => {
  const cxp = [
    { id: 1, provider: 'Medical Express RD', concept: 'Suministros Gastros', amount: '125,000', dueDate: '15 Feb, 2026', status: 'Por Pagar' },
    { id: 2, provider: 'Farmacéutica Global', concept: 'Medicamentos Oncológicos', amount: '450,200', dueDate: '20 Feb, 2026', status: 'Vencido' },
    { id: 3, provider: 'Distribuidora Dental', concept: 'Instrumental Cirugía', amount: '12,500', dueDate: '25 Feb, 2026', status: 'Programado' },
    { id: 4, provider: 'Lab Center Pro', concept: 'Reactivos Laboratorio', amount: '35,000', dueDate: '28 Feb, 2026', status: 'Por Pagar' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Cuentas por Pagar (CxP)</h1>
          <p className="text-gray-500 text-sm">Obligaciones pendientes con proveedores, suministros y servicios externos.</p>
        </div>
        <button className="bg-purple-600 text-white px-6 py-2.5 rounded-full hover:bg-purple-700 shadow-lg shadow-purple-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Download size={18} /> Planilla de Pagos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-black uppercase text-[10px] tracking-widest">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group hover:border-purple-200 transition-all">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 transition-transform group-hover:scale-110">
                 <ShoppingCart size={20} />
              </div>
              <p className="text-gray-400">Total CXP a la Fecha</p>
           </div>
           <h3 className="text-3xl normal-case tracking-normal text-gray-800">RD$ 2,850,000</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group hover:border-red-200 transition-all">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 transition-transform group-hover:scale-110">
                 <Clock size={20} />
              </div>
              <p className="text-gray-400">CXp Vencidas</p>
           </div>
           <h3 className="text-3xl normal-case tracking-normal text-red-600">RD$ 450,200</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group hover:border-blue-200 transition-all">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 transition-transform group-hover:scale-110">
                 <Calendar size={20} />
              </div>
              <p className="text-gray-400">Próximos 7 Días</p>
           </div>
           <h3 className="text-3xl normal-case tracking-normal text-gray-800">RD$ 325,000</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por proveedor o concepto..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-100 bg-white shadow-sm" />
          </div>
          <button className="px-5 py-2.5 bg-gray-50 border border-gray-100 text-gray-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all">
            Filtrar Proveedor
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Proveedor / Entidad</th>
                <th className="px-6 py-5">Concepto de Deuda</th>
                <th className="px-6 py-5">Monto (RD$)</th>
                <th className="px-6 py-5">Vencimiento</th>
                <th className="px-6 py-5 text-center">Estado</th>
                <th className="px-6 py-5 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {cxp.map((item) => (
                <tr key={item.id} className="hover:bg-purple-50/10 transition-colors group">
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-white transition-all shadow-sm">
                      <Briefcase size={16} />
                    </div>
                    <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{item.provider}</span>
                  </td>
                  <td className="px-6 py-5 text-gray-500 font-bold normal-case text-sm tracking-tight">{item.concept}</td>
                  <td className="px-6 py-5 text-base font-black text-gray-800">RD$ {item.amount}</td>
                  <td className="px-6 py-5 text-gray-400 font-bold">
                    <div className="flex items-center gap-1.5">
                       <Clock size={12} className={item.status === 'Vencido' ? 'text-red-500' : 'text-gray-300'} />
                       {item.dueDate}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-2 py-1.5 rounded-lg border text-[8px] font-black tracking-widest ${
                      item.status === 'Vencido' ? 'bg-red-50 text-red-600 border-red-100' : 
                      item.status === 'Programado' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-orange-50 text-orange-600 border-orange-100'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-purple-600 p-2 rounded-xl transition-all">
                      <ArrowDownRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReporteCxP;
