import React from 'react';
import { Search, Plus, MoreVertical, Globe, Phone, Mail } from 'lucide-react';

const ArsCatalogo = () => {
  const providers = [
    { name: 'ARS Humano', rnc: '1-01-01234-5', website: 'www.humano.com.do', status: 'Activo', phone: '809-476-3535', email: 'servicio@humano.com.do' },
    { name: 'Seguros Universal', rnc: '1-01-56789-0', website: 'www.universal.com.do', status: 'Activo', phone: '809-544-7111', email: 'contacto@universal.com.do' },
    { name: 'Senasa Contributivo', rnc: '1-30-00000-1', website: 'www.arssenasa.gob.do', status: 'Activo', phone: '809-333-3821', email: 'info@senasa.gob.do' },
    { name: 'Mapfre Salud', rnc: '1-01-11223-4', website: 'www.mapfresalud.com.do', status: 'Inactivo', phone: '809-508-5000', email: 'salud@mapfre.com.do' },
    { name: 'ARS Palic', rnc: '1-01-44556-7', website: 'www.arspalic.com.do', status: 'Activo', phone: '809-541-3000', email: 'servicio@palic.com.do' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Catálogo de ARS</h1>
          <p className="text-sm text-gray-500">Directorio oficial de proveedores de seguros integrados.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Plus size={18} /> Nuevo Proveedor
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-gray-50/50">
           <div className="relative flex-1 max-w-md">
             <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
             <input type="text" placeholder="Buscar por nombre o RNC..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {providers.map((ars, idx) => (
            <div key={idx} className="group bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
              </div>
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg shadow-inner">
                    {ars.name.charAt(0)}
                 </div>
                 <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{ars.name}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">RNC: {ars.rnc}</p>
                 </div>
              </div>
              <div className="space-y-3 pt-2 border-t border-gray-50">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Globe size={14} className="text-gray-400" />
                  <a href={`https://${ars.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline">{ars.website}</a>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Phone size={14} className="text-gray-400" />
                  <span>{ars.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Mail size={14} className="text-gray-400" />
                  <span>{ars.email}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                 <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${ars.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {ars.status}
                 </span>
                 <button className="text-[10px] font-bold text-blue-600 hover:underline px-2">Editar Tarifarios</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArsCatalogo;
