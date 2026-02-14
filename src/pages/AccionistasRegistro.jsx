import React from 'react';
import { UserCheck, Shield, Phone, Mail, Award, Download, Search, PlusCircle, MoreHorizontal } from 'lucide-react';

const AccionistasRegistro = () => {
  const accionistas = [
    { id: 1, name: 'Dr. Roberto Ramirez', role: 'Socio Fundador', status: 'Activo', phone: '809-555-1010', mail: 'r.ramirez@clinica.com', doc: '001-0982736-4', since: '15 Ene, 2015' },
    { id: 2, name: 'Dra. Laura Diaz', role: 'Socio Principal', status: 'Activo', phone: '829-555-2020', mail: 'l.diaz@clinica.com', doc: '001-1122334-5', since: '10 Mar, 2018' },
    { id: 3, name: 'Inversiones Médicas DR', role: 'Socio Inversionista', status: 'Activo', phone: '809-555-9000', mail: 'info@inversionesmd.com', doc: '1-31-09827-2', since: '05 Jul, 2020' },
    { id: 4, name: 'Dr. Pedro Mendez', role: 'Socio Junior', status: 'Activo', phone: '809-555-3030', mail: 'p.mendez@clinica.com', doc: '101-0982635-1', since: '22 Feb, 2022' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Registro Legal de Accionistas</h1>
          <p className="text-gray-500 text-sm">Libro de socios, participaciones legales y datos generales de contacto.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <PlusCircle size={18} />
          Registrar Nuevo Socio
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por nombre, documento o RNC..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
            <Download size={16} /> Descargar Libro de Socios
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Nombre / Razón Social</th>
                <th className="px-6 py-5">Documento / ID</th>
                <th className="px-6 py-5">Datos de Contacto</th>
                <th className="px-6 py-5">Categoría de Socio</th>
                <th className="px-6 py-5">Fecha Ingreso</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {accionistas.map((acc) => (
                <tr key={acc.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 group-hover:bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm transition-all border border-blue-50">
                        <UserCheck size={20} />
                      </div>
                      <div>
                         <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{acc.name}</span>
                         <div className="flex items-center gap-1.5 text-[9px] text-green-600 font-bold mt-0.5">
                            <Shield size={10} /> {acc.status}
                         </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-mono text-gray-400">{acc.doc}</td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1 tracking-normal">
                       <span className="flex items-center gap-1.5 text-gray-500 font-bold"><Phone size={10} className="text-gray-300" /> {acc.phone}</span>
                       <span className="flex items-center gap-1.5 normal-case text-blue-500 font-medium"><Mail size={10} className="text-blue-300" /> {acc.mail}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="bg-gray-100 text-gray-500 px-3 py-1.5 rounded-lg text-[9px] font-bold border border-gray-200">
                       <Award size={12} className="inline mr-1 text-gray-400" />
                       {acc.role}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-gray-400 font-bold">{acc.since}</td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-300 hover:text-blue-600 p-2 rounded-xl transition-all">
                      <MoreHorizontal size={20} />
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

export default AccionistasRegistro;
