import React from 'react';
import { TrendingDown, PlusCircle, Filter, Download, ArrowDownRight, PieChart, Briefcase, Users } from 'lucide-react';

const Gastos = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold">Gestión de Gastos</h1>
           <p className="text-gray-500 text-sm">Seguimiento de costos operativos y gastos por categoría.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl hover:bg-gray-50 text-sm font-bold flex items-center gap-2 transition-all shadow-sm">
              <Download size={18} />
              Exportar
           </button>
           <button className="bg-red-600 text-white px-5 py-2.5 rounded-full hover:bg-red-700 shadow-lg shadow-red-200 text-sm font-bold flex items-center gap-2 transition-all">
              <PlusCircle size={18} />
              Nuevo Gasto
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* KPI Cards */}
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Gastos Totales (Mes)</p>
               <h3 className="text-2xl font-black text-gray-800 mt-1">RD$ 120,500</h3>
            </div>
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl shadow-sm">
               <TrendingDown size={24} />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Operativos</p>
               <h3 className="text-2xl font-black text-orange-600 mt-1">RD$ 85,000</h3>
            </div>
            <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl shadow-sm">
               <Briefcase size={24} />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nómina / RRHH</p>
               <h3 className="text-2xl font-black text-purple-600 mt-1">RD$ 35,500</h3>
            </div>
            <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl shadow-sm">
               <Users size={24} />
            </div>
         </div>
      </div>

      {/* Expense Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/20">
            <h3 className="font-bold text-gray-800">Historial de Gastos</h3>
            <button className="p-2 hover:bg-white rounded-xl text-gray-400 border border-transparent hover:border-gray-100 transition-all">
               <Filter size={18} />
            </button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
               <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                     <th className="px-6 py-4">Fecha</th>
                     <th className="px-6 py-4">Beneficiario</th>
                     <th className="px-6 py-4 text-center">Categoría</th>
                     <th className="px-6 py-4 text-center">Referencia</th>
                     <th className="px-6 py-4 text-right">Monto</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
                  {[
                     { date: '26 Oct, 2023', ben: 'MedSupply Corp', cat: 'Insumos', ref: '#INV-9921', amount: '45,000' },
                     { date: '25 Oct, 2023', ben: 'ElectroPower', cat: 'Servicios', ref: '#BILL-Oct', amount: '25,000' },
                     { date: '24 Oct, 2023', ben: 'Personal Limpieza', cat: 'Servicios', ref: '#PAY-221', amount: '12,000' },
                     { date: '23 Oct, 2023', ben: 'OfficeDepot', cat: 'Material Oficina', ref: '#RCPT-882', amount: '3,500' },
                     { date: '22 Oct, 2023', ben: 'TechSupport Inc', cat: 'Mant. IT', ref: '#INV-882', amount: '15,000' },
                  ].map((exp, idx) => (
                     <tr key={idx} className="hover:bg-red-50/10 transition-colors">
                        <td className="px-6 py-4 text-gray-400 font-medium">{exp.date}</td>
                        <td className="px-6 py-4 font-bold text-gray-800">{exp.ben}</td>
                        <td className="px-6 py-4 text-center">
                           <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-[10px] font-bold border border-red-100 uppercase tracking-tighter">
                              {exp.cat}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-gray-400">{exp.ref}</td>
                        <td className="px-6 py-4 font-black text-gray-900 text-right text-base">RD$ {exp.amount}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Gastos;
