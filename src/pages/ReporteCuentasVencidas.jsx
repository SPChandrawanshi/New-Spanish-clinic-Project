import React from 'react';
import { AlertCircle, Calendar, Download, Search, User, Phone, Mail, Clock } from 'lucide-react';

const ReporteCuentasVencidas = () => {
  const vencidas = [
    { id: 1, name: 'Pedro Sanchez', amount: '3,400', days: 45, phone: '809-555-1122', email: 'p.sanchez@mail.com', ncf: 'B0100000045' },
    { id: 2, name: 'Maria Garcia', amount: '8,200', days: 62, phone: '829-555-3344', email: 'm.garcia@mail.com', ncf: 'B0100000088' },
    { id: 3, name: 'Jose Ramon', amount: '15,000', days: 95, phone: '809-555-9988', email: 'j.ramon@mail.com', ncf: 'B0100000102' },
    { id: 4, name: 'Ana Lopez', amount: '22,500', days: 32, phone: '829-555-5566', email: 'a.lopez@mail.com', ncf: 'B0100000125' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Cuentas Vencidas (Mora)</h1>
          <p className="text-gray-500 text-sm">Seguimiento crítico de facturas con más de 30 días de vencimiento.</p>
        </div>
        <button className="bg-red-600 text-white px-6 py-2.5 rounded-full hover:bg-red-700 shadow-lg shadow-red-200 text-sm font-bold flex items-center gap-2 transition-all">
          <AlertCircle size={18} /> Iniciar Cobro Compulsivo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-bold text-white">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-3xl shadow-lg flex justify-between items-center overflow-hidden relative">
           <div className="relative z-10">
              <p className="text-xs opacity-90 uppercase tracking-widest mb-1">Total en Mora</p>
              <h3 className="text-4xl font-black italic">RD$ 395,000</h3>
           </div>
           <Clock size={80} className="absolute -right-5 -bottom-5 opacity-20 rotate-12" />
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-black p-8 rounded-3xl shadow-lg flex justify-between items-center overflow-hidden relative">
           <div className="relative z-10">
              <p className="text-xs opacity-90 uppercase tracking-widest mb-1">Casos Críticos (+90 d)</p>
              <h3 className="text-4xl font-black text-red-500 italic">RD$ 15,000</h3>
           </div>
           <AlertCircle size={80} className="absolute -right-5 -bottom-5 opacity-20 rotate-12" />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por cliente o NCF..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-red-100 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
            <Download size={16} /> Listado de Cobros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5 border-l-4 border-l-transparent">Deudor / Contacto</th>
                <th className="px-6 py-5">NCF / Factura</th>
                <th className="px-6 py-5 text-center">Días de Retraso</th>
                <th className="px-6 py-5 text-center">Monto en Mora</th>
                <th className="px-6 py-5 text-right">Contacto Rápido</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {vencidas.map((item) => (
                <tr key={item.id} className="hover:bg-red-50/10 transition-colors group">
                  <td className={`px-6 py-5 border-l-4 ${item.days > 90 ? 'border-l-red-600' : 'border-l-orange-500'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-white transition-all shadow-sm">
                        <User size={18} />
                      </div>
                      <div>
                         <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{item.name}</span>
                         <div className="flex items-center gap-2 text-[9px] text-gray-400 font-bold uppercase mt-0.5 tracking-tight group-hover:text-red-500">
                            <span>{item.email}</span>
                         </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-mono text-gray-500 text-sm">{item.ncf}</td>
                  <td className="px-6 py-5 text-center">
                    <span className={`text-sm font-black italic ${item.days > 60 ? 'text-red-600' : 'text-orange-600'}`}>
                       {item.days} DÍAS
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center text-base font-black text-gray-800">RD$ {item.amount}</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2">
                       <button className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                          <Phone size={16} />
                       </button>
                       <button className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm">
                          <Mail size={16} />
                       </button>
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

export default ReporteCuentasVencidas;
