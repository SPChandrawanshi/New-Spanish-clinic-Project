import React, { useState } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ArrowUpRight, ArrowDownRight, Users, DollarSign, Activity, Calendar, 
  CreditCard, TrendingUp, AlertCircle, FileText, CheckCircle, Clock, 
  Briefcase, Stethoscope, Building
} from 'lucide-react';
import { useParams } from 'react-router-dom';

const Dashboard = () => {
  const { view } = useParams(); // Get the current view from the URL
  const currentView = view || 'financiero'; // Default to 'financiero'

  // --- Mock Data ---

  // 1. Financial Data
  const financialCards = [
    { title: 'Ingresos Totales', value: 'RD$ 4.2M', change: '+12.5%', isPositive: true, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Gastos Operativos', value: 'RD$ 1.8M', change: '-2.4%', isPositive: true, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Beneficio Neto', value: 'RD$ 2.4M', change: '+18.2%', isPositive: true, icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Cuentas por Cobrar', value: 'RD$ 850k', change: '+5.1%', isPositive: false, icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const incomeExpenseData = [
    { name: 'Ene', ingresos: 4000, gastos: 2400 },
    { name: 'Feb', ingresos: 3000, gastos: 1398 },
    { name: 'Mar', ingresos: 2000, gastos: 9800 },
    { name: 'Abr', ingresos: 2780, gastos: 3908 },
    { name: 'May', ingresos: 1890, gastos: 4800 },
    { name: 'Jun', ingresos: 2390, gastos: 3800 },
    { name: 'Jul', ingresos: 3490, gastos: 4300 },
  ];

  // 2. Services Data
  const topServices = [
    { name: 'Consulta General', count: 1240, revenue: 'RD$ 2.4M' },
    { name: 'Laboratorio', count: 850, revenue: 'RD$ 1.8M' },
    { name: 'Rayos X', count: 620, revenue: 'RD$ 950k' },
    { name: 'Cardiología', count: 420, revenue: 'RD$ 1.2M' },
    { name: 'Pediatría', count: 380, revenue: 'RD$ 760k' },
  ];

  const serviceTrendData = [
    { name: 'Lun', Consultas: 120, Laboratorio: 80, Imagenes: 40 },
    { name: 'Mar', Consultas: 132, Laboratorio: 90, Imagenes: 55 },
    { name: 'Mie', Consultas: 101, Laboratorio: 75, Imagenes: 35 },
    { name: 'Jue', Consultas: 134, Laboratorio: 95, Imagenes: 60 },
    { name: 'Vie', Consultas: 90,  Laboratorio: 60, Imagenes: 30 },
    { name: 'Sab', Consultas: 70,  Laboratorio: 40, Imagenes: 20 },
  ];

  // 3. Doctors Data
  const doctorPerformance = [
    { name: 'Dr. Perez', specialty: 'Cardiología', patients: 145, revenue: 450000, rating: 4.9 },
    { name: 'Dra. Diaz', specialty: 'Pediatría', patients: 132, revenue: 320000, rating: 4.8 },
    { name: 'Dr. Gomez', specialty: 'General', patients: 120, revenue: 240000, rating: 4.7 },
    { name: 'Dra. Santos', specialty: 'Dermatología', patients: 98, revenue: 290000, rating: 4.9 },
  ];

  // 4. ARS Data
  const arsDistribution = [
    { name: 'ARS Humano', value: 45, color: '#3B82F6' }, // Blue
    { name: 'ARS Palic', value: 25, color: '#10B981' }, // Emerald
    { name: 'ARS Universal', value: 15, color: '#8B5CF6' }, // Violet
    { name: 'Senasa', value: 10, color: '#F59E0B' }, // Amber
    { name: 'Otros', value: 5, color: '#6B7280' }, // Gray
  ];

  const arsClaimStatus = [
    { name: 'Humano', Aprobado: 85, Rechazado: 15 },
    { name: 'Palic', Aprobado: 90, Rechazado: 10 },
    { name: 'Universal', Aprobado: 80, Rechazado: 20 },
    { name: 'Senasa', Aprobado: 95, Rechazado: 5 },
  ];

  // 5. Morosidad Data
  const agingBalanceData = [
    { range: '0-30 Días', amount: 450000 },
    { range: '31-60 Días', amount: 210000 },
    { range: '61-90 Días', amount: 120000 },
    { range: '90+ Días', amount: 85000 },
  ];

  const overdueAccounts = [
    { id: 1, entity: 'ARS Humano', amount: 'RD$ 45,000', days: 45, status: 'Reclamado' },
    { id: 2, entity: 'Paciente Privado', amount: 'RD$ 12,500', days: 62, status: 'Pendiente' },
    { id: 3, entity: 'ARS Universal', amount: 'RD$ 28,000', days: 35, status: 'En Proceso' },
    { id: 4, entity: 'Seguros Banreservas', amount: 'RD$ 15,000', days: 95, status: 'Legal' },
  ];


  // --- Helper Functions ---

  const getTitle = () => {
    switch(currentView) {
      case 'servicios': return 'Rendimiento de Servicios';
      case 'medicos': return 'Productividad Médica';
      case 'ars': return 'Gestión de ARS y Seguros';
      case 'morosidad': return 'Control de Morosidad y Cobros';
      default: return 'Resumen Financiero General';
    }
  };

  const getBreadcrumbs = () => {
    switch(currentView) {
      case 'servicios': return '> Inicio > Dashboard > Servicios';
      case 'medicos': return '> Inicio > Dashboard > Médicos';
      case 'ars': return '> Inicio > Dashboard > ARS';
      case 'morosidad': return '> Inicio > Dashboard > Morosidad';
      default: return '> Inicio > Dashboard > Financiero';
    }
  };


  // --- Sub-Views ---

  const FinancialView = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financialCards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                <card.icon size={24} />
              </div>
              <span className={`flex items-center text-sm font-medium ${card.isPositive ? 'text-green-600' : 'text-red-600'} bg-white px-2 py-1 rounded-full border border-gray-100`}>
                {card.isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
                {card.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{card.title}</h3>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Main Chart Section */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-800">Balance de Ingresos vs Gastos</h2>
          <select className="bg-gray-50 border-none text-sm font-medium text-gray-600 rounded-lg px-3 py-2 outline-none">
            <option>Últimos 6 meses</option>
            <option>Este Año</option>
          </select>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={incomeExpenseData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
              />
              <Area type="monotone" dataKey="ingresos" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorIngresos)" />
              <Area type="monotone" dataKey="gastos" stroke="#EF4444" strokeWidth={3} fillOpacity={1} fill="url(#colorGastos)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const ServicesView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
      {/* Chart Column */}
      <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Activity size={20} className="text-blue-500" />
          Demanda Semanal por Tipo de Servicio
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={serviceTrendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} cursor={{fill: '#F3F4F6'}} />
              <Legend iconType="circle" />
              <Bar dataKey="Consultas" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="Laboratorio" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="Imagenes" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Services List */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-6">Top Servicios (Mes)</h2>
        <div className="space-y-4">
          {topServices.map((service, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  #{idx + 1}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{service.name}</p>
                  <p className="text-xs text-gray-400">{service.count} realizados</p>
                </div>
              </div>
              <span className="font-bold text-gray-700">{service.revenue}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-3 text-blue-600 font-medium text-sm bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
          Ver Reporte Completo
        </button>
      </div>
    </div>
  );

  const DoctorsView = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {doctorPerformance.map((doc, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 mb-3 flex items-center justify-center text-2xl">
              👨‍⚕️
            </div>
            <h3 className="font-bold text-gray-800">{doc.name}</h3>
            <span className="text-xs font-medium text-blue-500 bg-blue-50 px-2 py-1 rounded-full mb-2">{doc.specialty}</span>
            <div className="flex items-center gap-1 mb-2">
              <span className="text-amber-400">★</span>
              <span className="font-bold text-gray-700">{doc.rating}</span>
            </div>
            <div className="w-full border-t border-gray-50 pt-3 flex justify-between text-sm">
              <div className="text-left">
                <p className="text-xs text-gray-400">Pacientes</p>
                <p className="font-bold text-gray-800">{doc.patients}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Facturado</p>
                <p className="font-bold text-emerald-600">RD$ {(doc.revenue/1000).toFixed(0)}k</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed List */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Detalle de Productividad</h2>
            <button className="text-blue-600 text-sm font-medium hover:underline">Exportar Excel</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left bg-white">
            <thead className="bg-gray-50/50 text-xs text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Médico</th>
                <th className="px-6 py-4">Especialidad</th>
                <th className="px-6 py-4">Turnos</th>
                <th className="px-6 py-4">Pacientes Atendidos</th>
                <th className="px-6 py-4 text-right">Facturación</th>
                <th className="px-6 py-4 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {['Dr. Perez', 'Dra. Diaz', 'Dr. Gomez', 'Dra. Santos', 'Dr. Ruiz', 'Dra. Mota'].map((name, i) => (
                 <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                   <td className="px-6 py-4 font-medium text-gray-800">{name}</td>
                   <td className="px-6 py-4 text-gray-500">{[ 'Cardiología', 'Pediatría', 'General', 'Dermatología', 'Ortopedia', 'Ginecología'][i]}</td>
                   <td className="px-6 py-4 text-gray-600">12</td>
                   <td className="px-6 py-4 text-gray-600">{100 + i * 12}</td>
                   <td className="px-6 py-4 text-right font-medium text-gray-800">RD$ {(250 + i * 45).toFixed(0)},000</td>
                   <td className="px-6 py-4 text-center">
                     <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 mr-2"></span> Active
                   </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ArsView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
      {/* Donut Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Participación de Mercado (ARS)</h2>
        <p className="text-sm text-gray-400 mb-6">Distribución de pacientes por aseguradora</p>
        <div className="flex-1 min-h-[300px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={arsDistribution}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {arsDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-8">
            <div className="text-center">
              <span className="block text-3xl font-bold text-gray-800">1,245</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Pacientes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stacked Bar Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
         <h2 className="text-lg font-bold text-gray-800 mb-6">Estado de Reclamaciones</h2>
         <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={arsClaimStatus} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4B5563', fontWeight: 500}} width={80} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Legend />
                  <Bar dataKey="Aprobado" stackId="a" fill="#10B981" radius={[0, 4, 4, 0]} barSize={32} />
                  <Bar dataKey="Rechazado" stackId="a" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={32} />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );

  const MorosidadView = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
            <h3 className="text-red-600 font-medium mb-1">Total Vencido</h3>
            <p className="text-3xl font-bold text-red-700">RD$ 865,000</p>
            <p className="text-sm text-red-500 mt-2 flex items-center gap-1"><AlertCircle size={14} /> 12% vs mes anterior</p>
         </div>
         <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="text-amber-600 font-medium mb-1">En Gestión Legal</h3>
            <p className="text-3xl font-bold text-amber-700">RD$ 245,000</p>
            <p className="text-sm text-amber-500 mt-2">5 casos activos</p>
         </div>
         <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
            <h3 className="text-emerald-600 font-medium mb-1">Recuperado este mes</h3>
            <p className="text-3xl font-bold text-emerald-700">RD$ 125,000</p>
            <p className="text-sm text-emerald-500 mt-2 flex items-center gap-1"><CheckCircle size={14} /> Objetivo cumplido</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Aging Chart */}
        <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <h2 className="text-lg font-bold text-gray-800 mb-6">Antigüedad de Saldos</h2>
           <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={agingBalanceData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} stroke="#E5E7EB" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="range" type="category" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} width={70} />
                    <Tooltip cursor={{fill: '#F9FAFB'}} />
                    <Bar dataKey="amount" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={24} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Priority List */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800">Cuentas Prioritarias</h2>
              <button className="text-sm text-blue-600 font-medium hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                Ver Todo
              </button>
           </div>
           <div className="overflow-hidden">
              <table className="w-full text-left">
                 <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-semibold">
                    <tr>
                       <th className="px-4 py-3 rounded-l-lg">Entidad / Paciente</th>
                       <th className="px-4 py-3">Monto</th>
                       <th className="px-4 py-3">Días Vencido</th>
                       <th className="px-4 py-3">Estado</th>
                       <th className="px-4 py-3 rounded-r-lg text-center">Acción</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    {overdueAccounts.map((acc, i) => (
                       <tr key={i} className="group hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-gray-800">{acc.entity}</td>
                          <td className="px-4 py-3 font-bold text-red-600">{acc.amount}</td>
                          <td className="px-4 py-3">
                             <span className={`px-2 py-1 rounded text-xs font-bold ${acc.days > 90 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                {acc.days} días
                             </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{acc.status}</td>
                          <td className="px-4 py-3 text-center">
                             <button className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors">
                                <FileText size={16} />
                             </button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );

  // --- Main Render Logic ---

  const renderContent = () => {
    switch (currentView) {
      case 'servicios': return <ServicesView />;
      case 'medicos': return <DoctorsView />;
      case 'ars': return <ArsView />;
      case 'morosidad': return <MorosidadView />;
      default: return <FinancialView />;
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 backdrop-blur-sm sticky top-0 z-10 py-4 -mx-6 px-6 border-b border-gray-100/50">
         <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
               {getTitle()}
               <span className="hidden md:inline-flex ml-3 h-6 bg-blue-100 text-blue-700 text-xs font-bold px-2 rounded-md items-center shadow-sm border border-blue-200">
                  v2.4 Live
               </span>
            </h1>
            <p className="text-sm text-gray-500 font-medium mt-1 ml-0.5">
               {getBreadcrumbs()}
            </p>
         </div>
         <div className="flex gap-3">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 hover:shadow-gray-300 active:scale-95">
                <Calendar size={18} />
                <span className="hidden sm:inline">Noviembre 2024</span>
             </button>
             <div className="h-10 w-px bg-gray-200 mx-1"></div>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 active:scale-95">
                <DollarSign size={18} strokeWidth={2.5} /> 
                <span className="hidden sm:inline">Nueva Factura</span>
             </button>
         </div>
      </div>

      {renderContent()}
      
    </div>
  );
};

export default Dashboard;
