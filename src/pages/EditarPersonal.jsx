import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Briefcase, GraduationCap, Settings } from 'lucide-react';

const EditarPersonal = () => {
  const [currentStep, setCurrentStep] = useState(1);

  // Pre-populated data for editing
  const staffData = {
    firstName: 'Pooja',
    lastName: 'Sarma',
    gender: 'femenino',
    dateOfBirth: '1987-02-17',
    bloodGroup: 'o+',
    maritalStatus: 'soltero',
    nationality: 'India'
  };

  const steps = [
    { id: 1, name: 'Información Personal', icon: User },
    { id: 2, name: 'Información de Contacto', icon: Phone },
    { id: 3, name: 'Detalles Profesionales', icon: Briefcase },
    { id: 4, name: 'Calificaciones', icon: GraduationCap },
    { id: 5, name: 'Configuración de Cuenta', icon: Settings }
  ];

  return (
    <div className="space-y-6 p-2">
      
      {/* Header */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="font-semibold text-gray-800">Editar Personal</span>
        <span>{'>'}</span>
        <span>Personal</span>
        <span>{'>'}</span>
        <span>Editar Personal</span>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-800">Editar Miembro del Personal</h2>
          <p className="text-sm text-gray-500 mt-1">Actualizar información del personal</p>
        </div>

        {/* Step Indicator */}
        <div className="border-b border-gray-100 px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    currentStep === step.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                      : currentStep > step.id
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {currentStep > step.id ? '✓' : step.id}
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className={`text-xs font-semibold ${
                      currentStep === step.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 transition-all ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-blue-600 flex items-center gap-2">
                <User size={20} /> Información Personal
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue={staffData.firstName}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <User size={18} className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Apellido <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue={staffData.lastName}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <User size={18} className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Género <span className="text-red-500">*</span>
                  </label>
                  <select 
                    defaultValue={staffData.gender}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  >
                    <option value="">Seleccionar</option>
                    <option value="masculino">Masculino</option>
                    <option value="femenino">Femenino</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fecha de Nacimiento <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      defaultValue={staffData.dateOfBirth}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <Calendar size={18} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Grupo Sanguíneo
                  </label>
                  <select 
                    defaultValue={staffData.bloodGroup}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  >
                    <option value="">Seleccionar</option>
                    <option value="a+">A+</option>
                    <option value="a-">A-</option>
                    <option value="b+">B+</option>
                    <option value="b-">B-</option>
                    <option value="o+">O+</option>
                    <option value="o-">O-</option>
                    <option value="ab+">AB+</option>
                    <option value="ab-">AB-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Estado Civil
                  </label>
                  <select 
                    defaultValue={staffData.maritalStatus}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  >
                    <option value="">Seleccionar</option>
                    <option value="soltero">Soltero/a</option>
                    <option value="casado">Casado/a</option>
                    <option value="divorciado">Divorciado/a</option>
                    <option value="viudo">Viudo/a</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nacionalidad
                  </label>
                  <input
                    type="text"
                    defaultValue={staffData.nationality}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Placeholder for other steps */}
          {currentStep > 1 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {steps[currentStep - 1].icon && React.createElement(steps[currentStep - 1].icon, { size: 32, className: 'text-blue-600' })}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{steps[currentStep - 1].name}</h3>
              <p className="text-sm text-gray-500">Formulario en construcción</p>
            </div>
          )}

        </div>

        {/* Footer with Navigation Buttons */}
        <div className="border-t border-gray-100 px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Anterior
          </button>
          
          <div className="flex gap-3">
            <button className="px-6 py-2.5 border border-gray-200 rounded-lg font-semibold text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            {currentStep < 5 ? (
              <button
                onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors shadow-sm"
              >
                Siguiente
              </button>
            ) : (
              <button className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors shadow-sm">
                Actualizar Personal
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default EditarPersonal;
