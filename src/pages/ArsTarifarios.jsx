import React from 'react';
import { Search, Filter, Download, DollarSign, Tag, ClipboardList } from 'lucide-react';

const ArsTarifarios = () => {
  const tarifarios = [
    { code: '90101', service: 'Consulta Médica General', category: 'Consultas', price_private: 2500, price_humano: 1200, price_universal: 1300, price_senasa: 800 },
    { code: '90102', service: 'Consulta Especializada', category: 'Consultas', price_private: 4000, price_humano: 2500, price_universal: 2700, price_senasa: 1500 },
    { code: '81001', service: 'Hemograma Completo', category: 'Laboratorio', price_private: 800, price_humano: 450, price_universal: 500, price_senasa: 350 },
    { code: '71010', service: 'Radiografía de Tórax', category: 'Imagenología', price_private: 1500, price_humano: 900, price_universal: 950, price_senasa: 700 },
    { code: '99213', service: 'Curativa de Herida', category: 'Procedimientos', price_private: 1200, price_humano: 600, price_universal: 650, price_senasa: 500 },
    { code: '10021', service: 'Biopsia por Aspiración', category: 'Cirugía', price_private: 15000, price_humano: 8500, price_universal: 9000, price_senasa: 6000 },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tarifarios por ARS</h1>
          <p className="text-sm text-gray-500">Gestione los códigos de servicio y sus coberturas por cada aseguradora.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-50">
              <Download size={18} /> Exportar
           </button>
           <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2">
              <ClipboardList size={18} /> Actualizar Masivo
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-100">
            <Tag className="mb-2 opacity-80" size={24} />
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Total Códigos</p>
            <h3 className="text-2xl font-black">452</h3>
         </div>
         <div className="bg-green-500 p-5 rounded-2xl text-white shadow-lg shadow-green-100">
            <DollarSign className="mb-2 opacity-80" size={24} />
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Promedio Cobertura</p>
            <h3 className="text-2xl font-black">68.5%</h3>
         </div>
         <div className="bg-purple-600 p-5 rounded-2xl text-white shadow-lg shadow-purple-100">
            <Filter className="mb-2 opacity-80" size={24} />
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">ARS Vinculadas</p>
            <h3 className="text-2xl font-black">12</h3>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/30">
           <div className="relative flex-1 w-full max-w-md">
             <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
             <input type="text" placeholder="Buscar por código o nombre de servicio..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
           </div>
           <select className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option>Todas las Categorías</option>
              <option>Consultas</option>
              <option>Laboratorio</option>
              <option>Imagenología</option>
              <option>Cirugía</option>
           </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 font-bold border-b border-gray-100 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-4">Código</th>
                <th className="px-6 py-4">Servicio / Descripción</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-4 py-4 text-right">Privado (RD$)</th>
                <th className="px-4 py-4 text-right text-blue-600">Humano</th>
                <th className="px-4 py-4 text-right text-amber-600">Universal</th>
                <th className="px-4 py-4 text-right text-green-600">Senasa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {tarifarios.map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-50/20 transition-colors">
                  <td className="px-6 py-4 font-black text-gray-500">{item.code}</td>
                  <td className="px-6 py-4 font-bold text-gray-700">{item.service}</td>
                  <td className="px-6 py-4">
                     <span className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold text-gray-500">{item.category}</span>
                  </td>
                  <td className="px-4 py-4 text-right font-black text-gray-800">{item.price_private.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right font-bold text-blue-600">{item.price_humano.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right font-bold text-amber-600">{item.price_universal.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right font-bold text-green-600">{item.price_senasa.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ArsTarifarios;
