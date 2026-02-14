import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  FileText, 
  Activity, 
  CreditCard, 
  ShoppingCart, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Database, 
  BarChart, 
  Settings,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  LogOut,
  Calendar as CalendarIcon
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenu, setExpandedMenu] = useState('Dashboard');

  const menuItems = [
    { 
      name: 'Dashboard', 
      icon: Home, 
      path: '/',
      submenu: [
        { name: 'Financiero General', path: '/' },
        { name: 'Facturación por Servicio', path: '/dashboard/servicios' },
        { name: 'Facturación por Médico', path: '/dashboard/medicos' },
        { name: 'Dashboard ARS', path: '/dashboard/ars' },
        { name: 'Morosidad y CxC', path: '/dashboard/morosidad' }
      ]
    },
    { 
      name: 'Módulo Consultorios', 
      icon: Activity, 
      path: '/consultorios',
      submenu: [
        { name: 'Registro Médico', path: '/consultorios/registro' },
        { name: 'Panel Médico', path: '/consultorios/panel' },
        { name: 'Agenda / Calendario', path: '/consultorios/calendario' },
        { name: 'Gestión de Pacientes', path: '/consultorios/pacientes' }
      ]
    },
    { 
      name: 'Facturación', 
      icon: FileText, 
      path: '/facturacion',
      submenu: [
        { name: 'Facturas', path: '/facturacion/lista' },
        { name: 'Factura Electrónica RD', path: '/facturacion/electronica' }
      ]
    },
    { 
      name: 'ARS / Seguros', 
      icon: Activity, 
      path: '/ars',
      submenu: [
        { name: 'Catálogo ARS', path: '/ars/catalogo' },
        { name: 'Tarifarios por ARS', path: '/ars/tarifarios' },
        { name: 'Facturación por ARS', path: '/ars/facturacion' },
        { name: 'Estados de Cuenta ARS', path: '/ars/estados' },
        { name: 'Reportes por ARS', path: '/ars/reportes' },
        { name: 'Dashboard ARS', path: '/ars/dashboard' },
        { name: 'Seguimiento de Pagos', path: '/ars/pagos' },
      ]
    },
    { 
      name: 'Cuentas por Cobrar', 
      icon: CreditCard, 
      path: '/cxc',
      submenu: [
        { name: 'Resumen General', path: '/cxc' },
        { name: 'Gestión de Facturas', path: '/cxc/facturas' },
        { name: 'Antigüedad de Saldos', path: '/cxc/antiguedad' },
        { name: 'Balance por Entidad', path: '/cxc/entidades' }
      ]
    },
    { 
      name: 'Cuentas por Pagar', 
      icon: ShoppingCart, 
      path: '/cxp',
      submenu: [
        { name: 'Resumen de Obligaciones', path: '/cxp' },
        { name: 'Proveedores y Compras', path: '/cxp/proveedores' },
        { name: 'Servicios Básicos', path: '/cxp/servicios' },
        { name: 'Nómina por Pagar', path: '/cxp/nomina' },
        { name: 'Otros Gastos', path: '/cxp/otros' }
      ]
    },
    { 
      name: 'Caja y Banco', 
      icon: Wallet, 
      path: '/caja',
      submenu: [
        { name: 'Resumen General', path: '/caja' },
        { name: 'Registro de Movimientos', path: '/caja/movimientos' },
        { name: 'Conciliación Bancaria', path: '/caja/conciliacion' },
        { name: 'Flujo de Efectivo', path: '/caja/flujo' }
      ]
    },
    { 
      name: 'Ingresos / Gastos', 
      icon: TrendingUp, 
      path: '/finanzas',
      submenu: [
        { name: 'Ingresos', path: '/ingresos' },
        { name: 'Gastos', path: '/gastos' },
        { name: 'Gastos Anticipados', path: '/gastos/anticipados' }
      ]
    },
    { 
      name: 'Activos / Inventario', 
      icon: Package, 
      path: '/activos-inventario',
      submenu: [
        { name: 'Inventario de Insumos', path: '/inventario' },
        { name: 'Activos Fijos', path: '/activos' },
        { name: 'Otros Activos', path: '/activos/otros' }
      ]
    },
     { 
      name: 'Capital / Accionistas', 
      icon: Database, 
      path: '/capital',
      submenu: [
        { name: 'Registro de Accionistas', path: '/capital/registro' },
        { name: 'Aportes de Capital', path: '/capital/aportes' },
        { name: 'CxP Accionistas', path: '/capital/cxp' },
        { name: 'Movimientos de Capital', path: '/capital/movimientos' }
      ]
    },
    { 
      name: 'Reportes Gerenciales', 
      icon: BarChart, 
      path: '/reportes',
      submenu: [
        { name: 'Facturado vs Cobrado', path: '/reportes/facturacion' },
        { name: 'Flujo de Caja', path: '/reportes/flujo-caja' },
        { name: 'Cuentas por Cobrar', path: '/reportes/cxc' },
        { name: 'Cuentas Vencidas', path: '/reportes/vencidas' },
        { name: 'Cuentas por Pagar', path: '/reportes/cxp' },
        { name: 'Ingresos / Gastos', path: '/reportes/ingresos-gastos' },
        { name: 'Rentabilidad por Servicio', path: '/reportes/rentabilidad-servicio' },
        { name: 'Rentabilidad por Médico', path: '/reportes/rentabilidad-medico' },
        { name: 'Reportes ARS', path: '/reportes/ars' },
      ]
    },
    { 
      name: 'Calendario Financiero', 
      icon: CalendarIcon, 
      path: '/calendario-financiero',
      submenu: [
        { name: 'Vencimientos CxC', path: '/calendario-financiero/cxc' },
        { name: 'Vencimientos CxP', path: '/calendario-financiero/cxp' },
        { name: 'Pagos Programados', path: '/calendario-financiero/pagos' },
        { name: 'Eventos Financieros', path: '/calendario-financiero/eventos' },
      ]
    },
    { name: 'Configuración', icon: Settings, path: '/config' },
  ];

  const toggleSubmenu = (menuName) => {
    setExpandedMenu(expandedMenu === menuName ? null : menuName);
  };

  return (
    <div 
      className={`bg-white h-screen border-r border-gray-200 flex flex-col transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-20'
      } fixed left-0 top-0 z-50`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-100 h-16">
        <div className={`flex items-center gap-2 ${!isOpen && 'justify-center w-full'}`}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            e
          </div>
          {isOpen && <span className="font-bold text-xl text-gray-800">Clinica</span>}
        </div>
        {isOpen && (
           <button onClick={toggleSidebar} className="p-1 hover:bg-gray-100 rounded-md lg:hidden">
             <ChevronLeft size={20} />
           </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => {
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isExpanded = expandedMenu === item.name;
            const isActive = !hasSubmenu && location.pathname === item.path;
            
            return (
              <div key={item.name}>
                {/* Main Menu Item */}
                {hasSubmenu ? (
                  <div
                    onClick={() => toggleSubmenu(item.name)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors cursor-pointer group ${
                      isExpanded
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    } ${!isOpen && 'justify-center'}`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} className={isExpanded ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'} />
                      {isOpen && <span className="text-sm font-medium truncate">{item.name}</span>}
                    </div>
                    {isOpen && (
                      <ChevronDown 
                        size={16} 
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    )}
                    {!isOpen && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                        {item.name}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    } ${!isOpen && 'justify-center'}`}
                  >
                    <item.icon size={20} className={isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'} />
                    {isOpen ? (
                      <span className="text-sm font-medium truncate">{item.name}</span>
                    ) : (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                        {item.name}
                      </div>
                    )}
                  </Link>
                )}

                {/* Submenu Items */}
                {hasSubmenu && isExpanded && isOpen && (
                  <div className="ml-6 mt-1 space-y-1 border-l-2 border-blue-100 pl-2">
                    {item.submenu.map((subItem) => {
                      const isSubActive = location.pathname === subItem.path;
                      return (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                            isSubActive 
                              ? 'bg-blue-100 text-blue-700 font-semibold' 
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-gray-100">
        <div className={`flex items-center gap-3 mb-3 ${!isOpen && 'justify-center'}`}>
           <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium text-xs">
              AD
           </div>
           {isOpen && (
              <div className="overflow-hidden">
                 <p className="text-sm font-medium text-gray-700 truncate">Administrador</p>
                 <p className="text-xs text-gray-500 truncate">admin@clinica.com</p>
              </div>
           )}
        </div>
        
        <button 
          onClick={() => navigate('/login')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full ${!isOpen && 'justify-center'}`}
        >
           <LogOut size={20} />
           {isOpen && <span className="text-sm font-medium">Cerrar Sesión</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
