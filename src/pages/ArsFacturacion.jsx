import React from 'react';
import { Search, Filter, FileText, CheckCircle, Clock, AlertTriangle, Download } from 'lucide-react';

const ArsFacturacion = () => {
  const bills = [
    { ncf: 'B15000001', ars: 'ARS Humano', date: '12 Feb 2026', patient: 'Pedro Martinez', amount: 5200, tax: 936, total: 6136, status: 'Auditada', color: 'blue' },
    { ncf: 'B15000002', ars: 'Seguros Universal', date: '11 Feb 2026', patient: 'Maria Garcia', amount: 12000, tax: 2160, total: 14160, status: 'Pagada', color: 'green' },
    { ncf: 'B15000003', ars: 'Senasa Contributivo', date: '10 Feb 2026', patient: 'Jose Rodriguez', amount: 3500, tax: 630, total: 4130, status: 'Enviada', color: 'amber' },
    { ncf: 'B15000004', ars: 'ARS Humano', date: '09 Feb 2026', patient: 'Ana Lopez', amount: 850, tax: 0, total: 850, status: 'Rechazada', color: 'red' },
    { ncf: 'B15000005', ars: 'Mapfre Salud', date: '08 Feb 2026', patient: 'Lucia Diaz', amount: 25000, tax: 4500, total: 29500, status: 'Pagada', color: 'green' },
    { ncf: 'B15000006', ars: 'ARS Palic', date: '07 Feb 2026', patient: 'Carlos Ruiz', amount: 1500, tax: 270, total: 1770, status: 'Auditada', color: 'blue' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold italic">Facturación por ARS</h1>
          <p className="text-sm text-gray-500">Listado consolidado de comprobantes fiscales generados a aseguradoras.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2">
              <Download size={18} /> Generar Archivo 606/607
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
               <Clock size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Enviadas</p>
               <h3 className="text-xl font-black">28</h3>
            </div>
         </div>
         <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
               <FileText size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Auditadas</p>
               <h3 className="text-xl font-black">15</h3>
            </div>
         </div>
         <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center font-bold">
               <CheckCircle size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pagadas</p>
               <h3 className="text-xl font-black">102</h3>
            </div>
         </div>
         <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
               <AlertTriangle size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rechazadas</p>
               <h3 className="text-xl font-black">4</h3>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/20">
           <div className="relative flex-1 w-full max-w-md">
             <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
             <input type="text" placeholder="Buscar por NCF o Paciente..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
           </div>
           <div className="flex gap-2 w-full md:w-auto">
              <select className="flex-1 md:flex-none px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                 <option>Todas las ARS</option>
                 <option>Humano</option>
                 <option>Universal</option>
                 <option>Senasa</option>
              </select>
              <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                 <Filter size={18} className="text-gray-500" />
              </button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 font-bold border-b border-gray-100 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-4">NCF</th>
                <th className="px-6 py-4">ARS / Seguro</th>
                <th className="px-6 py-4">F. Emisión</th>
                <th className="px-6 py-4">Paciente</th>
                <th className="px-4 py-4 text-right">Monto</th>
                <th className="px-4 py-4 text-right">ITBIS</th>
                <th className="px-6 py-4 text-right">Total RD$</th>
                <th className="px-6 py-4 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bills.map((bill, idx) => (
                <tr key={idx} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-6 py-4 font-black text-gray-800 group-hover:text-blue-600 cursor-pointer">{bill.ncf}</td>
                  <td className="px-6 py-4 font-bold text-gray-600">{bill.ars}</td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{bill.date}</td>
                  <td className="px-6 py-4 font-bold text-gray-700">{bill.patient}</td>
                  <td className="px-4 py-4 text-right font-medium text-gray-600">{bill.amount.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right font-medium text-gray-400">{bill.tax.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-black text-gray-900">{bill.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                     <div className="flex justify-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                           bill.color === 'green' ? 'bg-green-50 text-green-700 border-green-100' :
                           bill.color === 'blue' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                           bill.color === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                           'bg-red-50 text-red-700 border-red-100'
                        }`}>
                           {bill.status}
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

export default ArsFacturacion;
