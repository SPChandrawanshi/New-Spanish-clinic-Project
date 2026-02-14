import React, { useState } from 'react';
import { 
  Search, 
  Calendar,
  Clock,
  User,
  FileText,
  Plus,
  Activity,
  Stethoscope
} from 'lucide-react';

// Datos de Prueba
const medicalStaff = [
  { id: 1, name: 'Dr. Roberto Ramirez', specialty: 'Cardiología', avatar: 'https://randomuser.me/api/portraits/men/1.jpg', patients: 124, commissions: '$12,500' },
  { id: 2, name: 'Dra. Laura Diaz', specialty: 'Cardiología', avatar: 'https://randomuser.me/api/portraits/women/1.jpg', patients: 98, commissions: '$9,800' },
  { id: 3, name: 'Dr. Pedro Mendez', specialty: 'Cardiología', avatar: 'https://randomuser.me/api/portraits/men/2.jpg', patients: 85, commissions: '$8,200' },
];

const todaysSchedule = [
  { id: 1, time: '09:00 AM', patient: 'Maria Rodriguez', type: 'Chequeo General', color: 'text-blue-600 bg-blue-50' },
  { id: 2, time: '10:30 AM', patient: 'Jose Perez', type: 'Seguimiento', color: 'text-orange-600 bg-orange-50' },
  { id: 3, time: '11:15 AM', patient: 'Ana Gomez', type: 'Nuevo Paciente', color: 'text-green-600 bg-green-50' },
];

const Consultorios = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(medicalStaff[0]);
  const [searchPatient, setSearchPatient] = useState('');

  return (
    <div className="space-y-6 p-2">
      
      {/* Buscador Global */}
      <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Buscar pacientes, facturas, médicos..."
            className="flex-1 outline-none text-sm text-gray-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sección Izquierda: Personal Médico */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h3 className="font-bold text-gray-800 text-lg mb-6">Personal Médico</h3>
          <div className="space-y-3">
            {medicalStaff.map((doctor) => (
              <div
                key={doctor.id}
                onClick={() => setSelectedDoctor(doctor)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                  selectedDoctor.id === doctor.id
                    ? 'bg-blue-50 border border-blue-200'
                    : 'hover:bg-gray-50 border border-transparent'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  <img src={doctor.avatar} alt={doctor.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-gray-800">{doctor.name}</h5>
                  <p className="text-xs text-gray-500">{doctor.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Section: Today's Schedule */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Buscar Paciente */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
            <div className="flex items-center gap-3">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Buscar paciente por nombre o Cédula..."
                value={searchPatient}
                onChange={(e) => setSearchPatient(e.target.value)}
                className="flex-1 outline-none text-sm text-gray-700"
              />
            </div>
          </div>

          {/* Agenda de Hoy */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-blue-600" />
                <h3 className="font-bold text-gray-800 text-lg">Agenda de Hoy</h3>
              </div>
              <span className="text-sm text-gray-500">13 de Febrero, 2026</span>
            </div>

            <div className="space-y-4">
              {todaysSchedule.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-3 text-blue-600">
                    <Clock size={18} />
                    <span className="font-bold text-sm">{appointment.time}</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-gray-800 text-sm mb-1">{appointment.patient}</h5>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${appointment.color}`}>
                      {appointment.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sección Derecha: Historial y Acciones */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Historial del Paciente */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h3 className="font-bold text-gray-800 text-lg mb-6">Historial del Paciente</h3>
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User size={32} className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">Seleccione un paciente para ver su historial</p>
            </div>
          </div>

          {/* Acciones Rápidas */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h3 className="font-bold text-gray-800 text-lg mb-6">Acciones Rápidas</h3>
            <div className="space-y-3">
              
              {/* Indicar Estudio */}
              <div className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer">
                <h5 className="font-bold text-gray-800 text-sm mb-1">Indicar Estudio</h5>
                <p className="text-xs text-gray-500">Rayos X, RM, Laboratorios</p>
              </div>

              {/* Indicar Receta */}
              <div className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer">
                <h5 className="font-bold text-gray-800 text-sm mb-1">Indicar Receta</h5>
                <p className="text-xs text-gray-500">Medicamentos y dosis</p>
              </div>

              {/* Generar Facturación */}
              <div className="p-4 border-2 border-green-200 rounded-xl hover:bg-green-50 transition-colors cursor-pointer">
                <h5 className="font-bold text-gray-800 text-sm mb-1">Generar Facturación</h5>
                <p className="text-xs text-gray-500">Crear factura desde la sesión</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección Inferior: Métricas del Panel Médico */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Pacientes Atendidos */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-sm p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm opacity-90">Pacientes Atendidos</p>
              <h3 className="text-3xl font-bold">{selectedDoctor.patients}</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-90">Este mes</span>
            <span className="opacity-50">•</span>
            <span className="opacity-90">Objetivo: 150</span>
          </div>
        </div>

        {/* Facturación Generada */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-sm p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-sm opacity-90">Facturación Generada</p>
              <h3 className="text-3xl font-bold">$145,200</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-90">+15% vs mes anterior</span>
          </div>
        </div>

        {/* Comisiones del Médico */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-sm p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Stethoscope size={24} />
            </div>
            <div>
              <p className="text-sm opacity-90">Comisiones Acumuladas</p>
              <h3 className="text-3xl font-bold">{selectedDoctor.commissions}</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-90">Basado en estudios reales</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Consultorios;
