import React, { useState } from 'react';
import { Search, Edit, Trash2, Filter, Download, Plus } from 'lucide-react';

// Mock Data - Staff Members
const staffData = [
  { 
    id: 1, 
    name: 'Ashton Cox', 
    gender: 'Femenino', 
    designation: 'Compuesto', 
    mobile: '12345678', 
    email: 'ashton.cox@example.com', 
    dateOfJoining: '01/15/2016', 
    address: '23, Calle Principal',
    img: 'https://randomuser.me/api/portraits/women/1.jpg'
  },
  { 
    id: 2, 
    name: 'Jessica Wilson', 
    gender: 'Femenino', 
    designation: 'Enfermera', 
    mobile: '98765432', 
    email: 'jessica.wilson@example.com', 
    dateOfJoining: '02/20/2017', 
    address: '45, Avenida Central',
    img: 'https://randomuser.me/api/portraits/women/2.jpg'
  },
  { 
    id: 3, 
    name: 'Oliver Jones', 
    gender: 'Masculino', 
    designation: 'Recepcionista', 
    mobile: '11223344', 
    email: 'oliver.jones@example.com', 
    dateOfJoining: '01/05/2018', 
    address: '78, Calle Norte',
    img: 'https://randomuser.me/api/portraits/men/1.jpg'
  },
  { 
    id: 4, 
    name: 'Michael Brown', 
    gender: 'Masculino', 
    designation: 'Técnico de Laboratorio', 
    mobile: '22334455', 
    email: 'michael.brown@example.com', 
    dateOfJoining: '07/10/2015', 
    address: '90, Calle Sur',
    img: 'https://randomuser.me/api/portraits/men/2.jpg'
  },
  { 
    id: 5, 
    name: 'Emma Davis', 
    gender: 'Femenino', 
    designation: 'Farmacéutico', 
    mobile: '33445566', 
    email: 'emma.davis@example.com', 
    dateOfJoining: '03/11/2019', 
    address: '12, Avenida Este',
    img: 'https://randomuser.me/api/portraits/women/3.jpg'
  },
  { 
    id: 6, 
    name: 'Jack Wilson', 
    gender: 'Femenino', 
    designation: 'Guardia de Seguridad', 
    mobile: '44556677', 
    email: 'jack.wilson@example.com', 
    dateOfJoining: '09/25/2014', 
    address: '34, Calle Oeste',
    img: 'https://randomuser.me/api/portraits/women/4.jpg'
  }
];

const TodoPersonal = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStaff = staffData.filter(staff =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 p-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Todo el Personal</h1>
          <p className="text-sm text-gray-500 mt-1">Gestionar miembros del personal</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus size={18} strokeWidth={3} /> Agregar Personal
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2.5">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, puesto, correo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 outline-none text-sm text-gray-700 bg-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
            <Filter size={18} /> Filtrar
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
            <Download size={18} /> Exportar
          </button>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-bold border-b border-gray-100 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Nombre del Paciente</th>
                <th className="px-6 py-4">Género</th>
                <th className="px-6 py-4">Designación</th>
                <th className="px-6 py-4">Móvil</th>
                <th className="px-6 py-4">Correo Electrónico</th>
                <th className="px-6 py-4">Fecha de Ingreso</th>
                <th className="px-6 py-4">Dirección</th>
                <th className="px-6 py-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={staff.img} 
                        alt={staff.name} 
                        className="w-10 h-10 rounded-full object-cover border border-gray-100 shadow-sm" 
                      />
                      <span className="font-bold text-gray-700 group-hover:text-blue-600 transition-colors">
                        {staff.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      staff.gender === 'Femenino' 
                        ? 'bg-pink-100 text-pink-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {staff.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{staff.designation}</td>
                  <td className="px-6 py-4 text-gray-600">{staff.mobile}</td>
                  <td className="px-6 py-4">
                    <span className="text-blue-600 font-medium hover:underline cursor-pointer">
                      {staff.email}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{staff.dateOfJoining}</td>
                  <td className="px-6 py-4 text-gray-600">{staff.address}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Mostrando <span className="font-bold">{filteredStaff.length}</span> de <span className="font-bold">{staffData.length}</span> resultados
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              Anterior
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              1
            </button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              Siguiente
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default TodoPersonal;
