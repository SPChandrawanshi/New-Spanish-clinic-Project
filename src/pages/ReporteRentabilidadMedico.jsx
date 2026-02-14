import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, User, Star, Award, TrendingUp, TrendingDown, Stethoscope } from 'lucide-react';

const medicos = [
  { name: 'Dr. Roberto Ramirez', specialty: 'Cardiología', value: 1250000, patients: 124, efficiency: 95 },
  { name: 'Dra. Laura Diaz', specialty: 'Ginecología', value: 980000, patients: 98, efficiency: 88 },
  { name: 'Dr. Pedro Mendez', specialty: 'Pediatría', value: 450000, patients: 156, efficiency: 92 },
  { name: 'Dra. Ana Gomez', specialty: 'Dermatología', value: 720000, patients: 85, efficiency: 90 },
];

const ReporteRentabilidadMedico = () => {
  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Rentabilidad por Médico</h1>
          <p className="text-gray-500 text-sm">Desempeño financiero individual, volumen de pacientes y efectividad clínica.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
          <Download size={18} /> Exportar Desempeño
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Médico Top (Fact.)</p>
           <h3 className="text-lg font-black text-blue-600">Dr. Roberto Ramirez</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Promedio Pacientes</p>
           <h3 className="text-xl font-black">112 / Mes</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Satisfacción Prom.</p>
           <div className="flex justify-center gap-1 text-orange-400 mt-1">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
           </div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Efectividad Total</p>
           <h3 className="text-xl font-black text-green-600">92.5%</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/20">
           <h3 className="font-bold text-gray-800">Ranking de Rentabilidad Senior</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Médico / Especialista</th>
                <th className="px-6 py-5 text-center">Pacientes Atendidos</th>
                <th className="px-6 py-5 text-center">Total Generado (RD$)</th>
                <th className="px-6 py-5 text-center">Honorarios Pagos</th>
                <th className="px-6 py-5 text-right">Utilidad Neta Clínica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {medicos.map((med, idx) => (
                <tr key={idx} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-white shadow-sm transition-all border border-gray-50">
                       <Stethoscope size={18} />
                    </div>
                    <div>
                      <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{med.name}</span>
                      <p className="text-[9px] text-gray-400 font-bold group-hover:text-blue-500">{med.specialty}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center text-sm">{med.patients}</td>
                  <td className="px-6 py-5 text-center text-base font-black text-gray-800">RD$ {med.value.toLocaleString()}</td>
                  <td className="px-6 py-5 text-center text-gray-500">RD$ {(med.value * 0.75).toLocaleString()}</td>
                  <td className="px-6 py-5 text-right text-green-600 font-black">RD$ {(med.value * 0.25).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReporteRentabilidadMedico;
