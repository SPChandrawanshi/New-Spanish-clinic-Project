import React from 'react';
import { Filter, Download, MoreHorizontal } from 'lucide-react';

const Facturacion = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Facturación</h1>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium">
                        <Download size={16} />
                        Export
                    </button>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium">
                        + New Invoice
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center">
                 <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <Filter size={16} />
                    <span>Filters:</span>
                 </div>
                 <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Status: All</option>
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Overdue</option>
                 </select>
                 <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>ARS: All</option>
                    <option>Humano</option>
                    <option>Senasa</option>
                 </select>
                 <input type="date" className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>

            {/* Invoice Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-medium">Invoice ID</th>
                                <th className="px-6 py-4 font-medium">Patient</th>
                                <th className="px-6 py-4 font-medium">Doctor</th>
                                <th className="px-6 py-4 font-medium">ARS / Insurance</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[
                                { id: '1023', patient: 'Maria Rodriguez', doctor: 'Dr. Ramirez', ars: 'Humano', date: 'Oct 25, 2023', amount: '2,500', status: 'Paid', statusColor: 'green' },
                                { id: '1024', patient: 'Jose Perez', doctor: 'Dra. Diaz', ars: 'Senasa', date: 'Oct 25, 2023', amount: '1,800', status: 'Pending', statusColor: 'amber' },
                                { id: '1025', patient: 'Ana Gomez', doctor: 'Dr. Mendez', ars: 'Mapfre', date: 'Oct 24, 2023', amount: '4,200', status: 'Overdue', statusColor: 'red' },
                                { id: '1026', patient: 'Luis Martinez', doctor: 'Dr. Ramirez', ars: 'Universal', date: 'Oct 24, 2023', amount: '3,100', status: 'Paid', statusColor: 'green' },
                                { id: '1027', patient: 'Carlos Sanchez', doctor: 'Dra. Diaz', ars: 'None', date: 'Oct 23, 2023', amount: '1,500', status: 'Cancelled', statusColor: 'gray' },
                            ].map((inv) => (
                                <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">#INV-{inv.id}</td>
                                    <td className="px-6 py-4 text-gray-600 font-medium">{inv.patient}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.doctor}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.ars}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.date}</td>
                                    <td className="px-6 py-4 font-medium text-gray-800">RD$ {inv.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                                            ${inv.statusColor === 'green' ? 'bg-green-50 text-green-700 border-green-100' : ''}
                                            ${inv.statusColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' : ''}
                                            ${inv.statusColor === 'red' ? 'bg-red-50 text-red-700 border-red-100' : ''}
                                            ${inv.statusColor === 'gray' ? 'bg-gray-100 text-gray-600 border-gray-200' : ''}
                                        `}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-1 hover:bg-gray-200 rounded text-gray-500">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-sm text-gray-500">
                    <span>Showing 5 of 128 entries</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded bg-white hover:bg-gray-100 disabled:opacity-50">Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded bg-white hover:bg-gray-100">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Facturacion;
