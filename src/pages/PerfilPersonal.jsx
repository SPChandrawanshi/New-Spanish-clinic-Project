import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Briefcase, Award, Settings as SettingsIcon } from 'lucide-react';

const PerfilPersonal = () => {
  const [activeTab, setActiveTab] = useState('about');

  // Mock staff profile data
  const staffProfile = {
    name: 'Jayna Patil',
    designation: 'Enfermera',
    photo: 'https://randomuser.me/api/portraits/women/5.jpg',
    address: '456, Eastern avenue, Courtage area, New York',
    phone: '264-625-2583',
    mobile: '(123) 456 7890',
    email: 'johndeo@example.com',
    location: 'India',
    following: 564,
    followers: '18k',
    posts: 565,
    about: 'Completé mi graduación en Artes de la conocida y renombrada institución de la India - SARDAR PATEL ARTS COLLEGE, en 2000-01, que estaba afiliada a la Universidad M.S. Fui clasificado en los exámenes universitarios de la misma universidad de 1996-01. Trabajé como Profesor y Jefe del departamento en Sarda College, Rajkot, Gujarat de 2003-2015',
    experience: 'Lorem ipsum es simplemente texto ficticio de la industria de impresión y composición tipográfica. Lorem ipsum ha sido el texto ficticio estándar de la industria desde el año 1500, cuando un impresor desconocido tomó una galera de tipos y la mezcló para hacer un libro de muestras de tipos. Ha sobrevivido no solo cinco siglos, sino también el salto a la composición tipográfica electrónica, permaneciendo esencialmente sin cambios.'
  };

  return (
    <div className="space-y-6 p-2">
      
      {/* Header */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="font-semibold text-gray-800">Perfil</span>
        <span>{'>'}</span>
        <span>Personal</span>
        <span>{'>'}</span>
        <span>Perfil</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Section: Profile Card */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            
            {/* Profile Header with Dark Background */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 text-center relative h-48">
              {/* Profile Image */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-16">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                  <img 
                    src={staffProfile.photo} 
                    alt={staffProfile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="pt-20 pb-6 px-6 text-center">
              <h2 className="text-xl font-bold text-gray-800 mb-1">{staffProfile.name}</h2>
              <p className="text-sm text-gray-500 mb-4">{staffProfile.designation}</p>
              
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin size={16} />
                <span>{staffProfile.address}</span>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-6">
                <Phone size={16} />
                <span>{staffProfile.phone}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800">{staffProfile.following}</h3>
                  <p className="text-xs text-gray-500 mt-1">Siguiendo</p>
                </div>
                <div className="text-center border-x border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-800">{staffProfile.followers}</h3>
                  <p className="text-xs text-gray-500 mt-1">Seguidores</p>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800">{staffProfile.posts}</h3>
                  <p className="text-xs text-gray-500 mt-1">Publicaciones</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Section: Tabs Content */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            
            {/* Tabs Header */}
            <div className="border-b border-gray-100">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold text-sm transition-all relative ${
                    activeTab === 'about'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Award size={18} />
                  Acerca de Mí
                  {activeTab === 'about' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold text-sm transition-all relative ${
                    activeTab === 'settings'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <SettingsIcon size={18} />
                  Configuración
                  {activeTab === 'settings' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                  )}
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              
              {activeTab === 'about' && (
                <div className="space-y-6">
                  
                  {/* About Section */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Acerca de</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Mail size={20} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Nombre Completo</p>
                          <p className="text-sm font-semibold text-gray-800">{staffProfile.name}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Phone size={20} className="text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Móvil</p>
                          <p className="text-sm font-semibold text-gray-800">{staffProfile.mobile}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Mail size={20} className="text-purple-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Correo Electrónico</p>
                          <p className="text-sm font-semibold text-gray-800">{staffProfile.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <MapPin size={20} className="text-orange-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Ubicación</p>
                          <p className="text-sm font-semibold text-gray-800">{staffProfile.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {staffProfile.about}
                      </p>
                    </div>
                  </div>

                  {/* Experience Section */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Experiencia</h3>
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {staffProfile.experience}
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {activeTab === 'settings' && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <SettingsIcon size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Configuración</h3>
                  <p className="text-sm text-gray-500">Sección de configuración en construcción</p>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default PerfilPersonal;
