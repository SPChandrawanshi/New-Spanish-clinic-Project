import React from 'react';
import { Search, UserPlus, Filter, Download, MoreHorizontal, Phone, Mail, MapPin, Calendar, Heart } from 'lucide-react';

const GestionPacientes = () => {
  const pacientes = [
    { id: 1, name: 'Maria Rodriguez', age: 34, gender: 'Femenino', phone: '809-555-0123', insurance: 'ARS Humano', lastVisit: '10 Feb, 2026', status: 'Activo' },
    { id: 2, name: 'Jose Perez', age: 45, gender: 'Masculino', phone: '829-555-9876', insurance: 'Senasa Contributivo', lastVisit: '12 Feb, 2026', status: 'Activo' },
    { id: 3, name: 'Ana Gomez', age: 28, gender: 'Femenino', phone: '809-555-5555', insurance: 'Universal Seguros', lastVisit: '05 Feb, 2026', status: 'Inactivo' },
    { id: 4, name: 'Carlos Sanchez', age: 52, gender: 'Masculino', phone: '809-555-4444', insurance: 'Privado', lastVisit: '01 Feb, 2026', status: 'Activo' },
    { id: 5, name: 'Laura Diaz', age: 31, gender: 'Femenino', phone: '829-555-2222', insurance: 'Mapfre Salud', lastVisit: '11 Feb, 2026', status: 'Activo' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gestión de Pacientes</h1>
          <p className="text-gray-500 text-sm">Administración centralizada de la base de datos de pacientes.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <UserPlus size={18} />
          Nuevo Paciente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Pacientes</p>
          <h3 className="text-2xl font-black mt-1">1,250</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vieron Hoy</p>
          <h3 className="text-2xl font-black mt-1 text-blue-600">42</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Asegurados</p>
          <h3 className="text-2xl font-black mt-1 text-green-600">85%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nuevos (Mes)</p>
          <h3 className="text-2xl font-black mt-1 text-orange-600">+48</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/20">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar paciente por nombre o ID..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white" />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Filter size={14} /> Filtrar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Download size={14} /> Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Paciente</th>
                <th className="px-6 py-5">Datos Contacto</th>
                <th className="px-6 py-5">Seguro / ARS</th>
                <th className="px-6 py-5">Última Cita</th>
                <th className="px-6 py-5 text-center">Estado</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {pacientes.map((pacIENTE) => (
                <tr key={pacIENTE.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold shadow-inner group-hover:bg-white transition-all border border-gray-50">
                        {pacIENTE.name.charAt(0)}
                      </div>
                      <div>
                        <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{pacIENTE.name}</span>
                        <div className="flex items-center gap-2 text-[9px] text-gray-400 font-bold uppercase mt-0.5">
                           <span>{pacIENTE.age} Años</span>
                           <span>•</span>
                           <span>{pacIENTE.gender}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-gray-500 font-bold">
                    <div className="flex flex-col gap-1 tracking-normal">
                       <span className="flex items-center gap-1.5"><Phone size={10} className="text-gray-300" /> {pacIENTE.phone}</span>
                       <span className="flex items-center gap-1.5 normal-case text-blue-500 font-medium"><Mail size={10} className="text-blue-300" /> {pacIENTE.name.toLowerCase().replace(' ', '.')}@mail.com</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-gray-700 normal-case text-sm">
                     <div className="flex items-center gap-2">
                        <Heart size={14} className="text-red-400" />
                        {pacIENTE.insurance}
                     </div>
                  </td>
                  <td className="px-6 py-5 text-gray-400 font-bold">
                    <div className="flex items-center gap-1.5">
                       <Calendar size={12} /> {pacIENTE.lastVisit}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1.5 rounded-full border text-[9px] font-bold tracking-widest ${
                        pacIENTE.status === 'Activo' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'
                      }`}>
                        {pacIENTE.status.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-blue-600 p-2 rounded-xl transition-all">
                      <MoreHorizontal size={18} />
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

export default GestionPacientes;
