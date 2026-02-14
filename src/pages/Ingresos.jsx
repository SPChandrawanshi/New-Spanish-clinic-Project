import React from 'react';
import { TrendingUp, PlusCircle, Filter, Download, ArrowUpRight, DollarSign, Activity } from 'lucide-react';

const Ingresos = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold">Registro de Ingresos</h1>
           <p className="text-gray-500 text-sm">Seguimiento de todos los pagos recibidos y fuentes de ingresos.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl hover:bg-gray-50 text-sm font-bold flex items-center gap-2 transition-all shadow-sm">
              <Download size={18} />
              Exportar
           </button>
           <button className="bg-green-600 text-white px-5 py-2.5 rounded-full hover:bg-green-700 shadow-lg shadow-green-200 text-sm font-bold flex items-center gap-2 transition-all">
              <PlusCircle size={18} />
              Nuevo Ingreso
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* KPI Cards */}
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ingresos Totales (Mes)</p>
               <h3 className="text-2xl font-black text-gray-800 mt-1">RD$ 450,200</h3>
            </div>
            <div className="p-4 bg-green-50 text-green-600 rounded-2xl shadow-sm">
               <TrendingUp size={24} />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Por Aseguradoras</p>
               <h3 className="text-2xl font-black text-blue-600 mt-1">RD$ 320,000</h3>
            </div>
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm">
               <Activity size={24} />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Efectivo / Copagos</p>
               <h3 className="text-2xl font-black text-amber-600 mt-1">RD$ 130,200</h3>
            </div>
            <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl shadow-sm">
               <DollarSign size={24} />
            </div>
         </div>
      </div>

      {/* Income Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/20">
            <h3 className="font-bold text-gray-800">Historial de Ingresos</h3>
            <button className="p-2 hover:bg-white rounded-xl text-gray-400 border border-transparent hover:border-gray-100 transition-all">
               <Filter size={18} />
            </button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
               <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                     <th className="px-6 py-4">Fecha</th>
                     <th className="px-6 py-4">Origen / Pagador</th>
                     <th className="px-6 py-4 text-center">Categoría</th>
                     <th className="px-6 py-4">Método</th>
                     <th className="px-6 py-4 text-right">Monto</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
                  {[
                     { date: '26 Oct, 2023', source: 'ARS Humano', cat: 'Pago Seguro', method: 'Transferencia', amount: '125,000' },
                     { date: '26 Oct, 2023', source: 'Maria Rodriguez', cat: 'Consulta', method: 'Efectivo', amount: '2,500' },
                     { date: '25 Oct, 2023', source: 'Jose Perez', cat: 'Laboratorio', method: 'Tarjeta', amount: '4,500' },
                     { date: '25 Oct, 2023', source: 'Seguros Universal', cat: 'Pago Seguro', method: 'Cheque', amount: '85,000' },
                     { date: '24 Oct, 2023', source: 'Ana Gomez', cat: 'Rayos X', method: 'Efectivo', amount: '1,800' },
                  ].map((inc, idx) => (
                     <tr key={idx} className="hover:bg-blue-50/10 transition-colors">
                        <td className="px-6 py-4 text-gray-400 font-medium">{inc.date}</td>
                        <td className="px-6 py-4 font-bold text-gray-800">{inc.source}</td>
                        <td className="px-6 py-4 text-center">
                           <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-100 uppercase tracking-tighter">
                              {inc.cat}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-medium">{inc.method}</td>
                        <td className="px-6 py-4 font-black text-green-600 text-right text-base">RD$ {inc.amount}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Ingresos;
