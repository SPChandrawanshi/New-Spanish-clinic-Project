import React from 'react';
import { Search, Filter, Printer, FileText, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const ArsEstados = () => {
  const statements = [
    { ars: 'ARS Humano', balance: 125400, billed: 450000, collected: 324600, pending: 125400, last_payment: '10 Feb 2026' },
    { ars: 'Seguros Universal', balance: 52000, billed: 280000, collected: 228000, pending: 52000, last_payment: '12 Feb 2026' },
    { ars: 'Senasa Contributivo', balance: 18000, billed: 150000, collected: 132000, pending: 18000, last_payment: '05 Feb 2026' },
    { ars: 'Mapfre Salud', balance: 4500, billed: 95000, collected: 90500, pending: 4500, last_payment: '11 Feb 2026' },
    { ars: 'ARS Palic', balance: 75000, billed: 320000, collected: 245000, pending: 75000, last_payment: '01 Feb 2026' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Estados de Cuenta por ARS</h1>
          <p className="text-sm text-gray-500">Resumen financiero consolidado y saldos pendientes por aseguradora.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
              <Printer size={18} /> Imprimir Todo
           </button>
           <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
              <FileText size={18} /> Conciliación Bancaria
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {statements.map((stmt, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
             <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black group-hover:scale-110 transition-transform">
                      {stmt.ars.charAt(0)}
                   </div>
                   <h3 className="font-bold text-lg">{stmt.ars}</h3>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase">RD$</span>
             </div>
             
             <div className="space-y-4">
                <div className="flex justify-between items-end">
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Balance Pendiente</p>
                   <h2 className="text-2xl font-black text-blue-600">RD$ {stmt.balance.toLocaleString()}</h2>
                </div>
                
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-gray-50 font-bold">
                   <div>
                      <p className="text-[10px] text-gray-400 uppercase">Total Facturado</p>
                      <div className="flex items-center gap-1 text-gray-700">
                         <ArrowUpRight size={14} className="text-green-500" />
                         <span>{stmt.billed.toLocaleString()}</span>
                      </div>
                   </div>
                   <div>
                      <p className="text-[10px] text-gray-400 uppercase">Total Cobrado</p>
                      <div className="flex items-center gap-1 text-gray-700">
                         <ArrowDownLeft size={14} className="text-blue-500" />
                         <span>{stmt.collected.toLocaleString()}</span>
                      </div>
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                   <span className="text-[10px] font-bold text-gray-400 uppercase">Último Pago: {stmt.last_payment}</span>
                   <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-tighter">Ver Movimientos</button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArsEstados;
