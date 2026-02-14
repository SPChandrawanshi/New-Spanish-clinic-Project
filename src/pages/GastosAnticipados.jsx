import React from 'react';
import { Calendar, DollarSign, ArrowUpRight, Clock, ShieldCheck, Download, Filter, PlusCircle, Search } from 'lucide-react';

const GastosAnticipados = () => {
  const data = [
    { id: 1, name: 'Seguro Médico Anual Sura', total: '120,000', amortized: '40,000', pending: '80,000', period: '12 Meses', start: '01 Ene, 2026', end: '31 Dic, 2026', status: 'Activo' },
    { id: 2, name: 'Mantenimiento Preventivo Tomógrafo', total: '250,000', amortized: '125,000', pending: '125,000', period: '6 Meses', start: '01 Feb, 2026', end: '31 Jul, 2026', status: 'Activo' },
    { id: 3, name: 'Licencia Software Diagnóstico', total: '45,000', amortized: '45,000', pending: '0', period: '12 Meses', start: '01 Nov, 2025', end: '31 Oct, 2026', status: 'Completado' },
    { id: 4, name: 'Seguro Contra Incendios Local', total: '85,000', amortized: '10,000', pending: '75,000', period: '12 Meses', start: '01 Feb, 2026', end: '31 Ene, 2027', status: 'Activo' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gastos Anticipados y Amortizaciones</h1>
          <p className="text-gray-500 text-sm">Control de pagos anticipados y su amortización mensual programada.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <PlusCircle size={18} />
          Nuevo Gasto Anticipado
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Anticipado</p>
            <h3 className="text-2xl font-black">RD$ 500,000</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
            <ArrowUpRight size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Amortizado</p>
            <h3 className="text-2xl font-black">RD$ 220,000</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pendiente por Aplicar</p>
            <h3 className="text-2xl font-black">RD$ 280,000</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/20">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar concepto o contrato..." className="w-full pl-11 pr-4 py-2.5 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white" />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-white hover:border-gray-200 transition-all shadow-sm">
              <Filter size={16} />
              Filtrar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-white hover:border-gray-200 transition-all shadow-sm">
              <Download size={16} />
              Exportar
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Concepto del Gasto</th>
                <th className="px-6 py-5">Valor Total</th>
                <th className="px-6 py-5">Amortizado</th>
                <th className="px-6 py-5">Permanente</th>
                <th className="px-6 py-5">Periodo</th>
                <th className="px-6 py-5">Fin Vigencia</th>
                <th className="px-6 py-5 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-4 font-bold text-gray-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-blue-600 shadow-sm transition-all border border-gray-100">
                        <ShieldCheck size={16} />
                      </div>
                      <span className="normal-case text-sm leading-tight">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">RD$ {item.total}</td>
                  <td className="px-6 py-4 text-green-600">RD$ {item.amortized}</td>
                  <td className="px-6 py-4 text-orange-600">RD$ {item.pending}</td>
                  <td className="px-6 py-4 text-gray-400">{item.period}</td>
                  <td className="px-6 py-4 text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-gray-300" />
                      {item.end}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1 rounded-full border text-[9px] font-bold tracking-wider ${
                        item.status === 'Activo' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'
                      }`}>
                        {item.status}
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

export default GastosAnticipados;
