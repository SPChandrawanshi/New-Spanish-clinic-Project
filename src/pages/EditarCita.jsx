import React, { useState } from 'react';
import { User, Calendar, Clock, FileText, Phone, Mail, Save, Activity } from 'lucide-react';

const EditarCita = () => {
  const [formData, setFormData] = useState({
    firstName: 'María',
    middleName: 'Isabel',
    lastName: 'Rodriguez',
    gender: 'Femenino',
    email: 'maria.rodriguez@email.com',
    dateOfBirth: '1990-05-15',
    address: 'Calle Principal 123, Santo Domingo',
    insuranceProvider: 'ARS Humano',
    policyNumber: 'POL-123456',
    groupNumber: 'GRP-789',
    insurancePhone: '809-555-1234',
    medicalConditions: 'Hipertensión',
    currentMedications: 'Losartán 50mg',
    allergies: 'Penicilina',
    contactType: 'Cónyuge',
    contactPhone: '809-555-5678',
    department: 'Cardiología',
    consultingDoctor: 'Dr. Roberto Ramirez',
    dateOfAppointment: '2026-02-20',
    timeSlot: '10:00 AM',
    reasonForVisit: 'Control de presión arterial',
    symptoms: 'Dolor de cabeza leve',
    additionalNotes: 'Paciente regular, última visita hace 3 meses'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6 p-2 max-w-5xl mx-auto">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="text-gray-800 font-semibold">Editar Cita</span>
        <span>{'>'}</span>
        <span>Cita</span>
        <span>{'>'}</span>
        <span>Editar</span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Editar Cita</h2>
            <p className="text-sm text-gray-500 mt-1">Actualice la información de la cita existente</p>
          </div>
          <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-semibold text-sm">
            ID: #APT-2026-001
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        
        {/* Patient Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <User size={20} className="text-blue-600" />
            <h3 className="text-lg font-bold text-gray-800">Información del Paciente</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Segundo Nombre</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Apellido *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Género *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha de Nacimiento *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Dirección *</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="2"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            ></textarea>
          </div>
        </div>

        {/* Insurance Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={20} className="text-green-600" />
            <h3 className="text-lg font-bold text-gray-800">Información del Seguro</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Proveedor de Seguro</label>
              <input
                type="text"
                name="insuranceProvider"
                value={formData.insuranceProvider}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Número de Póliza</label>
              <input
                type="text"
                name="policyNumber"
                value={formData.policyNumber}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Número de Grupo</label>
              <input
                type="text"
                name="groupNumber"
                value={formData.groupNumber}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={20} className="text-red-600" />
            <h3 className="text-lg font-bold text-gray-800">Historial Médico</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Condiciones Médicas</label>
              <textarea
                name="medicalConditions"
                value={formData.medicalConditions}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Medicamentos Actuales</label>
              <textarea
                name="currentMedications"
                value={formData.currentMedications}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Alergias</label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Phone size={20} className="text-orange-600" />
            <h3 className="text-lg font-bold text-gray-800">Contacto de Emergencia</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo de Contacto *</label>
              <select
                name="contactType"
                value={formData.contactType}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Padre/Madre">Padre/Madre</option>
                <option value="Cónyuge">Cónyuge</option>
                <option value="Hermano/a">Hermano/a</option>
                <option value="Amigo/a">Amigo/a</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono de Contacto *</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={20} className="text-purple-600" />
            <h3 className="text-lg font-bold text-gray-800">Detalles de la Cita</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Departamento *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Cardiología">Cardiología</option>
                <option value="Pediatría">Pediatría</option>
                <option value="Neurología">Neurología</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Doctor Consultor *</label>
              <select
                name="consultingDoctor"
                value={formData.consultingDoctor}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Dr. Roberto Ramirez">Dr. Roberto Ramirez</option>
                <option value="Dra. Laura Diaz">Dra. Laura Diaz</option>
                <option value="Dr. Pedro Mendez">Dr. Pedro Mendez</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha de Cita *</label>
              <input
                type="date"
                name="dateOfAppointment"
                value={formData.dateOfAppointment}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Time Slot Selection */}
          <div className="mt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Horario Disponible *</label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {['Mañana', 'Tarde', 'Noche'].map((period) => (
                <div key={period} className="col-span-3 md:col-span-2">
                  <h4 className="text-xs font-bold text-gray-600 mb-2">{period}</h4>
                  <div className="space-y-2">
                    {period === 'Mañana' && ['09:00 AM', '10:00 AM', '11:00 AM'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setFormData({ ...formData, timeSlot: time })}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                          formData.timeSlot === time
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                    {period === 'Tarde' && ['01:00 PM', '02:00 PM', '03:00 PM'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setFormData({ ...formData, timeSlot: time })}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                          formData.timeSlot === time
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                    {period === 'Noche' && ['05:00 PM', '06:00 PM', '07:00 PM'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setFormData({ ...formData, timeSlot: time })}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                          formData.timeSlot === time
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reason and Symptoms */}
          <div className="grid grid-cols-1 gap-4 mt-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Motivo de la Visita *</label>
              <textarea
                name="reasonForVisit"
                value={formData.reasonForVisit}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Síntomas</label>
              <textarea
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Notas Adicionales</label>
              <textarea
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows="2"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 justify-end pt-6 border-t border-gray-100">
          <button className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">
            Cancelar
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-sm">
            <Save size={18} />
            <span>Guardar Cambios</span>
          </button>
        </div>
      </div>

    </div>
  );
};

export default EditarCita;
