import React from 'react';
import { Search, Download, Filter, User, Calendar, CreditCard, ChevronRight } from 'lucide-react';

const ReporteCxC = () => {
  const cxc = [
    { id: 1, client: 'Juan Perez', amount: '12,500', days: 15, insurance: 'ARS Humano', status: 'Corriente' },
    { id: 2, client: 'Maria Garcia', amount: '8,200', days: 32, insurance: 'Privado', status: 'Vencido' },
    { id: 3, client: 'Clinica San Lucas', amount: '145,000', days: 10, insurance: 'Universal', status: 'Corriente' },
    { id: 4, client: 'Pedro Sanchez', amount: '3,400', days: 45, insurance: 'Senasa', status: 'Vencido' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Cuentas por Cobrar (CxC)</h1>
          <p className="text-gray-500 text-sm">Listado detallado de saldos pendientes de cobro por clientes y seguros.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Download size={18} /> Exportar Listado
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 font-bold">
           <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Total por Cobrar</p>
           <h3 className="text-xl">RD$ 1,245,000</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 font-bold border-l-4 border-l-green-500">
           <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Corriente (0-30 d)</p>
           <h3 className="text-xl">RD$ 850,000</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 font-bold border-l-4 border-l-orange-500">
           <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Vencido (31-60 d)</p>
           <h3 className="text-xl">RD$ 245,000</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 font-bold border-l-4 border-l-red-500">
           <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Crítico (+60 d)</p>
           <h3 className="text-xl">RD$ 150,000</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por cliente o ARS..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
            <Filter size={16} /> Antigüedad
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Cliente / Paciente</th>
                <th className="px-6 py-5">Seguro (ARS)</th>
                <th className="px-6 py-5">Días Vencimiento</th>
                <th className="px-6 py-5 text-center">Monto Pendiente</th>
                <th className="px-6 py-5 text-right">Estatus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black">
              {cxc.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/10 transition-colors group cursor-pointer">
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-white shadow-sm transition-all border border-gray-50">
                      <User size={14} />
                    </div>
                    <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{item.client}</span>
                  </td>
                  <td className="px-6 py-5 text-gray-500 font-bold normal-case text-sm">{item.insurance}</td>
                  <td className="px-6 py-5 text-gray-400 font-bold tracking-tighter text-sm">
                    <span className={item.days > 30 ? 'text-orange-600' : 'text-gray-400'}>{item.days} DÍAS</span>
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-black text-gray-800">RD$ {item.amount}</td>
                  <td className="px-6 py-5 text-right">
                    <span className={`px-2 py-1 rounded-md border text-[8px] font-bold tracking-widest ${
                      item.status === 'Vencido' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-green-50 text-green-600 border-green-100'
                    }`}>
                      {item.status.toUpperCase()}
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
};

export default ReporteCxC;
