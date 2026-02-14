import React from 'react';
import { Monitor, Armchair, HardDrive, Printer, MoreHorizontal, PlusCircle } from 'lucide-react';

const Activos = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Fixed Assets</h1>
           <p className="text-gray-500 text-sm">Registry of equipment, furniture, and facility assets.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium flex items-center gap-2">
            <PlusCircle size={16} />
            Register Asset
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
               <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                  <tr>
                     <th className="px-6 py-4 font-medium">Asset Name</th>
                     <th className="px-6 py-4 font-medium">Category</th>
                     <th className="px-6 py-4 font-medium">Purchase Date</th>
                     <th className="px-6 py-4 font-medium">Original Value</th>
                     <th className="px-6 py-4 font-medium">Current Value</th>
                     <th className="px-6 py-4 font-medium">Location</th>
                     <th className="px-6 py-4 font-medium text-right">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {[
                     { name: 'MRI Scanner Model X', cat: 'Medical Equipment', icon: Monitor, date: 'Jan 15, 2021', orig: '15,000,000', curr: '12,500,000', loc: 'Room 101' },
                     { name: 'Waiting Room Sofa Set', cat: 'Furniture', icon: Armchair, date: 'Mar 10, 2022', orig: '150,000', curr: '120,000', loc: 'Reception' },
                     { name: 'Dell PowerEdge Server', cat: 'IT Infrastructure', icon: HardDrive, date: 'Jun 05, 2023', orig: '450,000', curr: '410,000', loc: 'Server Room' },
                     { name: 'Ultrasound Machine', cat: 'Medical Equipment', icon: Monitor, date: 'Feb 20, 2022', orig: '2,500,000', curr: '1,800,000', loc: 'Room 204' },
                     { name: 'Office Printers (x5)', cat: 'IT Peripheral', icon: Printer, date: 'Nov 12, 2022', orig: '85,000', curr: '65,000', loc: 'Admin Office' },
                  ].map((asset, idx) => (
                     <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-800 flex items-center gap-3">
                           <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-600">
                              <asset.icon size={16} />
                           </div>
                           {asset.name}
                        </td>
                        <td className="px-6 py-4 text-gray-500">{asset.cat}</td>
                        <td className="px-6 py-4 text-gray-500">{asset.date}</td>
                        <td className="px-6 py-4 text-gray-500">RD$ {asset.orig}</td>
                        <td className="px-6 py-4 font-bold text-gray-800">RD$ {asset.curr}</td>
                        <td className="px-6 py-4 text-gray-500">{asset.loc}</td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-gray-400 hover:bg-gray-100 p-1.5 rounded">
                              <MoreHorizontal size={16} />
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

export default Activos;
