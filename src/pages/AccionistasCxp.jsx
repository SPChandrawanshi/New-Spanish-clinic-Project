import React from 'react';
import { CreditCard, BadgeDollarSign, Calendar, Clock, Download, Search, PlusCircle, MoreHorizontal, User } from 'lucide-react';

const AccionistasCxp = () => {
  const deudas = [
    { id: 1, name: 'Dr. Roberto Ramirez', concept: 'Reembolso Gastos Operativos Ene', amount: '45,000', dueDate: '28 Feb, 2026', status: 'Pendiente', priority: 'Media' },
    { id: 2, name: 'Dra. Laura Diaz', concept: 'Dividendos Periodo 2025Q4', amount: '85,000', dueDate: '15 Mar, 2026', status: 'Programado', priority: 'Alta' },
    { id: 3, name: 'Dr. Pedro Mendez', concept: 'Reembolso Viáticos Congreso', amount: '12,500', dueDate: '20 Feb, 2026', status: 'Vencido', priority: 'Crítica' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Cuentas por Pagar (Accionistas)</h1>
          <p className="text-gray-500 text-sm">Registro de saldos adeudados a los socios por reembolsos, dividendos o préstamos.</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 shadow-lg shadow-orange-200 text-sm font-bold flex items-center gap-2 transition-all">
          <PlusCircle size={18} />
          Registrar Nueva Obligación
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 shadow-sm">
            <BadgeDollarSign size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Saldo Total Adeudado</p>
            <h3 className="text-2xl font-black">RD$ 142,500</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 shadow-sm">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Monto Vencido</p>
            <h3 className="text-2xl font-black text-red-600">RD$ 12,500</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Próximos 30 Días</p>
            <h3 className="text-2xl font-black">RD$ 130,000</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por socio o concepto..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
            <Download size={16} /> Descargar Reporte CxP
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Socio Acreedor</th>
                <th className="px-6 py-5">Concepto de Deuda</th>
                <th className="px-6 py-5 text-center">Monto Pendiente</th>
                <th className="px-6 py-5">Fecha Vencimiento</th>
                <th className="px-6 py-5 text-center">Estado / Prioridad</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {deudas.map((item) => (
                <tr key={item.id} className="hover:bg-orange-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gray-50 group-hover:bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm transition-all border border-gray-100">
                        <User size={18} />
                      </div>
                      <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 normal-case text-gray-500 font-bold text-sm">{item.concept}</td>
                  <td className="px-6 py-5 text-center text-base font-black text-gray-800">RD$ {item.amount}</td>
                  <td className="px-6 py-5 text-gray-400 font-bold">
                    <div className="flex items-center gap-1.5">
                       <Calendar size={12} /> {item.dueDate}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className={`px-2 py-1 rounded-md border text-[8px] font-black tracking-widest ${
                        item.status === 'Vencido' ? 'bg-red-50 text-red-600 border-red-100' : 
                        item.status === 'Programado' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-orange-50 text-orange-600 border-orange-100'
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                      <span className={`text-[8px] font-bold uppercase tracking-tighter ${
                        item.priority === 'Crítica' ? 'text-red-500' : 
                        item.priority === 'Alta' ? 'text-orange-500' : 'text-gray-400'
                      }`}>
                        Prioridad {item.priority}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-orange-600 p-2 rounded-xl transition-all">
                      <CreditCard size={20} />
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

export default AccionistasCxp;
