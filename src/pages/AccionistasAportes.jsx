import React from 'react';
import { DollarSign, TrendingUp, Landmark, FileText, Download, Search, PlusCircle, ArrowUpRight } from 'lucide-react';

const AccionistasAportes = () => {
  const aportes = [
    { id: 1, name: 'Dr. Roberto Ramirez', type: 'Efectivo', amount: '2,000,000', stocks: '20', date: '15 Ene, 2015', method: 'Transferencia Banreservas', ref: 'TR-77221' },
    { id: 2, name: 'Dra. Laura Diaz', type: 'Efectivo', amount: '1,500,000', stocks: '15', date: '10 Mar, 2018', method: 'Transferencia Popular', ref: 'TR-88220' },
    { id: 3, name: 'Inversiones Médicas DR', type: 'Inmueble / Local', amount: '5,000,000', stocks: '50', date: '05 Jul, 2020', method: 'Cesión Legal', ref: 'ACT-9900' },
    { id: 4, name: 'Dr. Pedro Mendez', type: 'Efectivo', amount: '1,000,000', stocks: '10', date: '22 Feb, 2022', method: 'Cheque Certificado', ref: 'CH-4451' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Aportes de Capital (Patrimonio)</h1>
          <p className="text-gray-500 text-sm">Registro histórico de inyecciones de capital y asignación de acciones.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <PlusCircle size={18} />
          Registrar Nuevo Aporte
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
            <Landmark size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Capital Social Suscrito</p>
            <h3 className="text-2xl font-black">RD$ 9,500,000</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shadow-sm">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Aportes en Efectivo</p>
            <h3 className="text-2xl font-black">RD$ 4,500,000</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 shadow-sm">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Aportes en Otros Bienes</p>
            <h3 className="text-2xl font-black">RD$ 5,000,000</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por socio o método..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
            <Download size={16} /> Exportar Historial
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Socio Accionista</th>
                <th className="px-6 py-5">Tipo de Aporte</th>
                <th className="px-6 py-5">Monto Aportado</th>
                <th className="px-6 py-5">Acciones Asignadas</th>
                <th className="px-6 py-5">Fecha / Referencia</th>
                <th className="px-6 py-5 text-right">Documento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {aportes.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-blue-600 shadow-sm transition-all border border-gray-100">
                        <ArrowUpRight size={16} />
                      </div>
                      <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-[9px] font-bold border border-blue-100">
                       {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-gray-800 text-base font-black">RD$ {item.amount}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-baseline gap-1">
                       <span className="text-sm font-black text-gray-800">{item.stocks}</span>
                       <span className="text-[9px] text-gray-400 font-bold uppercase">Acciones</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1 tracking-normal">
                       <span className="text-gray-700 font-bold">{item.date}</span>
                       <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">{item.ref} / {item.method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-orange-500 hover:text-orange-600 p-2 rounded-xl transition-all hover:bg-white shadow-sm hover:shadow-md">
                      <FileText size={20} />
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

export default AccionistasAportes;
