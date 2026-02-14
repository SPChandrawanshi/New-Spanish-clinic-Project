import React from 'react';
import { Search, Filter, Wallet, ArrowDownCircle, CheckCircle, Clock, Download } from 'lucide-react';

const ArsPagos = () => {
  const payments = [
    { id: 'PAY-1001', ars: 'ARS Humano', method: 'Transferencia', ref: 'BN-88221', date: '12 Feb 2026', amount: 324600, status: 'Confirmado', color: 'green' },
    { id: 'PAY-1002', ars: 'Seguros Universal', method: 'Cheque', ref: 'CH-1150', date: '11 Feb 2026', amount: 228000, status: 'En Tránsito', color: 'amber' },
    { id: 'PAY-1003', ars: 'Senasa', method: 'Transferencia', ref: 'BN-88245', date: '10 Feb 2026', amount: 132000, status: 'Confirmado', color: 'green' },
    { id: 'PAY-1004', ars: 'Mapfre Salud', method: 'Transferencia', ref: 'BN-88290', date: '09 Feb 2026', amount: 90500, status: 'Conciliado', color: 'blue' },
    { id: 'PAY-1005', ars: 'ARS Palic', method: 'Depósito', ref: 'DP-993', date: '08 Feb 2026', amount: 245000, status: 'Confirmado', color: 'green' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Seguimiento de Pagos ARS</h1>
          <p className="text-sm text-gray-500">Gestión de cobros, recibos de ingresos y conciliación de facturas pagadas.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-green-600 text-white px-5 py-2.5 rounded-full hover:bg-green-700 shadow-lg shadow-green-200 text-sm font-bold flex items-center gap-2">
              <Download size={18} /> Planilla de Pago
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Wallet size={80} className="text-blue-600" />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Recaudado Mes Actual</p>
            <h2 className="text-3xl font-black text-blue-600">RD$ 1.02M</h2>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-500">
               <ArrowDownCircle size={14} /> +8% vs Mes Anterior
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Clock size={80} className="text-amber-600" />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Pagos en Tránsito</p>
            <h2 className="text-3xl font-black text-amber-600">RD$ 450K</h2>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-gray-400">
               5 Pagos Pendientes de Conciliar
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <CheckCircle size={80} className="text-green-600" />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Facturas Conciliadas</p>
            <h2 className="text-3xl font-black text-green-600">1,152</h2>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-500">
               Efectividad de Cobro: 98%
            </div>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/20">
           <div className="relative flex-1 w-full max-w-md">
             <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
             <input type="text" placeholder="Buscar por Referencia o ARS..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
           </div>
           <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter size={18} className="text-gray-500" />
           </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 font-bold border-b border-gray-100 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-4">ID Pago</th>
                <th className="px-6 py-4">ARS / Aseguradora</th>
                <th className="px-6 py-4">Fecha</th>
                <th className="px-6 py-4">Método</th>
                <th className="px-6 py-4">Referencia</th>
                <th className="px-6 py-4 text-right">Monto Cobrado (RD$)</th>
                <th className="px-6 py-4 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {payments.map((pay, idx) => (
                <tr key={idx} className="hover:bg-blue-50/20 transition-all">
                  <td className="px-6 py-4 text-gray-500">{pay.id}</td>
                  <td className="px-6 py-4 text-gray-800 font-black">{pay.ars}</td>
                  <td className="px-6 py-4 text-gray-500">{pay.date}</td>
                  <td className="px-6 py-4 text-gray-500">{pay.method}</td>
                  <td className="px-6 py-4 text-blue-600">{pay.ref}</td>
                  <td className="px-6 py-4 text-right text-gray-900 font-black">{pay.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                     <div className="flex justify-center">
                        <span className={`px-3 py-1 rounded-full border ${
                           pay.color === 'green' ? 'bg-green-50 text-green-700 border-green-100' :
                           pay.color === 'blue' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                           'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                           {pay.status}
                        </span>
                     </div>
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

export default ArsPagos;
