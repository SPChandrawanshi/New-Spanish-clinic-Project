import React from 'react';
import { Package, AlertTriangle, Search, Filter, PlusCircle, ArrowUp, ArrowDown, Box, ClipboardList } from 'lucide-react';

const Inventario = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold">Gestión de Inventario</h1>
           <p className="text-gray-500 text-sm">Seguimiento de insumos médicos, niveles de stock y consumo diario.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
            <PlusCircle size={18} />
            Agregar Artículo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Artículos Totales</p>
               <Box size={16} className="text-blue-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-800">1,240</h3>
         </div>
         <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Valorización Total</p>
               <Package size={16} className="text-green-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-800">RD$ 2.5M</h3>
         </div>
         <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 border-l-4 border-l-red-500 group hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock Crítico</p>
                  <h3 className="text-2xl font-black text-red-600 mt-1">12 Items</h3>
               </div>
               <AlertTriangle size={20} className="text-red-500 group-hover:scale-110 transition-transform" />
            </div>
         </div>
         <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Agotados</p>
               <ClipboardList size={16} className="text-gray-400" />
            </div>
            <h3 className="text-2xl font-black text-gray-400">3 Items</h3>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/20">
            <div className="relative flex-1 max-w-md">
               <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
               <input type="text" placeholder="Buscar por nombre o SKU..." className="w-full pl-11 pr-4 py-2.5 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all bg-white" />
            </div>
            <div className="flex gap-2">
               <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-white hover:border-gray-200 transition-all shadow-sm">
                  <Filter size={16} />
                  Filtrar Categoría
               </button>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
               <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                     <th className="px-6 py-4">Nombre / SKU</th>
                     <th className="px-6 py-4 text-center">Categoría</th>
                     <th className="px-6 py-4">Nivel Stock</th>
                     <th className="px-6 py-4">Costo Unit.</th>
                     <th className="px-6 py-4">Valor Total</th>
                     <th className="px-6 py-4 text-center">Estado</th>
                     <th className="px-6 py-4 text-right">Acciones</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
                  {[
                     { name: 'Guantes Quirúrgicos (Caja)', sku: 'SKU-0012', cat: 'Consumibles', stock: 150, min: 50, cost: '350', val: '52,500', status: 'En Existencia' },
                     { name: 'Película Rayos X 14x17', sku: 'SKU-5521', cat: 'Radiología', stock: 12, min: 20, cost: '1,200', val: '14,400', status: 'Stock Bajo' },
                     { name: 'Jeringuillas 5ml', sku: 'SKU-1123', cat: 'Consumibles', stock: 500, min: 100, cost: '15', val: '7,500', status: 'En Existencia' },
                     { name: 'Medio de Contraste 100ml', sku: 'SKU-9921', cat: 'Radiología', stock: 5, min: 10, cost: '2,500', val: '12,500', status: 'Crítico' },
                     { name: 'Papel Impresión A4', sku: 'SKU-OFF-01', cat: 'Oficina', stock: 25, min: 10, cost: '300', val: '7,500', status: 'En Existencia' },
                     { name: 'Desinfectante 1L', sku: 'SKU-CLN-05', cat: 'Limpieza', stock: 0, min: 5, cost: '450', val: '0', status: 'Agotado' },
                  ].map((item, idx) => (
                     <tr key={idx} className="hover:bg-blue-50/10 transition-colors group">
                        <td className="px-6 py-4 font-bold text-gray-800 flex items-center gap-4">
                           <div className="w-10 h-10 bg-gray-50 group-hover:bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm transition-colors">
                              <Package size={18} />
                           </div>
                           <div>
                              <p className="normal-case text-sm font-bold tracking-tight">{item.name}</p>
                              <p className="text-[9px] text-gray-400 font-mono mt-0.5">{item.sku}</p>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                           <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-[9px] font-bold">{item.cat}</span>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-2">
                              <span className="font-black text-gray-800">{item.stock}</span>
                              <span className="text-[9px] text-gray-400">/ {item.min} min</span>
                           </div>
                           <div className="w-28 h-1.5 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                              <div 
                                 className={`h-full rounded-full transition-all duration-500 ${
                                    item.stock === 0 ? 'bg-gray-300 w-0' :
                                    item.stock < item.min ? 'bg-red-500' : 'bg-green-500'
                                 }`} 
                                 style={{ width: `${Math.min((item.stock / (item.min * 2)) * 100, 100)}%` }}
                              ></div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500">RD$ {item.cost}</td>
                        <td className="px-6 py-4 font-black text-gray-800 text-base tracking-tighter">RD$ {item.val}</td>
                        <td className="px-6 py-4">
                           <div className="flex justify-center">
                              <span className={`px-3 py-1 rounded-full text-[9px] font-bold border uppercase tracking-widest ${
                                 item.status === 'En Existencia' ? 'bg-green-50 text-green-700 border-green-100' :
                                 item.status === 'Stock Bajo' || item.status === 'Crítico' ? 'bg-red-50 text-red-700 border-red-100' :
                                 'bg-gray-100 text-gray-600 border-gray-200'
                              }`}>
                                 {item.status}
                              </span>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-blue-600 hover:text-blue-700 border border-blue-100 hover:border-blue-200 px-3 py-1.5 rounded-xl text-[10px] font-black transition-all bg-white shadow-sm">REPONER</button>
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

export default Inventario;
