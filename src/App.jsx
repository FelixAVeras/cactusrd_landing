import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  Wallet,
  CalendarDays,
  FileCheck2,
  UserPlus,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Clock,
  Layers,
  TrendingUp,
  Building2,
  Briefcase,
  ChevronRight,
  FileText,
  Calculator,
  ClipboardCheck,
  Search,
  Bell,
  Plus,
  MoreHorizontal,
  Download,
  Filter,
  Mail,
  Lock,
  Globe,
  Check,
  LayoutDashboard,
  LogOut,
  Eye,
  XCircle,
  CheckCheck,
  Sparkles,
  ArrowLeft,
  UserCheck,
  AlertCircle
} from 'lucide-react';

// --- BRAND PALETTE ---
// Cream: #F4F1DE | Terracotta: #E07A5F | Slate: #3D405B | Sage: #81B29A | Sand: #F2CC8F
// Deep Sage: #527C68 | White: #FFFFFF | Dark: #252525

const formatRD = (amount) =>
  new Intl.NumberFormat('es-DO', {
    style: 'currency',
    currency: 'DOP',
    maximumFractionDigits: 0,
  }).format(amount);

/**
 * Minimalist geometric SVG logo inspired by a cactus
 */
const CactusLogo = ({ variant = 'dark', size = 'md' }) => {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#F4F1DE' : '#3D405B';
  const accentColor = '#81B29A';
  const textColor = isLight ? 'text-[#F4F1DE]' : 'text-[#3D405B]';
  const dimensions = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`${dimensions} flex items-center justify-center rounded-lg ${isLight ? 'bg-[#527C68]/30' : 'bg-[#81B29A]/15'} border border-[#81B29A]/30`}>
        <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 26V7C16 5.89543 16.8954 5 18 5C19.1046 5 20 5.89543 20 7V26" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 17H11.5C10.1193 17 9 15.8807 9 14.5V11.5" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 14H22.5C23.8807 14 25 12.8807 25 11.5V9.5" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 26H24" stroke={isLight ? '#F2CC8F' : '#E07A5F'} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <span className={`font-bold tracking-tight text-lg ${textColor}`} style={{ letterSpacing: '-0.02em' }}>
        CACTUS<span className="text-[#81B29A]">RD</span>
      </span>
    </div>
  );
};

// --- INITIAL DEMO DATA ---
const INITIAL_EMPLOYEES = [
  { id: 'EMP-001', name: 'Laura Martínez', role: 'Directora de RRHH', dept: 'RRHH', salary: 115000, overtime: 0, startDate: '12 Ene 2023', email: 'l.martinez@cactusrd.do', cedula: '402-1234567-8', contract: 'Indefinido', status: 'Activo', vacationBalance: 14 },
  { id: 'EMP-002', name: 'Carlos Méndez', role: 'Desarrollador Senior', dept: 'Tecnología', salary: 145000, overtime: 6500, startDate: '04 Mar 2022', email: 'c.mendez@cactusrd.do', cedula: '001-9876543-2', contract: 'Indefinido', status: 'Activo', vacationBalance: 18 },
  { id: 'EMP-003', name: 'Ana Sofía Pérez', role: 'Gerente de Operaciones', dept: 'Operaciones', salary: 125000, overtime: 0, startDate: '18 Jul 2021', email: 'a.perez@cactusrd.do', cedula: '402-5544332-1', contract: 'Indefinido', status: 'Activo', vacationBalance: 12 },
  { id: 'EMP-004', name: 'Luis Eduardo Gómez', role: 'Analista Financiero', dept: 'Finanzas', salary: 78000, overtime: 3200, startDate: '09 Sep 2023', email: 'l.gomez@cactusrd.do', cedula: '001-4455667-9', contract: 'Indefinido', status: 'Activo', vacationBalance: 10 },
  { id: 'EMP-005', name: 'María Fernanda Ruiz', role: 'Ejecutiva de Ventas', dept: 'Ventas', salary: 65000, overtime: 4800, startDate: '22 Feb 2024', email: 'm.ruiz@cactusrd.do', cedula: '402-7788990-4', contract: 'Indefinido', status: 'Activo', vacationBalance: 14 },
  { id: 'EMP-006', name: 'Jorge Luis Peña', role: 'Ingeniero QA', dept: 'Tecnología', salary: 85000, overtime: 2100, startDate: '15 May 2024', email: 'j.pena@cactusrd.do', cedula: '001-3344556-7', contract: 'Indefinido', status: 'Activo', vacationBalance: 9 },
  { id: 'EMP-007', name: 'Diana Carolina Torres', role: 'Coordinadora de Logística', dept: 'Operaciones', salary: 72000, overtime: 5400, startDate: '01 Oct 2022', email: 'd.torres@cactusrd.do', cedula: '402-6677889-0', contract: 'Indefinido', status: 'Activo', vacationBalance: 16 },
  { id: 'EMP-008', name: 'Rafael Antonio Díaz', role: 'Especialista Comercial', dept: 'Ventas', salary: 68000, overtime: 3000, startDate: '11 Nov 2024', email: 'r.diaz@cactusrd.do', cedula: '001-2233445-6', contract: 'Indefinido', status: 'Activo', vacationBalance: 14 },
];

const INITIAL_VACATIONS = [
  { id: 'VAC-101', employee: 'Carlos Méndez', dept: 'Tecnología', type: 'Vacaciones', dates: '06 Ene - 10 Ene 2027', days: 5, balance: 18, status: 'Pendiente' },
  { id: 'VAC-102', employee: 'María Fernanda Ruiz', dept: 'Ventas', type: 'Permiso médico', dates: '03 Ene 2027', days: 1, balance: 14, status: 'Pendiente' },
  { id: 'VAC-103', employee: 'Luis Eduardo Gómez', dept: 'Finanzas', type: 'Vacaciones', dates: '15 Ene - 22 Ene 2027', days: 6, balance: 10, status: 'Pendiente' },
  { id: 'VAC-104', employee: 'Diana Carolina Torres', dept: 'Operaciones', type: 'Licencia personal', dates: '20 Ene - 21 Ene 2027', days: 2, balance: 16, status: 'Pendiente' },
  { id: 'VAC-105', employee: 'Ana Sofía Pérez', dept: 'Operaciones', type: 'Vacaciones', dates: '02 Dic - 06 Dic 2026', days: 5, balance: 12, status: 'Aprobado' },
];

const INITIAL_CANDIDATES = [
  { id: 'CAN-1', name: 'Camila Santana', role: 'Analista de RRHH', stage: 'Aplicados', score: '92%' },
  { id: 'CAN-2', name: 'Mateo Fernández', role: 'Desarrollador Frontend', stage: 'Aplicados', score: '88%' },
  { id: 'CAN-3', name: 'Valeria Ortiz', role: 'Analista de RRHH', stage: 'Entrevista', score: '95%' },
  { id: 'CAN-4', name: 'Andrés Castro', role: 'Ejecutivo Comercial', stage: 'Entrevista', score: '86%' },
  { id: 'CAN-5', name: 'Sofía Herrera', role: 'Diseñadora UI/UX', stage: 'Oferta', score: '96%' },
  { id: 'CAN-6', name: 'Diego Morales', role: 'Contador Senior', stage: 'Contratado', score: '94%' },
];

/**
 * Reusable Modal for Demo Request and Login (enters Demo App)
 */
