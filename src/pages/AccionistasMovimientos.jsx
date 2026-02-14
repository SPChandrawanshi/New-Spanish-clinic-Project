import React from 'react';
import { History, ArrowUpRight, ArrowDownLeft, Filter, Download, Search, FileDown, MoreHorizontal, Info } from 'lucide-react';

const AccionistasMovimientos = () => {
  const movimientos = [
    { id: 1, type: 'Aporte', desc: 'Aporte de Capital Efectivo', amount: '+2,000,000', partner: 'Dr. Roberto Ramirez', date: '15 Feb, 2026', ref: 'CAP-001' },
    { id: 2, type: 'Retiro', desc: 'Pago de Dividendos 2025', amount: '-120,000', partner: 'Dra. Laura Diaz', date: '12 Feb, 2026', ref: 'DIV-092' },
    { id: 3, type: 'Transferencia', desc: 'Cesión de Acciones (Ramirez -> Mendez)', amount: '500,000', partner: 'Varios', date: '10 Feb, 2026', ref: 'LEG-441' },
    { id: 4, type: 'Crédito', desc: 'Reembolso por Compra de Equipo', amount: '+45,000', partner: 'Dr. Pedro Mendez', date: '08 Feb, 2026', ref: 'REB-112' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Movimientos de Patrimonio</h1>
          <p className="text-gray-500 text-sm">Historial de transacciones bancarias, retiros y cambios en la composición de capital.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white text-gray-600 border border-gray-200 px-5 py-2.5 rounded-full hover:bg-gray-50 text-sm font-bold flex items-center gap-2 transition-all shadow-sm">
            <FileDown size={18} />
            Conciliar Capital
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Filtrar por movimiento o referencia..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white shadow-sm" />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Filter size={16} /> Filtrar
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Download size={16} /> Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5 text-center">Tipo</th>
                <th className="px-6 py-5">Descripción del Movimiento</th>
                <th className="px-6 py-5">Socio Involucrado</th>
                <th className="px-6 py-5 text-center">Monto (RD$)</th>
                <th className="px-6 py-5">Fecha / Ref.</th>
                <th className="px-6 py-5 text-right">Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {movimientos.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/10 transition-all group">
                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                       <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm ${
                         item.amount.startsWith('+') ? 'bg-green-50 text-green-600' : 
                         item.amount.startsWith('-') ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                       }`}>
                         {item.amount.startsWith('+') ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                       <span className="normal-case text-sm font-bold text-gray-800 tracking-tight">{item.desc}</span>
                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{item.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-gray-500 font-bold normal-case text-sm">{item.partner}</td>
                  <td className={`px-6 py-5 text-center text-base font-black ${
                    item.amount.startsWith('+') ? 'text-green-600' : 
                    item.amount.startsWith('-') ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {item.amount}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1 tracking-normal">
                       <span className="text-gray-700 font-bold">{item.date}</span>
                       <span className="text-[9px] font-mono text-gray-400 tracking-widest">{item.ref}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-blue-600 p-2 rounded-xl transition-all">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="p-6 bg-gray-50/50 flex items-center gap-3 border-t border-gray-100">
             <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                <Info size={16} />
             </div>
             <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Mostrando los últimos 25 movimientos de patrimonio auditados.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccionistasMovimientos;
