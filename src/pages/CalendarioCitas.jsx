import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const appointmentsData = [
  { id: 1, date: 3, patient: 'Cara Stevens', doctor: 'Dr. Rajesh', color: 'bg-green-500' },
  { id: 2, date: 8, patient: 'John Doe', doctor: 'Dr. Sarah', color: 'bg-red-500' },
  { id: 3, date: 12, patient: 'Alice Johnson', doctor: 'Dr. Jay', color: 'bg-orange-500' },
  { id: 4, date: 13, patient: 'Bob Brown', doctor: 'Dr. Pooja', color: 'bg-blue-500' },
  { id: 5, date: 17, patient: 'Bob Brown', doctor: 'Dr. Pooja', color: 'bg-purple-500' },
  { id: 6, date: 21, patient: 'Sara Lee', doctor: 'Dr. Jayesh', color: 'bg-green-500' },
  { id: 7, date: 2, patient: 'Cara Stevens', doctor: 'Dr. Rajesh', color: 'bg-cyan-500', nextMonth: true },
  { id: 8, date: 5, patient: 'John Doe', doctor: 'Dr. Sarah', color: 'bg-red-500', nextMonth: true },
  { id: 9, date: 12, patient: 'Alice Johnson', doctor: 'Dr. Jay', color: 'bg-orange-500', nextMonth: true },
];

const CalendarioCitas = () => {
  const [currentMonth, setCurrentMonth] = useState('Febrero 2026');
  const [viewMode, setViewMode] = useState('Month');

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const daysInMonth = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 p-2">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="text-gray-800 font-semibold">Calendario de Citas</span>
        <span>{'>'}</span>
        <span>Cita</span>
        <span>{'>'}</span>
        <span>Calendario</span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Horario de Citas del Doctor</h2>
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Month Navigation */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors">
              hoy
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronRight size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Current Month */}
          <h3 className="text-2xl font-bold text-gray-800">{currentMonth}</h3>

          {/* View Mode Buttons */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            {['Month', 'Week', 'Day'].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  viewMode === mode
                    ? 'bg-blue-500 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {mode === 'Month' ? 'Mes' : mode === 'Week' ? 'Semana' : 'Día'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center font-bold text-gray-600 text-sm py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {daysInMonth.map((day) => {
            const dayAppointments = appointmentsData.filter(apt => apt.date === day && !apt.nextMonth);
            const isToday = day === 13;
            
            return (
              <div
                key={day}
                className={`min-h-[100px] border border-gray-100 rounded-lg p-2 hover:bg-gray-50 transition-colors ${
                  isToday ? 'bg-blue-50 border-blue-300' : 'bg-white'
                }`}
              >
                <div className={`text-sm font-semibold mb-2 ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                  {day}
                </div>
                <div className="space-y-1">
                  {dayAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className={`${apt.color} text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer hover:opacity-90 transition-opacity`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white/30 flex-shrink-0"></div>
                      <span className="truncate font-medium">{apt.patient}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          
          {/* Next month preview days */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((day) => {
            const dayAppointments = appointmentsData.filter(apt => apt.date === day && apt.nextMonth);
            
            return (
              <div
                key={`next-${day}`}
                className="min-h-[100px] border border-gray-100 rounded-lg p-2 bg-gray-50/50 hover:bg-gray-100 transition-colors"
              >
                <div className="text-sm font-semibold text-gray-400 mb-2">{day}</div>
                <div className="space-y-1">
                  {dayAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className={`${apt.color} text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer hover:opacity-90 transition-opacity`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white/30 flex-shrink-0"></div>
                      <span className="truncate font-medium">{apt.patient}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default CalendarioCitas;