const ActionModal = ({ isOpen, onClose, type, onLoginSuccess }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', size: '11-50' });
  const [loginEmail, setLoginEmail] = useState('admin@cactusrd.do');
  const [loginPassword, setLoginPassword] = useState('demo1234');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isDemo = type === 'demo';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isDemo) {
      setSubmitted(true);
    } else {
      onLoginSuccess(loginEmail || 'admin@cactusrd.do');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D405B]/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#3D405B]/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#3D405B]/10 bg-[#F4F1DE]/40">
          <CactusLogo size="sm" />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#3D405B]/60 hover:text-[#3D405B] hover:bg-[#3D405B]/5 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#81B29A]/20 flex items-center justify-center text-[#527C68]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#3D405B]">¡Solicitud recibida!</h3>
              <p className="text-sm text-[#252525]/70 leading-relaxed">
                Gracias, {formData.name || 'equipo'}. Nos pondremos en contacto contigo muy pronto para coordinar una demo personalizada de CactusRD.
              </p>
              <button
                onClick={onClose}
                className="w-full mt-2 py-2.5 px-4 bg-[#3D405B] text-white text-sm font-semibold rounded-xl hover:bg-[#3D405B]/90 transition-colors cursor-pointer"
              >
                Volver al sitio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-[#3D405B]">
                  {isDemo ? 'Solicita una demo personalizada' : 'Iniciar sesión en CactusRD'}
                </h3>
                <p className="text-sm text-[#252525]/65 mt-1">
                  {isDemo
                    ? 'Descubre cómo simplificar la gestión de RRHH de tu empresa.'
                    : 'Ingresa cualquier correo o usa la cuenta demo para explorar la plataforma.'}
                </p>
              </div>

              {isDemo && (
                <div>
                  <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Nombre completo</label>
                  <input
                    required
                    type="text"
                    placeholder="Ej. Laura Martínez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] text-[#252525]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Correo corporativo</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#3D405B]/40 absolute left-3.5 top-3" />
                  <input
                    required
                    type="email"
                    placeholder="nombre@tuempresa.com.do"
                    value={isDemo ? undefined : loginEmail}
                    onChange={(e) => !isDemo && setLoginEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] text-[#252525]"
                  />
                </div>
              </div>

              {!isDemo ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Contraseña</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#3D405B]/40 absolute left-3.5 top-3" />
                      <input
                        required
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] text-[#252525]"
                      />
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F4F1DE]/70 border border-[#3D405B]/10 flex items-center justify-between text-[11px] text-[#3D405B]">
                    <span>Demo prellenada: <strong>admin@cactusrd.do</strong> / <strong>demo1234</strong></span>
                    <Sparkles className="w-4 h-4 text-[#E07A5F] shrink-0" />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Empresa</label>
                    <input
                      required
                      type="text"
                      placeholder="Nombre de empresa"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] text-[#252525]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Empleados</label>
                    <select
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] text-[#252525]"
                    >
                      <option value="1-10">1 - 10</option>
                      <option value="11-50">11 - 50</option>
                      <option value="51-200">51 - 200</option>
                      <option value="200+">200+</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isDemo ? 'Enviar solicitud' : 'Entrar con cuenta demo'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * --- FULL INTERACTIVE DEMO APP DASHBOARD ---
 */
const DemoAppDashboard = ({ userEmail, onLogout }) => {
  const [activeSection, setActiveSection] = useState('resumen');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Interactive App State
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [empSearch, setEmpSearch] = useState('');
  const [empDeptFilter, setEmpDeptFilter] = useState('Todos');
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', role: '', dept: 'Tecnología', salary: '85000', email: '' });

  const [vacations, setVacations] = useState(INITIAL_VACATIONS);
  const [payrollPeriod, setPayrollPeriod] = useState('mensual');
  const [payrollStatus, setPayrollStatus] = useState('Borrador');

  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Calculations
  const pendingVacationsCount = vacations.filter((v) => v.status === 'Pendiente').length;
  const activeVacanciesCount = candidates.filter((c) => c.stage !== 'Contratado').length;

  const totalMonthlyBase = employees.reduce((acc, e) => acc + e.salary, 0);
  const totalOvertime = employees.reduce((acc, e) => acc + e.overtime, 0);
  const payrollDivisor = payrollPeriod === 'quincenal' ? 2 : 1;
  const periodGross = (totalMonthlyBase + totalOvertime) / payrollDivisor;
  const afpTotal = periodGross * 0.0287; // AFP empleado 2.87%
  const sfsTotal = periodGross * 0.0304; // SFS empleado 3.04%
  const isrTotal = periodGross * 0.042;  // ISR estimado demo
  const periodNet = periodGross - afpTotal - sfsTotal - isrTotal;

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchSearch =
        emp.name.toLowerCase().includes(empSearch.toLowerCase()) ||
        emp.role.toLowerCase().includes(empSearch.toLowerCase()) ||
        emp.id.toLowerCase().includes(empSearch.toLowerCase());
      const matchDept = empDeptFilter === 'Todos' || emp.dept === empDeptFilter;
      return matchSearch && matchDept;
    });
  }, [employees, empSearch, empDeptFilter]);

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const id = `EMP-00${employees.length + 1}`;
    const created = {
      id,
      name: newEmp.name,
      role: newEmp.role,
      dept: newEmp.dept,
      salary: Number(newEmp.salary) || 75000,
      overtime: 0,
      startDate: '28 Dic 2026',
      email: newEmp.email || `${newEmp.name.toLowerCase().replace(/\s+/g, '.')}@cactusrd.do`,
      cedula: '402-0000000-1',
      contract: 'Indefinido',
      status: 'Activo',
      vacationBalance: 14,
    };
    setEmployees([created, ...employees]);
    setNewEmp({ name: '', role: '', dept: 'Tecnología', salary: '85000', email: '' });
    setShowAddEmpModal(false);
    showToast(`Empleado ${created.name} agregado correctamente.`);
  };

  const handleVacationDecision = (id, status) => {
    setVacations((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
    showToast(`Solicitud ${status.toLowerCase()} con éxito.`);
  };

  const handleAdvanceCandidate = (id) => {
    const stages = ['Aplicados', 'Entrevista', 'Oferta', 'Contratado'];
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextIdx = Math.min(stages.indexOf(c.stage) + 1, stages.length - 1);
        return { ...c, stage: stages[nextIdx] };
      })
    );
    showToast('Candidato avanzado a la siguiente etapa.');
  };

  const navItems = [
    { id: 'resumen', label: 'Resumen', icon: LayoutDashboard },
    { id: 'empleados', label: 'Empleados', icon: Users, badge: employees.length },
    { id: 'nomina', label: 'Nómina', icon: Wallet },
    { id: 'vacaciones', label: 'Vacaciones y Permisos', icon: CalendarDays, badge: pendingVacationsCount > 0 ? pendingVacationsCount : null },
    { id: 'cumplimiento', label: 'Cumplimiento RD', icon: FileCheck2 },
    { id: 'reclutamiento', label: 'Reclutamiento', icon: UserPlus },
  ];

  const deptBreakdown = ['Tecnología', 'Operaciones', 'Ventas', 'Finanzas', 'RRHH'].map((dept) => {
    const count = employees.filter((e) => e.dept === dept).length;
    const pct = Math.round((count / Math.max(employees.length, 1)) * 100);
    const colors = { Tecnologia: '#81B29A', Tecnología: '#81B29A', Operaciones: '#3D405B', Ventas: '#E07A5F', Finanzas: '#F2CC8F', RRHH: '#527C68' };
    return { dept, count, pct, color: colors[dept] || '#81B29A' };
  });

  return (
    <div className="min-h-screen bg-[#F4F1DE]/55 text-[#252525] flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#3D405B] text-white text-sm font-medium shadow-xl border border-white/10 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#81B29A] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-[#3D405B]/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-[#3D405B]/10 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-[#3D405B]/8 flex items-center justify-between">
            <CactusLogo size="sm" />
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-[#3D405B]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-3">
            <div className="px-3 py-2 rounded-xl bg-[#F4F1DE]/70 border border-[#3D405B]/8 mb-4">
              <p className="text-[11px] font-bold text-[#3D405B] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
                Modo App Demo
              </p>
              <p className="text-[10px] text-[#252525]/65 mt-0.5 truncate">{userEmail}</p>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#81B29A]/15 text-[#527C68] font-semibold'
                        : 'text-[#3D405B]/75 hover:bg-[#F4F1DE]/60 hover:text-[#3D405B]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#527C68]' : 'text-[#3D405B]/50'}`} />
                      {item.label}
                    </span>
                    {item.badge !== null && item.badge !== undefined && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.id === 'vacaciones' ? 'bg-[#E07A5F]/15 text-[#E07A5F]' : 'bg-[#3D405B]/8 text-[#3D405B]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-[#3D405B]/10 space-y-2">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#3D405B]/15 text-xs font-semibold text-[#3D405B] hover:bg-[#F4F1DE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a la landing
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#E07A5F] hover:bg-[#E07A5F]/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-[#3D405B]/10 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-[#3D405B] hover:bg-[#F4F1DE]">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-[#3D405B]">
                {navItems.find((n) => n.id === activeSection)?.label}
              </h1>
              <p className="text-[11px] text-[#252525]/55 hidden sm:block">
                CactusRD Workspace · República Dominicana
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F1DE] hover:bg-[#F2CC8F]/40 text-xs font-semibold text-[#3D405B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a la landing
            </button>
            <div className="w-8 h-8 rounded-full bg-[#3D405B] text-[#F4F1DE] font-bold text-xs flex items-center justify-center">
              AD
            </div>
          </div>
        </header>

        {/* Dynamic Section Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* --- 1. RESUMEN --- */}
          {activeSection === 'resumen' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#252525]/60">Total empleados activos</span>
                    <div className="p-2 rounded-xl bg-[#81B29A]/15 text-[#527C68]"><Users className="w-4 h-4" /></div>
                  </div>
                  <p className="text-3xl font-bold text-[#3D405B]">{employees.length}</p>
                  <p className="text-xs text-[#527C68] mt-1 font-medium">5 departamentos activos</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#252525]/60">Nómina del período</span>
                    <div className="p-2 rounded-xl bg-[#3D405B]/10 text-[#3D405B]"><Wallet className="w-4 h-4" /></div>
                  </div>
                  <p className="text-2xl font-bold text-[#3D405B]">{formatRD(totalMonthlyBase + totalOvertime)}</p>
                  <p className="text-xs text-[#252525]/55 mt-1">Estado: <strong className="text-[#3D405B]">{payrollStatus}</strong></p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#252525]/60">Solicitudes pendientes</span>
                    <div className="p-2 rounded-xl bg-[#F2CC8F]/35 text-[#3D405B]"><CalendarDays className="w-4 h-4" /></div>
                  </div>
                  <p className="text-3xl font-bold text-[#3D405B]">{pendingVacationsCount}</p>
                  <p className="text-xs text-[#E07A5F] mt-1 font-medium">Requieren aprobación</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#252525]/60">Candidatos activos</span>
                    <div className="p-2 rounded-xl bg-[#E07A5F]/15 text-[#E07A5F]"><UserPlus className="w-4 h-4" /></div>
                  </div>
                  <p className="text-3xl font-bold text-[#3D405B]">{activeVacanciesCount}</p>
                  <p className="text-xs text-[#252525]/55 mt-1">En proceso de selección</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Dept Distribution */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#3D405B]/10 shadow-sm">
                  <h3 className="text-sm font-bold text-[#3D405B] mb-1">Distribución por departamento</h3>
                  <p className="text-xs text-[#252525]/55 mb-5">Porcentaje de colaboradores activos</p>
                  <div className="space-y-4">
                    {deptBreakdown.map((d) => (
                      <div key={d.dept} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-semibold text-[#3D405B]">{d.dept}</span>
                          <span className="text-[#252525]/65">{d.count} emp. ({d.pct}%)</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-[#F4F1DE] overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${d.pct}%`, backgroundColor: d.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payroll Bars */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#3D405B]/10 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#3D405B] mb-1">Evolución de nómina</h3>
                    <p className="text-xs text-[#252525]/55 mb-4">Últimos 6 meses en RD$</p>
                  </div>
                  <div className="flex items-end justify-between gap-3 h-40 pt-2">
                    {[
                      { m: 'Jul', h: '55%', c: '#81B29A' },
                      { m: 'Ago', h: '60%', c: '#81B29A' },
                      { m: 'Sep', h: '65%', c: '#3D405B' },
                      { m: 'Oct', h: '62%', c: '#81B29A' },
                      { m: 'Nov', h: '70%', c: '#3D405B' },
                      { m: 'Dic', h: '94%', c: '#E07A5F' },
                    ].map((bar) => (
                      <div key={bar.m} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full max-w-[40px] rounded-t-lg transition-all" style={{ height: bar.h, backgroundColor: bar.c }} />
                        <span className="text-xs font-medium text-[#252525]/65">{bar.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-2xl border border-[#3D405B]/10 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-[#3D405B]/8">
                  <h3 className="text-sm font-bold text-[#3D405B]">Actividad reciente</h3>
                </div>
                <div className="divide-y divide-[#3D405B]/6">
                  {[
                    { title: 'Nómina mensual actualizada', desc: `Estado actual: ${payrollStatus} · ${employees.length} empleados incluidos`, time: 'Ahora', tag: 'Nómina' },
                    { title: 'Solicitudes de vacaciones pendientes', desc: `${pendingVacationsCount} solicitudes esperan tu revisión`, time: 'Hoy', tag: 'Vacaciones' },
                    { title: 'Borradores TSS y DGT-3 listos para simulación', desc: 'Módulo de cumplimiento laboral dominicano', time: 'Ayer', tag: 'Cumplimiento RD' },
                  ].map((item, i) => (
                    <div key={i} className="px-6 py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#3D405B]">{item.title}</p>
                        <p className="text-xs text-[#252525]/60">{item.desc}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F4F1DE] text-[#3D405B] text-[11px] font-semibold shrink-0">{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* --- 2. EMPLEADOS --- */}
          {activeSection === 'empleados' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-[#3D405B]/45 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Buscar por nombre, cargo o código..."
                      value={empSearch}
                      onChange={(e) => setEmpSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#3D405B]/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#81B29A]"
                    />
                  </div>
                  <select
                    value={empDeptFilter}
                    onChange={(e) => setEmpDeptFilter(e.target.value)}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#3D405B]/12 text-sm font-medium text-[#3D405B] focus:outline-none focus:ring-2 focus:ring-[#81B29A]"
                  >
                    <option value="Todos">Todos los departamentos</option>
                    <option value="Tecnología">Tecnología</option>
                    <option value="Operaciones">Operaciones</option>
                    <option value="Ventas">Ventas</option>
                    <option value="Finanzas">Finanzas</option>
                    <option value="RRHH">RRHH</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowAddEmpModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Nuevo empleado
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className={`${selectedEmp ? 'xl:col-span-8' : 'xl:col-span-12'} bg-white rounded-2xl border border-[#3D405B]/10 shadow-sm overflow-x-auto`}>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#3D405B]/10 bg-[#F4F1DE]/40 text-[11px] font-bold uppercase text-[#3D405B]/70">
                        <th className="py-3 px-4">Empleado</th>
                        <th className="py-3 px-4">Departamento</th>
                        <th className="py-3 px-4">Salario mensual</th>
                        <th className="py-3 px-4">Estado</th>
                        <th className="py-3 px-4 text-right">Expediente</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3D405B]/6 text-sm">
                      {filteredEmployees.map((emp) => (
                        <tr
                          key={emp.id}
                          onClick={() => setSelectedEmp(emp)}
                          className={`hover:bg-[#F4F1DE]/35 cursor-pointer transition-colors ${selectedEmp?.id === emp.id ? 'bg-[#81B29A]/10' : ''}`}
                        >
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[#3D405B]">{emp.name}</p>
                            <p className="text-xs text-[#252525]/55">{emp.role} · {emp.id}</p>
                          </td>
                          <td className="py-3 px-4 text-[#252525]/75">{emp.dept}</td>
                          <td className="py-3 px-4 font-semibold text-[#3D405B]">{formatRD(emp.salary)}</td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#81B29A]/20 text-[#527C68] text-xs font-semibold">{emp.status}</span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D405B] hover:text-[#527C68]">
                              <Eye className="w-3.5 h-3.5" /> Ver
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Lateral Expediente Panel */}
                {selectedEmp && (
                  <div className="xl:col-span-4 bg-white rounded-2xl border border-[#3D405B]/12 shadow-md p-6 space-y-5 animate-fadeIn">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#3D405B] text-[#F4F1DE] font-bold flex items-center justify-center">
                          {selectedEmp.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <h3 className="font-bold text-[#3D405B]">{selectedEmp.name}</h3>
                          <p className="text-xs font-semibold text-[#527C68]">{selectedEmp.role}</p>
                        </div>
                      </div>
                      <button onClick={() => setSelectedEmp(null)} className="p-1 text-[#3D405B]/50 hover:text-[#3D405B]">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs pt-3 border-t border-[#3D405B]/8">
                      <div className="flex justify-between"><span className="text-[#252525]/60">Código</span><span className="font-semibold text-[#3D405B]">{selectedEmp.id}</span></div>
                      <div className="flex justify-between"><span className="text-[#252525]/60">Cédula</span><span className="font-semibold text-[#3D405B]">{selectedEmp.cedula}</span></div>
                      <div className="flex justify-between"><span className="text-[#252525]/60">Correo</span><span className="font-semibold text-[#3D405B]">{selectedEmp.email}</span></div>
                      <div className="flex justify-between"><span className="text-[#252525]/60">Ingreso</span><span className="font-semibold text-[#3D405B]">{selectedEmp.startDate}</span></div>
                      <div className="flex justify-between"><span className="text-[#252525]/60">Contrato</span><span className="font-semibold text-[#3D405B]">{selectedEmp.contract}</span></div>
                      <div className="flex justify-between"><span className="text-[#252525]/60">Balance vacaciones</span><span className="font-semibold text-[#527C68]">{selectedEmp.vacationBalance} días</span></div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#F4F1DE]/60 border border-[#3D405B]/8">
                      <p className="text-[11px] font-bold text-[#3D405B] mb-2">Documentos digitales</p>
                      <ul className="space-y-1.5 text-xs text-[#252525]/75">
                        <li className="flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-[#81B29A]" /> Contrato firmado.pdf</li>
                        <li className="flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-[#81B29A]" /> Registro TSS.pdf</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Add Employee Modal */}
              {showAddEmpModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D405B]/60 backdrop-blur-sm">
                  <form onSubmit={handleAddEmployee} className="w-full max-w-md bg-white rounded-2xl p-6 space-y-4 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#3D405B]">Agregar nuevo empleado</h3>
                      <button type="button" onClick={() => setShowAddEmpModal(false)}><X className="w-5 h-5 text-[#3D405B]/60" /></button>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#3D405B] mb-1">Nombre completo</label>
                      <input required value={newEmp.name} onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })} placeholder="Ej. Pedro Sánchez" className="w-full px-3.5 py-2 rounded-xl border border-[#3D405B]/15 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#3D405B] mb-1">Cargo</label>
                      <input required value={newEmp.role} onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })} placeholder="Ej. Analista de Datos" className="w-full px-3.5 py-2 rounded-xl border border-[#3D405B]/15 text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#3D405B] mb-1">Departamento</label>
                        <select value={newEmp.dept} onChange={(e) => setNewEmp({ ...newEmp, dept: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#3D405B]/15 text-sm">
                          <option>Tecnología</option><option>Operaciones</option><option>Ventas</option><option>Finanzas</option><option>RRHH</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#3D405B] mb-1">Salario (RD$)</label>
                        <input required type="number" value={newEmp.salary} onChange={(e) => setNewEmp({ ...newEmp, salary: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#3D405B]/15 text-sm" />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-2.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold cursor-pointer">
                      Guardar empleado
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* --- 3. NÓMINA --- */}
          {activeSection === 'nomina' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPayrollPeriod('quincenal')}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${payrollPeriod === 'quincenal' ? 'bg-[#3D405B] text-white' : 'bg-[#F4F1DE] text-[#3D405B]'}`}
                  >
                    Quincenal
                  </button>
                  <button
                    onClick={() => setPayrollPeriod('mensual')}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${payrollPeriod === 'mensual' ? 'bg-[#3D405B] text-white' : 'bg-[#F4F1DE] text-[#3D405B]'}`}
                  >
                    Mensual
                  </button>
                  <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold ${payrollStatus === 'Procesado' ? 'bg-[#81B29A]/20 text-[#527C68]' : 'bg-[#F2CC8F]/40 text-[#3D405B]'}`}>
                    {payrollStatus}
                  </span>
                </div>

                <button
                  onClick={() => {
                    const next = payrollStatus === 'Borrador' ? 'Revisado' : 'Procesado';
                    setPayrollStatus(next);
                    showToast(`Nómina marcada como "${next}".`);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4" />
                  {payrollStatus === 'Procesado' ? 'Período procesado' : payrollStatus === 'Revisado' ? 'Marcar como Procesado' : 'Marcar como Revisado'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">Total Bruto ({payrollPeriod})</p>
                  <p className="text-2xl font-bold text-[#3D405B] mt-1">{formatRD(periodGross)}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">AFP (2.87%)</p>
                  <p className="text-2xl font-bold text-[#E07A5F] mt-1">- {formatRD(afpTotal)}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">SFS (3.04%) + ISR est.</p>
                  <p className="text-2xl font-bold text-[#E07A5F] mt-1">- {formatRD(sfsTotal + isrTotal)}</p>
                </div>
                <div className="bg-[#3D405B] text-[#F4F1DE] p-5 rounded-2xl shadow-md">
                  <p className="text-xs text-[#F4F1DE]/75">Neto a pagar</p>
                  <p className="text-2xl font-bold text-[#F2CC8F] mt-1">{formatRD(periodNet)}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#3D405B]/10 shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#3D405B]/10 bg-[#F4F1DE]/40 text-[11px] font-bold uppercase text-[#3D405B]/70">
                      <th className="py-3 px-4">Empleado</th>
                      <th className="py-3 px-4">Salario base</th>
                      <th className="py-3 px-4">Horas extras</th>
                      <th className="py-3 px-4">AFP + SFS</th>
                      <th className="py-3 px-4 text-right">Neto período</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3D405B]/6 text-sm">
                    {employees.map((e) => {
                      const gross = (e.salary + e.overtime) / payrollDivisor;
                      const ded = gross * (0.0287 + 0.0304 + 0.042);
                      return (
                        <tr key={e.id} className="hover:bg-[#F4F1DE]/25">
                          <td className="py-3 px-4 font-semibold text-[#3D405B]">{e.name}</td>
                          <td className="py-3 px-4">{formatRD(e.salary / payrollDivisor)}</td>
                          <td className="py-3 px-4 text-[#527C68]">{formatRD(e.overtime / payrollDivisor)}</td>
                          <td className="py-3 px-4 text-[#E07A5F]">- {formatRD(ded)}</td>
                          <td className="py-3 px-4 text-right font-bold text-[#3D405B]">{formatRD(gross - ded)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- 4. VACACIONES Y PERMISOS --- */}
          {activeSection === 'vacaciones' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">Pendientes</p>
                  <p className="text-2xl font-bold text-[#E07A5F] mt-1">{pendingVacationsCount}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">Aprobadas</p>
                  <p className="text-2xl font-bold text-[#527C68] mt-1">{vacations.filter((v) => v.status === 'Aprobado').length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#3D405B]/10">
                  <p className="text-xs text-[#252525]/60">Balance promedio del equipo</p>
                  <p className="text-2xl font-bold text-[#3D405B] mt-1">13.4 días</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#3D405B]/10 shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#3D405B]/10 bg-[#F4F1DE]/40 text-[11px] font-bold uppercase text-[#3D405B]/70">
                      <th className="py-3 px-4">Empleado</th>
                      <th className="py-3 px-4">Tipo / Fechas</th>
                      <th className="py-3 px-4">Balance</th>
                      <th className="py-3 px-4">Estado</th>
                      <th className="py-3 px-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3D405B]/6 text-sm">
                    {vacations.map((v) => (
                      <tr key={v.id} className="hover:bg-[#F4F1DE]/25">
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#3D405B]">{v.employee}</p>
                          <p className="text-xs text-[#252525]/55">{v.dept}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-[#3D405B]">{v.type}</p>
                          <p className="text-xs text-[#252525]/60">{v.dates} ({v.days} d)</p>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#3D405B]">{v.balance} días</td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            v.status === 'Aprobado' ? 'bg-[#81B29A]/20 text-[#527C68]' : v.status === 'Rechazado' ? 'bg-[#E07A5F]/20 text-[#E07A5F]' : 'bg-[#F2CC8F]/40 text-[#3D405B]'
                          }`}>
                            {v.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {v.status === 'Pendiente' ? (
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => handleVacationDecision(v.id, 'Aprobado')}
                                className="px-3 py-1.5 rounded-lg bg-[#81B29A] hover:bg-[#527C68] text-white text-xs font-semibold cursor-pointer"
                              >
                                Aprobar
                              </button>
                              <button
                                onClick={() => handleVacationDecision(v.id, 'Rechazado')}
                                className="px-3 py-1.5 rounded-lg border border-[#E07A5F]/40 text-[#E07A5F] hover:bg-[#E07A5F]/10 text-xs font-semibold cursor-pointer"
                              >
                                Rechazar
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-[#252525]/45">Gestionada</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- 5. CUMPLIMIENTO RD --- */}
          {activeSection === 'cumplimiento' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
              {[
                { title: 'TSS (Autodeterminación)', desc: 'Genera el archivo estructurado de novedades y aportes para la Tesorería de la Seguridad Social.', status: 'Listo para generar', btn: 'Generar archivo TSS' },
                { title: 'Formularios DGT-2 y DGT-3', desc: 'Planilla de personal fijo y móvil adaptada a los requerimientos del Ministerio de Trabajo.', status: 'Borrador actualizado', btn: 'Descargar DGT-3' },
                { title: 'Regalía Pascual', desc: 'Cálculo estimado del salario de Navidad (duodécima parte de lo devengado en el año).', status: 'Cálculo estimado listo', btn: 'Exportar resumen' },
                { title: 'Prestaciones Laborales', desc: 'Simulador de preaviso, cesantía, vacaciones no disfrutadas y proporción de regalía.', status: 'Disponible', btn: 'Generar hoja de cálculo' },
              ].map((card, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-[#3D405B]/10 shadow-sm flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#3D405B] text-[#F2CC8F] flex items-center justify-center">
                        <FileCheck2 className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#81B29A]/15 text-[#527C68] text-[11px] font-semibold">
                        {card.status}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#3D405B]">{card.title}</h3>
                    <p className="text-sm text-[#252525]/70 mt-1.5 leading-relaxed">{card.desc}</p>
                  </div>
                  <button
                    onClick={() => showToast(`${card.title} generado (simulación de descarga).`)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F4F1DE] hover:bg-[#81B29A] hover:text-white text-[#3D405B] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {card.btn}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* --- 6. RECLUTAMIENTO --- */}
          {activeSection === 'reclutamiento' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 animate-fadeIn">
              {['Aplicados', 'Entrevista', 'Oferta', 'Contratado'].map((stage) => {
                const stageCards = candidates.filter((c) => c.stage === stage);
                const stageColor = stage === 'Contratado' ? '#81B29A' : stage === 'Oferta' ? '#F2CC8F' : stage === 'Entrevista' ? '#E07A5F' : '#3D405B';
                return (
                  <div key={stage} className="bg-white/80 rounded-2xl border border-[#3D405B]/10 p-4 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#3D405B]/8">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stageColor }} />
                        <h3 className="text-sm font-bold text-[#3D405B]">{stage}</h3>
                      </div>
                      <span className="text-xs font-bold text-[#252525]/55">{stageCards.length}</span>
                    </div>

                    <div className="space-y-3">
                      {stageCards.map((cand) => (
                        <div key={cand.id} className="p-4 rounded-xl bg-white border border-[#3D405B]/10 shadow-sm space-y-3">
                          <div>
                            <p className="text-sm font-bold text-[#3D405B]">{cand.name}</p>
                            <p className="text-xs text-[#252525]/60">{cand.role}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F4F1DE] text-[#3D405B]">
                              Match {cand.score}
                            </span>
                            {stage !== 'Contratado' && (
                              <button
                                onClick={() => handleAdvanceCandidate(cand.id)}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#527C68] hover:underline cursor-pointer"
                              >
                                Avanzar <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

/**
 * Interactive Hero Dashboard Mockup (on Landing Page)
 */
const HeroDashboardMockup = () => {
  const [activeSidebar, setActiveSidebar] = useState('inicio');

  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: LayoutDashboard },
    { id: 'empleados', label: 'Empleados', icon: Users },
    { id: 'nomina', label: 'Nómina', icon: Wallet },
    { id: 'vacaciones', label: 'Vacaciones', icon: CalendarDays },
    { id: 'reclutamiento', label: 'Reclutamiento', icon: UserPlus },
    { id: 'cumplimiento', label: 'Cumplimiento DR', icon: FileCheck2 },
    { id: 'reportes', label: 'Reportes', icon: BarChart3 },
  ];

  const departments = [
    { name: 'Tecnología', count: 28, pct: 80, color: '#81B29A' },
    { name: 'Operaciones', count: 22, pct: 64, color: '#3D405B' },
    { name: 'Ventas', count: 16, pct: 48, color: '#E07A5F' },
    { name: 'Finanzas', count: 12, pct: 35, color: '#F2CC8F' },
    { name: 'RRHH', count: 8, pct: 24, color: '#527C68' },
  ];

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl bg-white shadow-[0_24px_70px_-15px_rgba(61,64,91,0.18)] border border-[#3D405B]/12 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#3D405B] text-white/90">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F2CC8F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#81B29A]" />
          </div>
          <span className="ml-3 text-[11px] font-medium text-[#F4F1DE]/70 hidden sm:inline">
            app.cactusrd.com / panel-principal
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Bell className="w-3.5 h-3.5 text-[#F4F1DE]/80" />
          <div className="w-6 h-6 rounded-full bg-[#81B29A] text-[#3D405B] font-bold text-[10px] flex items-center justify-center">LM</div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row min-h-[420px] bg-[#F4F1DE]/30">
        <aside className="hidden md:flex flex-col w-52 bg-white border-r border-[#3D405B]/10 p-3 shrink-0">
          <div className="px-2 py-2 mb-3"><CactusLogo size="sm" /></div>
          <nav className="space-y-1 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSidebar === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSidebar(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isActive ? 'bg-[#81B29A]/15 text-[#527C68] font-semibold' : 'text-[#3D405B]/70 hover:bg-[#F4F1DE]/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#527C68]' : 'text-[#3D405B]/50'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Empleados activos', val: '86', sub: '5 áreas' },
              { label: 'Nómina del período', val: 'RD$ 2.4M', sub: 'En revisión' },
              { label: 'Vacaciones pendientes', val: '4', sub: 'Por aprobar' },
              { label: 'Vacantes activas', val: '6', sub: '24 candidatos' },
            ].map((kpi, i) => (
              <div key={i} className="bg-white p-3.5 rounded-xl border border-[#3D405B]/8 shadow-sm">
                <p className="text-[11px] font-medium text-[#252525]/60">{kpi.label}</p>
                <p className="text-xl font-bold text-[#3D405B] mt-1">{kpi.val}</p>
                <p className="text-[10px] font-medium text-[#527C68] mt-0.5">{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#3D405B]/8 shadow-sm space-y-2.5">
              <h4 className="text-xs font-bold text-[#3D405B] mb-2">Empleados por departamento</h4>
              {departments.map((d) => (
                <div key={d.name} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-[#3D405B]">{d.name}</span>
                    <span className="text-[#252525]/60 font-semibold">{d.count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F4F1DE] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${d.pct}%`, backgroundColor: d.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#3D405B]/8 shadow-sm flex flex-col justify-between">
              <h4 className="text-xs font-bold text-[#3D405B] mb-3">Evolución de nómina</h4>
              <div className="flex items-end justify-between gap-2 h-28 pt-2">
                {[
                  { m: 'Jul', h: '55%', c: '#81B29A' },
                  { m: 'Ago', h: '62%', c: '#81B29A' },
                  { m: 'Sep', h: '66%', c: '#3D405B' },
                  { m: 'Oct', h: '64%', c: '#81B29A' },
                  { m: 'Nov', h: '72%', c: '#3D405B' },
                  { m: 'Dic', h: '92%', c: '#E07A5F' },
                ].map((bar) => (
                  <div key={bar.m} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full max-w-[30px] rounded-t-md" style={{ height: bar.h, backgroundColor: bar.c }} />
                    <span className="text-[10px] text-[#252525]/60">{bar.m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

/**
 * Interactive Product Showcase Section with 5 Tabs
 */
const ProductShowcaseTabs = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const tabs = [
    { id: 'dashboard', label: 'Dashboard principal', icon: LayoutDashboard },
    { id: 'expediente', label: 'Expediente de empleado', icon: FileText },
    { id: 'vacaciones', label: 'Gestión de vacaciones', icon: CalendarDays },
    { id: 'nomina', label: 'Nómina', icon: Wallet },
    { id: 'reclutamiento', label: 'Reclutamiento', icon: UserPlus },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                isActive ? 'bg-[#3D405B] text-white border-[#3D405B] shadow-md' : 'bg-white text-[#3D405B]/80 border-[#3D405B]/12 hover:bg-[#F4F1DE]/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#81B29A]' : 'text-[#3D405B]/50'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-[#3D405B]/12 shadow-xl overflow-hidden max-w-5xl mx-auto p-6 sm:p-8 min-h-[260px]">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8"><p className="text-xs text-[#252525]/60">Plantilla activa</p><p className="text-2xl font-bold text-[#3D405B] mt-1">86 colaboradores</p></div>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8"><p className="text-xs text-[#252525]/60">Próximo cierre de nómina</p><p className="text-2xl font-bold text-[#3D405B] mt-1">30 Dic</p></div>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8"><p className="text-xs text-[#252525]/60">Cumplimiento RD</p><p className="text-2xl font-bold text-[#527C68] mt-1">Al día</p></div>
          </div>
        )}
        {activeTab === 'expediente' && (
          <div className="flex flex-col sm:flex-row gap-6 items-center animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-[#3D405B] text-[#F4F1DE] font-bold text-xl flex items-center justify-center shrink-0">AP</div>
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-lg font-bold text-[#3D405B]">Ana Sofía Pérez · Gerente de Operaciones</h4>
              <p className="text-sm text-[#252525]/70">Contratos firmados, cédula, registro TSS, historial laboral y evaluaciones centralizadas en un solo expediente digital.</p>
            </div>
          </div>
        )}
        {activeTab === 'vacaciones' && (
          <div className="space-y-3 animate-fadeIn">
            <p className="text-sm font-bold text-[#3D405B]">Flujo ágil de aprobaciones y balances en tiempo real</p>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40 flex justify-between items-center text-sm"><span className="font-semibold text-[#3D405B]">Carlos Méndez · Vacaciones (5 días)</span><span className="px-2.5 py-0.5 rounded-full bg-[#81B29A]/20 text-[#527C68] text-xs font-bold">Aprobado</span></div>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40 flex justify-between items-center text-sm"><span className="font-semibold text-[#3D405B]">María Fernanda Ruiz · Permiso médico</span><span className="px-2.5 py-0.5 rounded-full bg-[#F2CC8F]/40 text-[#3D405B] text-xs font-bold">Pendiente</span></div>
          </div>
        )}
        {activeTab === 'nomina' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40"><p className="text-xs text-[#252525]/60">Salarios base</p><p className="text-xl font-bold text-[#3D405B] mt-1">RD$ 2,120,000</p></div>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40"><p className="text-xs text-[#252525]/60">Horas extras</p><p className="text-xl font-bold text-[#527C68] mt-1">RD$ 284,500</p></div>
            <div className="p-4 rounded-xl bg-[#F4F1DE]/40"><p className="text-xs text-[#252525]/60">Deducciones (AFP/SFS/ISR)</p><p className="text-xl font-bold text-[#E07A5F] mt-1">RD$ 198,200</p></div>
          </div>
        )}
        {activeTab === 'reclutamiento' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
            {['Aplicados (12)', 'Entrevista (5)', 'Oferta enviada (2)'].map((col) => (
              <div key={col} className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8">
                <p className="text-xs font-bold text-[#3D405B]">{col}</p>
                <p className="text-xs text-[#252525]/60 mt-1">Seguimiento por etapas Kanban y evaluación de candidatos.</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Main App: Switches cleanly between Landing Page and Interactive Demo App
 */
export default function App() {
  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'app'
  const [userEmail, setUserEmail] = useState('admin@cactusrd.do');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalState, setModalState] = useState({ open: false, type: 'demo' });
  const [scrolled, setScrolled] = useState(false);

  // Pricing interactive state
  const [billingCycle, setBillingCycle] = useState('mensual'); // 'mensual' | 'anual'
  const [calcEmployees, setCalcEmployees] = useState(25);

  const isAnnual = billingCycle === 'anual';
  const starterBase = isAnnual ? 23 : 29;
  const starterPerEmp = isAnnual ? 2.0 : 2.5;
  const growthBase = isAnnual ? 47 : 59;
  const growthPerEmp = isAnnual ? 2.8 : 3.5;

  const estimatedPlan = useMemo(() => {
    if (calcEmployees <= 15) {
      return {
        name: 'Starter (Pymes)',
        total: starterBase + calcEmployees * starterPerEmp,
        isCustom: false,
        detail: `US$${starterBase} base + ${calcEmployees} × US$${starterPerEmp.toFixed(2)}`,
      };
    }
    if (calcEmployees <= 100) {
      return {
        name: 'Growth (Crecimiento)',
        total: growthBase + calcEmployees * growthPerEmp,
        isCustom: false,
        detail: `US$${growthBase} base + ${calcEmployees} × US$${growthPerEmp.toFixed(2)}`,
      };
    }
    return {
      name: 'Enterprise (Corporativo)',
      total: null,
      isCustom: true,
      detail: 'Tarifa por volumen desde ~US$4.50 / emp.',
    };
  }, [calcEmployees, starterBase, starterPerEmp, growthBase, growthPerEmp]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openModal = (type) => {
    setModalState({ open: true, type });
    setMobileMenuOpen(false);
  };

  const handleLoginSuccess = (email) => {
    setUserEmail(email);
    setModalState({ open: false, type: 'login' });
    setViewMode('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewMode === 'app') {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          html { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
          .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        `}</style>
        <DemoAppDashboard
          userEmail={userEmail}
          onLogout={() => {
            setViewMode('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </>
    );
  }

  const benefits = [
    { title: 'Todo centralizado', description: 'Mantén toda la información de tus empleados, contratos y documentos organizada en un solo lugar.', icon: Layers, accent: 'bg-[#81B29A]/15 text-[#527C68]' },
    { title: 'Procesos automatizados', description: 'Reduce tareas repetitivas, hojas de cálculo sueltas y simplifica las operaciones diarias de Recursos Humanos.', icon: Clock, accent: 'bg-[#3D405B]/10 text-[#3D405B]' },
    { title: 'Información en tiempo real', description: 'Consulta indicadores clave y reportes claros para tomar mejores decisiones sobre tu talento.', icon: TrendingUp, accent: 'bg-[#F2CC8F]/35 text-[#3D405B]' },
    { title: 'Cumplimiento laboral', description: 'Organiza tus procesos administrativos y obligaciones laborales dominicanas con mayor tranquilidad.', icon: ShieldCheck, accent: 'bg-[#E07A5F]/15 text-[#E07A5F]' },
  ];

  const modules = [
    { title: 'Gestión de empleados', icon: Users, items: ['Expedientes digitales', 'Información personal y laboral', 'Historial de empleados', 'Documentos y contratos', 'Organigramas'] },
    { title: 'Nómina', icon: Wallet, items: ['Gestión de salarios', 'Deducciones y retenciones', 'Horas extras', 'Bonificaciones', 'Historial de pagos', 'Reportes de nómina'] },
    { title: 'Vacaciones y permisos', icon: CalendarDays, items: ['Solicitudes en línea', 'Flujos de aprobaciones', 'Cálculo de balances', 'Calendario de ausencias'] },
    { title: 'Cumplimiento laboral dominicano', icon: FileCheck2, highlight: true, items: ['Gestión de información para TSS', 'Formularios DGT-2 y DGT-3', 'Regalía pascual', 'Prestaciones laborales', 'Hojas de cierre', 'Documentación laboral'] },
    { title: 'Reclutamiento y selección', icon: UserPlus, items: ['Publicación de vacantes', 'Gestión de candidatos', 'Etapas de selección', 'Entrevistas y evaluaciones', 'Contratación'] },
    { title: 'Reportes y analítica', icon: BarChart3, items: ['Indicadores de Recursos Humanos', 'Rotación de personal', 'Costos de nómina', 'Ausentismo', 'Reportes administrativos'] },
  ];

  const drComplianceItems = [
    { title: 'TSS', desc: 'Organiza la información para la autodeterminación y novedades de la Tesorería de la Seguridad Social.', icon: ShieldCheck },
    { title: 'DGT-2 y DGT-3', desc: 'Prepara y estructura los datos necesarios para las planillas de personal fijo y móvil.', icon: FileText },
    { title: 'Regalía pascual', desc: 'Simplifica el cálculo y seguimiento del salario de Navidad para cada colaborador.', icon: Calculator },
    { title: 'Prestaciones laborales', desc: 'Estima preaviso, cesantía y derechos adquiridos con criterios claros y ordenados.', icon: ClipboardCheck },
    { title: 'Hojas de cierre', desc: 'Mantén un control documental estructurado en los procesos de desvinculación.', icon: FileCheck2 },
  ];

  const companyProfiles = [
    { title: 'Pequeñas empresas', desc: 'Organiza tu equipo desde el inicio sin depender de hojas de cálculo dispersas ni procesos complejos.', icon: Building2, points: ['Expedientes digitales claros', 'Control simple de vacaciones', 'Base lista para crecer'] },
    { title: 'Empresas en crecimiento', desc: 'Estandariza la operación de RRHH, automatiza tareas clave y gana visibilidad sobre tu nómina.', icon: TrendingUp, points: ['Gestión de nómina estructurada', 'Procesos de reclutamiento ordenados', 'Indicadores en tiempo real'] },
    { title: 'Departamentos de Recursos Humanos', desc: 'Libera tiempo operativo para enfocarte en cultura, desarrollo y retención de talento.', icon: Briefcase, points: ['Flujos de aprobación centralizados', 'Preparación de documentación laboral', 'Reportes administrativos'] },
  ];

  return (
    <div className="min-h-screen bg-[#F4F1DE] text-[#252525] font-sans antialiased selection:bg-[#81B29A]/30 selection:text-[#3D405B]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        html { scroll-behavior: smooth; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.35s ease-out forwards; }
      `}</style>

      {/* NAVBAR */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled ? 'bg-[#F4F1DE]/90 backdrop-blur-md border-b border-[#3D405B]/10 shadow-sm' : 'bg-[#F4F1DE]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3.5">
          <a href="#"><CactusLogo size="md" /></a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D405B]/80">
            <a href="#plataforma" className="hover:text-[#3D405B] transition-colors">Plataforma</a>
            <a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Soluciones</a>
            <a href="#funcionalidades" className="hover:text-[#3D405B] transition-colors">Funcionalidades</a>
            <a href="#precios" className="hover:text-[#3D405B] transition-colors">Precios</a>
            <a href="#cumplimiento" className="hover:text-[#3D405B] transition-colors">Recursos</a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => openModal('login')} className="text-sm font-semibold text-[#3D405B] hover:text-[#527C68] transition-colors cursor-pointer">
              Iniciar sesión
            </button>
            <button onClick={() => openModal('demo')} className="px-4 py-2.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer">
              Solicitar una demo
            </button>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg text-[#3D405B]" aria-label="Abrir menú">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#3D405B]/10 px-4 pt-2 pb-5 space-y-3 shadow-lg animate-fadeIn">
            <a href="#plataforma" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Plataforma</a>
            <a href="#soluciones" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Soluciones</a>
            <a href="#funcionalidades" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Funcionalidades</a>
            <a href="#precios" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Precios</a>
            <a href="#cumplimiento" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Recursos</a>
            <div className="pt-3 border-t border-[#3D405B]/10 flex flex-col gap-2.5">
              <button onClick={() => openModal('login')} className="w-full py-2.5 rounded-xl border border-[#3D405B]/20 text-sm font-semibold text-[#3D405B]">Iniciar sesión</button>
              <button onClick={() => openModal('demo')} className="w-full py-2.5 rounded-xl bg-[#81B29A] text-white text-sm font-semibold">Solicitar una demo</button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[#81B29A]/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#3D405B]/10 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E07A5F]" />
              <span className="text-xs font-semibold text-[#3D405B]">Todo tu equipo. Toda tu gestión. En un solo lugar.</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3D405B] tracking-tight leading-[1.1]">
              Gestionar personas nunca había sido tan sencillo.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#252525]/75 leading-relaxed max-w-2xl mx-auto">
              Centraliza empleados, nómina, vacaciones, talento humano y cumplimiento laboral en una sola plataforma diseñada para simplificar el día a día de tu empresa.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button onClick={() => openModal('login')} className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer">
                Probar App Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <a href="#plataforma" className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-transparent border border-[#3D405B]/25 hover:border-[#3D405B] text-[#3D405B] text-sm font-semibold transition-all flex items-center justify-center">
                Explorar la plataforma
              </a>
            </div>
            <p className="mt-5 text-xs font-medium text-[#3D405B]/60">Todo lo que Recursos Humanos necesita. Sin complicaciones.</p>
          </div>
          <HeroDashboardMockup />
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-20 bg-white border-y border-[#3D405B]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#527C68]">Beneficios</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">Menos procesos manuales. Más tiempo para las personas.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#F4F1DE]/35 border border-[#3D405B]/8 hover:border-[#81B29A]/60 hover:bg-white hover:shadow-md transition-all">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${b.accent}`}><Icon className="w-5 h-5" /></div>
                  <h3 className="text-base font-bold text-[#3D405B] mb-2">{b.title}</h3>
                  <p className="text-sm text-[#252525]/70 leading-relaxed">{b.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRECIOS / PRICING */}
      <section id="precios" className="py-20 bg-white border-y border-[#3D405B]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#527C68]">Precios</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">
              Planes transparentes que crecen con tu equipo.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252525]/70">
              Precios en USD más ITBIS. Sin costos ocultos ni contratos forzosos.
            </p>

            {/* Billing Cycle Toggle */}
            <div className="mt-7 inline-flex items-center p-1.5 rounded-2xl bg-[#F4F1DE] border border-[#3D405B]/10">
              <button
                onClick={() => setBillingCycle('mensual')}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  !isAnnual
                    ? 'bg-white text-[#3D405B] shadow-sm'
                    : 'text-[#3D405B]/65 hover:text-[#3D405B]'
                }`}
              >
                Mensual
              </button>
              <button
                onClick={() => setBillingCycle('anual')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isAnnual
                    ? 'bg-[#3D405B] text-white shadow-sm'
                    : 'text-[#3D405B]/65 hover:text-[#3D405B]'
                }`}
              >
                Anual
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isAnnual ? 'bg-[#81B29A] text-white' : 'bg-[#E07A5F]/15 text-[#E07A5F]'}`}>
                  Ahorra 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Starter */}
            <div className="p-7 rounded-2xl bg-[#F4F1DE]/30 border border-[#3D405B]/12 flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#3D405B]">Starter (Pymes)</h3>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#3D405B]/75 border border-[#3D405B]/10">
                    1–15 emp.
                  </span>
                </div>
                <p className="text-xs text-[#252525]/65 mb-6">Ideal para equipos pequeños que desean ordenar su operación de RRHH.</p>
                <div className="pb-6 border-b border-[#3D405B]/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-[#3D405B]">US${starterBase}</span>
                    <span className="text-sm font-medium text-[#252525]/60">/ mes base</span>
                  </div>
                  <p className="text-xs font-semibold text-[#527C68] mt-1.5">
                    + US${starterPerEmp.toFixed(2)} por empleado {isAnnual ? '(facturación anual)' : ''}
                  </p>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#252525]/80">
                  {[
                    'Expedientes digitales',
                    'Vacaciones y permisos',
                    'Nómina básica RD',
                    '2 usuarios administradores',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#81B29A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openModal('demo')}
                className="mt-8 w-full py-3 px-4 rounded-xl border border-[#3D405B]/20 hover:border-[#3D405B] bg-white text-[#3D405B] text-sm font-semibold transition-all cursor-pointer"
              >
                Solicitar demo
              </button>
            </div>

            {/* Growth (Highlighted) */}
            <div className="relative p-7 rounded-2xl bg-white border-2 border-[#81B29A] shadow-xl flex flex-col justify-between ring-1 ring-[#81B29A]/25">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#E07A5F] text-white text-[11px] font-bold tracking-wide shadow-sm">
                Más popular
              </span>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#3D405B]">Growth (Crecimiento)</h3>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#81B29A]/15 text-[#527C68]">
                    16–100 emp.
                  </span>
                </div>
                <p className="text-xs text-[#252525]/65 mb-6">Todo lo necesario para automatizar nómina y cumplimiento laboral dominicano.</p>
                <div className="pb-6 border-b border-[#3D405B]/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-[#3D405B]">US${growthBase}</span>
                    <span className="text-sm font-medium text-[#252525]/60">/ mes base</span>
                  </div>
                  <p className="text-xs font-semibold text-[#527C68] mt-1.5">
                    + US${growthPerEmp.toFixed(2)} por empleado {isAnnual ? '(facturación anual)' : ''}
                  </p>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#252525]/80">
                  {[
                    'Todo lo de Starter',
                    'Cumplimiento RD completo (TSS, DGT-2/DGT-3)',
                    'Regalía pascual, prestaciones y hojas de cierre',
                    'Reclutamiento Kanban',
                    'Reportes y analítica',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#527C68] shrink-0 mt-0.5" />
                      <span className={i === 1 ? 'font-semibold text-[#3D405B]' : ''}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openModal('demo')}
                className="mt-8 w-full py-3 px-4 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Solicitar demo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Enterprise */}
            <div className="p-7 rounded-2xl bg-[#F4F1DE]/30 border border-[#3D405B]/12 flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#3D405B]">Enterprise (Corporativo)</h3>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#3D405B]/75 border border-[#3D405B]/10">
                    100+ emp.
                  </span>
                </div>
                <p className="text-xs text-[#252525]/65 mb-6">Para organizaciones con múltiples sucursales y necesidades avanzadas.</p>
                <div className="pb-6 border-b border-[#3D405B]/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-[#3D405B]">A cotizar</span>
                  </div>
                  <p className="text-xs font-semibold text-[#3D405B]/70 mt-2">
                    Desde ~US$4.50 / emp. con tarifa por volumen
                  </p>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#252525]/80">
                  {[
                    'Multi-empresa y sucursales',
                    'Integraciones bancarias y ERP',
                    'Soporte prioritario',
                    'Onboarding guiado y SLA',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#81B29A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => openModal('demo')}
                className="mt-8 w-full py-3 px-4 rounded-xl bg-[#3D405B] hover:bg-[#3D405B]/90 text-white text-sm font-semibold transition-all cursor-pointer"
              >
                Contactar al equipo
              </button>
            </div>
          </div>

          {/* Interactive Quick Estimator Calculator */}
          <div className="mt-10 max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#F4F1DE]/65 border border-[#3D405B]/12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="emp-slider" className="text-sm font-bold text-[#3D405B]">
                    Calculadora rápida: ¿cuántos empleados tienes?
                  </label>
                  <span className="px-3 py-1 rounded-lg bg-[#3D405B] text-[#F2CC8F] text-sm font-bold">
                    {calcEmployees} {calcEmployees === 120 ? '+' : ''} emp.
                  </span>
                </div>
                <input
                  id="emp-slider"
                  type="range"
                  min={5}
                  max={120}
                  step={1}
                  value={calcEmployees}
                  onChange={(e) => setCalcEmployees(Number(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#3D405B]/15 accent-[#81B29A]"
                />
                <div className="flex justify-between text-[11px] font-medium text-[#252525]/55">
                  <span>5</span>
                  <span>15 (Starter)</span>
                  <span>50</span>
                  <span>100 (Growth)</span>
                  <span>120+</span>
                </div>
              </div>

              <div className="md:w-72 p-5 rounded-xl bg-white border border-[#3D405B]/10 shadow-sm text-center md:text-left shrink-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#527C68]">
                  Plan sugerido: {estimatedPlan.name}
                </p>
                {estimatedPlan.isCustom ? (
                  <p className="text-2xl font-extrabold text-[#3D405B] mt-1">A cotizar</p>
                ) : (
                  <p className="text-3xl font-extrabold text-[#3D405B] mt-1">
                    US${estimatedPlan.total.toFixed(2)}
                    <span className="text-xs font-medium text-[#252525]/55"> / mes</span>
                  </p>
                )}
                <p className="text-[11px] text-[#252525]/60 mt-1">{estimatedPlan.detail}</p>
              </div>
            </div>
            <p className="mt-4 pt-3 border-t border-[#3D405B]/8 text-[11px] text-[#252525]/60 text-center md:text-left">
              Onboarding opcional (migración inicial de empleados y configuración TSS/DGT): pago único de <strong>US$150–US$500</strong> según tamaño, <strong>exonerado en el plan anual</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#3D405B] px-6 py-14 sm:px-14 text-center relative overflow-hidden shadow-xl">
            <div className="relative max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Tu equipo merece una mejor forma de trabajar.</h2>
              <p className="text-base text-[#F4F1DE]/80">Descubre cómo CactusRD puede simplificar la gestión de Recursos Humanos de tu empresa.</p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button onClick={() => openModal('demo')} className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold cursor-pointer">Solicitar una demo</button>
                <button onClick={() => openModal('login')} className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold cursor-pointer">Entrar a App Demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F4F1DE] border-t border-[#3D405B]/10 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 border-b border-[#3D405B]/10">
            <CactusLogo size="md" />
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#3D405B]/75">
              <a href="#plataforma" className="hover:text-[#3D405B] transition-colors">Plataforma</a>
              <a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Soluciones</a>
              <a href="#funcionalidades" className="hover:text-[#3D405B] transition-colors">Funcionalidades</a>
              <a href="#precios" className="hover:text-[#3D405B] transition-colors">Precios</a>
              <a href="#cumplimiento" className="hover:text-[#3D405B] transition-colors">Recursos</a>
            </div>
            <p className="text-sm font-semibold text-[#527C68]">People. Culture. Growth.</p>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#252525]/60">
            <p>© 2026 CactusRD. Todos los derechos reservados.</p>
            <p>Todo tu equipo. Toda tu gestión. En un solo lugar.</p>
          </div>
        </div>
      </footer>

      <ActionModal
        isOpen={modalState.open}
        type={modalState.type}
        onClose={() => setModalState({ ...modalState, open: false })}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
