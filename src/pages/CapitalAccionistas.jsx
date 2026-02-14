import React from 'react';
import { Users, Landmark, TrendingUp, PieChart, PlusCircle, Download, Search, UserCheck } from 'lucide-react';

const CapitalAccionistas = () => {
  const accionistas = [
    { id: 1, name: 'Dr. John Doe', shares: '40', value: '4,000,000', lastDiv: '120,000', role: 'Socio Fundador', since: '2015' },
    { id: 2, name: 'Dra. Sarah Smith', shares: '30', value: '3,000,000', lastDiv: '90,000', role: 'Socio Principal', since: '2018' },
    { id: 3, name: 'Inversiones Médicas Global', shares: '20', value: '2,000,000', lastDiv: '60,000', role: 'Socio Inversionista', since: '2020' },
    { id: 4, name: 'Dr. Jay Soni', shares: '10', value: '1,000,000', lastDiv: '30,000', role: 'Socio Junior', since: '2022' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Capital y Accionistas</h1>
          <p className="text-gray-500 text-sm">Control patrimonial, distribución de acciones y registro de dividendos.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <PlusCircle size={18} />
          Registrar Transacción de Capital
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Capital Social Total</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black">RD$ 10.0M</span>
            <TrendingUp size={16} className="text-green-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Accionistas</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black">04</span>
            <Users size={16} className="text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dividendos Repartidos (2025)</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black">RD$ 1.5M</span>
            <Landmark size={16} className="text-orange-500" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Valor por Acción (Nominal)</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black">RD$ 100k</span>
            <PieChart size={16} className="text-purple-500" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar accionista..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-white transition-all shadow-sm">
            <Download size={16} />
            Informe Patrimonial
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Nombre / Razón Social</th>
                <th className="px-6 py-5">Rol / Categoría</th>
                <th className="px-6 py-5 text-center">% Acciones</th>
                <th className="px-6 py-5">Valor Nominal</th>
                <th className="px-6 py-5">Último Dividendo</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {accionistas.map((acc) => (
                <tr key={acc.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-50 group-hover:bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm transition-all border border-blue-50">
                        <UserCheck size={18} />
                      </div>
                      <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{acc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-[9px] font-bold">{acc.role}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                       <span className="text-sm font-black text-blue-600">{acc.shares}%</span>
                       <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${acc.shares}%` }}></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-gray-800 text-base">RD$ {acc.value}</td>
                  <td className="px-6 py-5 text-green-600 text-sm">RD$ {acc.lastDiv}</td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-blue-600 hover:text-blue-700 font-black text-[9px] border border-blue-100 px-3 py-1.5 rounded-xl hover:bg-white transition-all">CERTIFICADO</button>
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

export default CapitalAccionistas;
