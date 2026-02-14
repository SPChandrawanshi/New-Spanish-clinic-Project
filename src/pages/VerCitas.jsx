import React, { useState } from 'react';
import { Search, Filter, Download, RefreshCw, Plus, Mail, Phone } from 'lucide-react';

const appointmentsData = [
  { id: 1, name: 'Cara Stevens', doctor: 'Dr. Rajesh', gender: 'Femenino', date: '11/18/2026', time: '09:00', mobile: '1234567890', email: 'cara.stevens@email.com', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { id: 2, name: 'John Doe', doctor: 'Dr. Sarah Smith', gender: 'Masculino', date: '11/22/2026', time: '11:30', mobile: '9876543210', email: 'john.doe@email.com', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: 3, name: 'Alice Johnson', doctor: 'Dr. Jay Soni', gender: 'Femenino', date: '11/14/2026', time: '09:45', mobile: '2345678901', email: 'alice.j@email.com', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { id: 4, name: 'Bob Brown', doctor: 'Dr. Pooja Patel', gender: 'Masculino', date: '11/19/2026', time: '13:15', mobile: '3456789012', email: 'bob.brown@email.com', avatar: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { id: 5, name: 'Sara Lee', doctor: 'Dr. Jayesh Shah', gender: 'Femenino', date: '11/21/2026', time: '10:30', mobile: '4567890123', email: 'sara.lee@email.com', avatar: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { id: 6, name: 'Tom Harris', doctor: 'Dr. Sarah Smith', gender: 'Masculino', date: '11/13/2026', time: '14:15', mobile: '5678901234', email: 'tom.harris@email.com', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
];

const VerCitas = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 p-2">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="text-gray-800 font-semibold">Ver Citas</span>
        <span>{'>'}</span>
        <span>Cita</span>
        <span>{'>'}</span>
        <span>Ver</span>
      </div>

      {/* Header with Actions */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">Citas</h2>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter size={18} className="text-gray-600" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Plus size={18} className="text-green-600" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw size={18} className="text-blue-600" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download size={18} className="text-purple-600" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                </th>
                <th className="px-6 py-4 font-bold text-gray-700">Nombre</th>
                <th className="px-6 py-4 font-bold text-gray-700">Doctor</th>
                <th className="px-6 py-4 font-bold text-gray-700">Género</th>
                <th className="px-6 py-4 font-bold text-gray-700">Fecha</th>
                <th className="px-6 py-4 font-bold text-gray-700">Hora</th>
                <th className="px-6 py-4 font-bold text-gray-700">Móvil</th>
                <th className="px-6 py-4 font-bold text-gray-700">Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {appointmentsData.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={appointment.avatar}
                        alt={appointment.name}
                        className="w-9 h-9 rounded-full object-cover border border-gray-200"
                      />
                      <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                        {appointment.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-blue-600 font-medium">{appointment.doctor}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                      appointment.gender === 'Femenino' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {appointment.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{appointment.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                      <span className="font-medium">{appointment.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={14} className="text-green-600" />
                      <span>{appointment.mobile}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail size={14} className="text-red-600" />
                      <span className="truncate max-w-[150px]">{appointment.email}</span>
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

export default VerCitas;
