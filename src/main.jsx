
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';

import Consultorios from './pages/Consultorios';
import CalendarioCitas from './pages/CalendarioCitas';
import VerCitas from './pages/VerCitas';
import ReservarCita from './pages/ReservarCita';
import EditarCita from './pages/EditarCita';
import RegistroMedico from './pages/RegistroMedico';
import GestionPacientes from './pages/GestionPacientes';
import Facturacion from './pages/Facturacion';
import TodoPersonal from './pages/TodoPersonal';
import AgregarPersonal from './pages/AgregarPersonal';
import EditarPersonal from './pages/EditarPersonal';
import PerfilPersonal from './pages/PerfilPersonal';

// Generic placeholder for other modules
const PlaceholderPage = ({ title }) => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
    <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
       <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl">🚧</span>
       </div>
       <h3 className="text-lg font-medium text-gray-900">Module Under Construction</h3>
       <p className="text-gray-500 max-w-md mt-2">
          This module is part of the full system architecture but is not yet implemented in this preview.
       </p>
    </div>
  </div>
);

import Register from './pages/Register';

import Ars from './pages/Ars';
import ArsCatalogo from './pages/ArsCatalogo';
import ArsTarifarios from './pages/ArsTarifarios';
import ArsFacturacion from './pages/ArsFacturacion';
import ArsEstados from './pages/ArsEstados';
import ArsReportes from './pages/ArsReportes';
import ArsDashboard from './pages/ArsDashboard';
import ArsPagos from './pages/ArsPagos';

import Cxc from './pages/Cxc';
import Cxp from './pages/Cxp';
import Caja from './pages/Caja';
import Ingresos from './pages/Ingresos';
import Gastos from './pages/Gastos';
import GastosAnticipados from './pages/GastosAnticipados';
import Inventario from './pages/Inventario';
import Activos from './pages/Activos';
import FacturaElectronica from './pages/FacturaElectronica';
import CapitalAccionistas from './pages/CapitalAccionistas';
import AccionistasRegistro from './pages/AccionistasRegistro';
import AccionistasAportes from './pages/AccionistasAportes';
import AccionistasCxp from './pages/AccionistasCxp';
import AccionistasMovimientos from './pages/AccionistasMovimientos';

import Login from './pages/Login';
import Reportes from './pages/Reportes';
import ReporteFacturacion from './pages/ReporteFacturacion';
import ReporteFlujoCaja from './pages/ReporteFlujoCaja';
import ReporteCxC from './pages/ReporteCxC';
import ReporteCuentasVencidas from './pages/ReporteCuentasVencidas';
import ReporteCxP from './pages/ReporteCxP';
import ReporteIngresosGastos from './pages/ReporteIngresosGastos';
import ReporteRentabilidadServicio from './pages/ReporteRentabilidadServicio';
import ReporteRentabilidadMedico from './pages/ReporteRentabilidadMedico';
import ReporteArs from './pages/ReporteArs';
import Configuracion from './pages/Configuracion';
import CalendarioFinanciero from './pages/CalendarioFinanciero';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard/:view" element={<Dashboard />} />

          {/* Módulo Consultorios */}
          <Route path="consultorios">
            <Route path="registro" element={<RegistroMedico />} />
            <Route path="panel" element={<Consultorios />} />
            <Route path="calendario" element={<CalendarioCitas />} />
            <Route path="pacientes" element={<GestionPacientes />} />
          </Route>

          {/* Facturación */}
          <Route path="facturacion">
            <Route path="lista" element={<Facturacion />} />
            <Route path="electronica" element={<FacturaElectronica />} />
          </Route>

          <Route path="ars">
            <Route index element={<Ars />} />
            <Route path="catalogo" element={<ArsCatalogo />} />
            <Route path="tarifarios" element={<ArsTarifarios />} />
            <Route path="facturacion" element={<ArsFacturacion />} />
            <Route path="estados" element={<ArsEstados />} />
            <Route path="reportes" element={<ArsReportes />} />
            <Route path="dashboard" element={<ArsDashboard />} />
            <Route path="pagos" element={<ArsPagos />} />
          </Route>
          <Route path="cxc" element={<Cxc />} />
          <Route path="cxc/:view" element={<Cxc />} />
          <Route path="cxp" element={<Cxp />} />
          <Route path="cxp/:view" element={<Cxp />} />
          <Route path="caja" element={<Caja />} />
          <Route path="caja/:view" element={<Caja />} />

          {/* Ingresos / Gastos */}
          <Route path="ingresos" element={<Ingresos />} />
          <Route path="gastos">
            <Route index element={<Gastos />} />
            <Route path="anticipados" element={<GastosAnticipados />} />
          </Route>

          {/* Activos / Inventario */}
          <Route path="inventario" element={<Inventario />} />
          <Route path="activos">
            <Route index element={<Activos />} />
            <Route path="otros" element={<PlaceholderPage title="Otros Activos" />} />
          </Route>

          <Route path="capital">
            <Route index element={<CapitalAccionistas />} />
            <Route path="registro" element={<AccionistasRegistro />} />
            <Route path="aportes" element={<AccionistasAportes />} />
            <Route path="cxp" element={<AccionistasCxp />} />
            <Route path="movimientos" element={<AccionistasMovimientos />} />
          </Route>
          <Route path="reportes">
            <Route index element={<Reportes />} />
            <Route path="facturacion" element={<ReporteFacturacion />} />
            <Route path="flujo-caja" element={<ReporteFlujoCaja />} />
            <Route path="cxc" element={<ReporteCxC />} />
            <Route path="vencidas" element={<ReporteCuentasVencidas />} />
            <Route path="cxp" element={<ReporteCxP />} />
            <Route path="ingresos-gastos" element={<ReporteIngresosGastos />} />
            <Route path="rentabilidad-servicio" element={<ReporteRentabilidadServicio />} />
            <Route path="rentabilidad-medico" element={<ReporteRentabilidadMedico />} />
            <Route path="ars" element={<ReporteArs />} />
          </Route>
          <Route path="calendario-financiero">
            <Route index element={<CalendarioFinanciero />} />
            <Route path="cxc" element={<CalendarioFinanciero filter="cxc" />} />
            <Route path="cxp" element={<CalendarioFinanciero filter="cxp" />} />
            <Route path="pagos" element={<CalendarioFinanciero filter="pagos" />} />
            <Route path="eventos" element={<CalendarioFinanciero filter="eventos" />} />
          </Route>
          <Route path="config" element={<Configuracion />} />
          
          {/* Legacy routes for compatibility during development */}
          <Route path="personal/todo" element={<TodoPersonal />} />
          <Route path="personal/agregar" element={<AgregarPersonal />} />
          <Route path="personal/editar" element={<EditarPersonal />} />
          <Route path="personal/perfil" element={<PerfilPersonal />} />

          <Route path="*" element={<div className="p-4 text-center">Page Not Found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
