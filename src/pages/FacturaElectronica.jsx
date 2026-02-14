import React from 'react';
import { FileCheck, ShieldCheck, Download, Filter, PlusCircle, Search, RefreshCw, AlertCircle } from 'lucide-react';

const FacturaElectronica = () => {
  const facturas = [
    { id: 1, eNCF: 'E310000000001', client: 'ARS Humano', date: '13 Feb, 2026', total: '125,430', status: 'Emitida', securityCode: '8A9B-2C5E' },
    { id: 2, eNCF: 'E310000000002', client: 'Senasa Contributivo', date: '12 Feb, 2026', total: '45,200', status: 'Aceptada', securityCode: '1F3D-4G7H' },
    { id: 3, eNCF: 'E310000000003', client: 'Universal Seguros', date: '11 Feb, 2026', total: '88,900', status: 'Pendiente', securityCode: '9J0K-1L2M' },
    { id: 4, eNCF: 'E310000000004', client: 'Paciente Privado - Maria R.', date: '10 Feb, 2026', total: '2,500', status: 'Error', securityCode: '5N6P-7Q8R' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Comprobantes Electrónicos (e-NCF)</h1>
          <p className="text-gray-500 text-sm">Gestión de facturación electrónica dominicana integrada con DGII.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white text-gray-600 border border-gray-200 px-5 py-2.5 rounded-full hover:bg-gray-50 text-sm font-bold flex items-center gap-2 transition-all shadow-sm">
            <RefreshCw size={18} />
            Sincronizar DGII
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
            <PlusCircle size={18} />
            Emitir Factura Electrónica
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">E-NCF Disponibles</p>
          <h3 className="text-2xl font-black mt-1">4,592</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 border-l-4 border-l-green-500">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Aceptadas (Mes)</p>
          <h3 className="text-2xl font-black mt-1">128</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 border-l-4 border-l-orange-500">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pendientes</p>
          <h3 className="text-2xl font-black mt-1">12</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 border-l-4 border-l-red-500">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Errores DGII</p>
          <h3 className="text-2xl font-black text-red-600 mt-1">2</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/20">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por e-NCF o Cliente..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white" />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-white transition-all shadow-sm">
              <Filter size={16} />
              Fitrar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">e-NCF / Código Seguridad</th>
                <th className="px-6 py-5">Cliente / Paciente</th>
                <th className="px-6 py-5">Fecha Emisión</th>
                <th className="px-6 py-5">Monto Total</th>
                <th className="px-6 py-5 text-center">Estado DGII</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {facturas.map((fac) => (
                <tr key={fac.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-gray-800 tracking-normal">{fac.eNCF}</span>
                      <span className="text-[9px] font-mono text-gray-400 mt-0.5 tracking-tight group-hover:text-blue-500 transition-colors">{fac.securityCode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-gray-700 normal-case text-sm">{fac.client}</td>
                  <td className="px-6 py-5 text-gray-400 font-bold">{fac.date}</td>
                  <td className="px-6 py-5 text-base font-black text-gray-800">RD$ {fac.total}</td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1.5 rounded-full border text-[9px] font-bold tracking-widest flex items-center gap-1.5 ${
                        fac.status === 'Aceptada' ? 'bg-green-50 text-green-700 border-green-100' :
                        fac.status === 'Error' ? 'bg-red-50 text-red-700 border-red-100' :
                        fac.status === 'Pendiente' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                        'bg-blue-50 text-blue-700 border-blue-100'
                      }`}>
                        {fac.status === 'Aceptada' && <ShieldCheck size={12} />}
                        {fac.status === 'Error' && <AlertCircle size={12} />}
                        {fac.status.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-blue-600 p-2 rounded-xl transition-all">
                      <Download size={18} />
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

export default FacturaElectronica;
