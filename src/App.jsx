import React, { useState, useEffect } from 'react';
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
  Sparkles,
  Mail,
  Lock,
  Phone,
  Globe,
  Check,
  LayoutDashboard,
  FolderKanban,
  AlertCircle
} from 'lucide-react';

// --- BRAND PALETTE CONSTANTS ---
// Cream: #F4F1DE | Terracotta: #E07A5F | Slate: #3D405B | Sage: #81B29A | Sand: #F2CC8F
// Deep Sage: #527C68 | White: #FFFFFF | Dark: #252525

/**
 * Minimalist geometric SVG logo inspired by a cactus with clean lines.
 */
const CactusLogo = ({ variant = 'dark', size = 'md' }) => {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#F4F1DE' : '#3D405B';
  const accentColor = '#81B29A';
  const textColor = isLight ? 'text-[#F4F1DE]' : 'text-[#3D405B]';

  const dimensions = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`${dimensions} flex items-center justify-center rounded-lg ${isLight ? 'bg-[#527C68]/30' : 'bg-[#81B29A]/15'} border ${isLight ? 'border-[#81B29A]/30' : 'border-[#81B29A]/30'}`}>
        <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
          {/* Main stem */}
          <path
            d="M16 26V7C16 5.89543 16.8954 5 18 5C19.1046 5 20 5.89543 20 7V26"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left arm */}
          <path
            d="M16 17H11.5C10.1193 17 9 15.8807 9 14.5V11.5"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right arm */}
          <path
            d="M20 14H22.5C23.8807 14 25 12.8807 25 11.5V9.5"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Minimal base */}
          <path
            d="M12 26H24"
            stroke={isLight ? '#F2CC8F' : '#E07A5F'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className={`font-bold tracking-tight text-lg ${textColor}`} style={{ letterSpacing: '-0.02em' }}>
        CACTUS<span className="text-[#81B29A]">RD</span>
      </span>
    </div>
  );
};

/**
 * Reusable Modal component for Demo Request and Login
 */
const ActionModal = ({ isOpen, onClose, type }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', size: '11-50' });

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
    setSubmitted(true);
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
            className="p-1.5 rounded-lg text-[#3D405B]/60 hover:text-[#3D405B] hover:bg-[#3D405B]/5 transition-colors"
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
              <h3 className="text-xl font-bold text-[#3D405B]">
                {isDemo ? '¡Solicitud recibida!' : 'Acceso de demostración'}
              </h3>
              <p className="text-sm text-[#252525]/70 leading-relaxed">
                {isDemo
                  ? `Gracias, ${formData.name || 'equipo'}. Nos pondremos en contacto contigo muy pronto para coordinar una demo personalizada de CactusRD.`
                  : 'Esta es una vista previa interactiva de la plataforma CactusRD. El inicio de sesión estará habilitado en el lanzamiento oficial.'}
              </p>
              <button
                onClick={onClose}
                className="w-full mt-2 py-2.5 px-4 bg-[#3D405B] text-white text-sm font-semibold rounded-xl hover:bg-[#3D405B]/90 transition-colors"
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
                    : 'Ingresa tus credenciales corporativas para acceder.'}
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] focus:border-transparent text-[#252525]"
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] focus:border-transparent text-[#252525]"
                  />
                </div>
              </div>

              {!isDemo ? (
                <div>
                  <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Contraseña</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#3D405B]/40 absolute left-3.5 top-3" />
                    <input
                      required
                      type="password"
                      placeholder="••••••••"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] focus:border-transparent text-[#252525]"
                    />
                  </div>
                </div>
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] focus:border-transparent text-[#252525]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D405B] mb-1.5">Empleados</label>
                    <select
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm bg-[#F4F1DE]/30 border border-[#3D405B]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#81B29A] focus:border-transparent text-[#252525]"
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
                {isDemo ? 'Enviar solicitud' : 'Iniciar sesión'}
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
 * Interactive Hero Dashboard Mockup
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

  const recentActivity = [
    {
      title: 'Solicitud de vacaciones aprobada',
      detail: 'Carlos Méndez · 5 días hábiles',
      time: 'Hace 12 min',
      tag: 'Vacaciones',
      tagBg: 'bg-[#81B29A]/15 text-[#527C68]',
    },
    {
      title: 'Borrador DGT-3 actualizado',
      detail: 'Planilla de personal fijo · Período actual',
      time: 'Hace 1 hora',
      tag: 'Cumplimiento',
      tagBg: 'bg-[#F2CC8F]/35 text-[#3D405B]',
    },
    {
      title: 'Expediente digital completado',
      detail: 'Ana Sofía Pérez · Analista Comercial',
      time: 'Hace 3 horas',
      tag: 'Empleados',
      tagBg: 'bg-[#3D405B]/10 text-[#3D405B]',
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl bg-white shadow-[0_24px_70px_-15px_rgba(61,64,91,0.18)] border border-[#3D405B]/12 overflow-hidden">
      {/* Window Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#3D405B] text-white/90">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F2CC8F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#81B29A]" />
          </div>
          <span className="ml-3 text-[11px] font-medium text-[#F4F1DE]/70 hidden sm:inline">
            app.cactusrd.com / panel-principal (vista demo)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-[11px] text-[#F4F1DE]/80">
            <Search className="w-3 h-3" />
            <span>Buscar empleado, DGT...</span>
          </div>
          <Bell className="w-3.5 h-3.5 text-[#F4F1DE]/80" />
          <div className="w-6 h-6 rounded-full bg-[#81B29A] text-[#3D405B] font-bold text-[10px] flex items-center justify-center">
            LM
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="flex flex-col md:flex-row min-h-[460px] bg-[#F4F1DE]/30">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-52 bg-white border-r border-[#3D405B]/10 p-3 shrink-0">
          <div className="px-2 py-2 mb-3">
            <CactusLogo size="sm" />
          </div>
          <nav className="space-y-1 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSidebar === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSidebar(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#81B29A]/15 text-[#527C68] font-semibold'
                      : 'text-[#3D405B]/70 hover:bg-[#F4F1DE]/60 hover:text-[#3D405B]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#527C68]' : 'text-[#3D405B]/50'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-4 p-3 rounded-xl bg-[#F4F1DE]/70 border border-[#3D405B]/8">
            <p className="text-[11px] font-semibold text-[#3D405B]">Entorno de demostración</p>
            <p className="text-[10px] text-[#252525]/60 mt-0.5 leading-snug">
              Datos ilustrativos para visualizar la experiencia de CactusRD.
            </p>
          </div>
        </aside>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 sm:p-6 space-y-5 overflow-hidden">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#3D405B]">Resumen General</h3>
              <p className="text-xs text-[#252525]/60">Vista consolidada del equipo · Datos de muestra</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#3D405B]/10 text-[11px] font-medium text-[#3D405B]">
                <CalendarDays className="w-3.5 h-3.5 text-[#81B29A]" />
                Quincena actual
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#81B29A] text-white text-[11px] font-semibold shadow-sm">
                <Plus className="w-3.5 h-3.5" />
                Nuevo registro
              </span>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#3D405B]/8 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#252525]/60">Empleados activos</span>
                <div className="p-1.5 rounded-lg bg-[#81B29A]/15 text-[#527C68]">
                  <Users className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#3D405B]">86</div>
              <div className="text-[10px] font-medium text-[#527C68] mt-1">5 departamentos activos</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#3D405B]/8 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#252525]/60">Nómina del período</span>
                <div className="p-1.5 rounded-lg bg-[#3D405B]/10 text-[#3D405B]">
                  <Wallet className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#3D405B]">RD$ 2.4M</div>
              <div className="text-[10px] font-medium text-[#252525]/55 mt-1">Estado: Borrador revisado</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#3D405B]/8 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#252525]/60">Vacaciones pendientes</span>
                <div className="p-1.5 rounded-lg bg-[#F2CC8F]/35 text-[#3D405B]">
                  <CalendarDays className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#3D405B]">4</div>
              <div className="text-[10px] font-medium text-[#E07A5F] mt-1">Requieren aprobación</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#3D405B]/8 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#252525]/60">Vacantes activas</span>
                <div className="p-1.5 rounded-lg bg-[#E07A5F]/15 text-[#E07A5F]">
                  <UserPlus className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#3D405B]">6</div>
              <div className="text-[10px] font-medium text-[#252525]/55 mt-1">24 candidatos en proceso</div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Bar Chart: Empleados por Departamento */}
            <div className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#3D405B]/8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-xs font-bold text-[#3D405B]">Empleados por departamento</h4>
                  <p className="text-[10px] text-[#252525]/55">Distribución actual del equipo</p>
                </div>
                <MoreHorizontal className="w-4 h-4 text-[#3D405B]/40" />
              </div>
              <div className="space-y-3">
                {departments.map((dept) => (
                  <div key={dept.name} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-medium text-[#3D405B]">{dept.name}</span>
                      <span className="text-[#252525]/60 font-semibold">{dept.count}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F4F1DE] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${dept.pct}%`, backgroundColor: dept.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Area / Column Chart: Distribución de Nómina */}
            <div className="lg:col-span-6 bg-white p-4 rounded-xl border border-[#3D405B]/8 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-xs font-bold text-[#3D405B]">Evolución de nómina</h4>
                  <p className="text-[10px] text-[#252525]/55">Últimos 6 meses (valores demo en RD$)</p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#81B29A]/15 text-[#527C68]">
                  Estable
                </span>
              </div>

              <div className="flex items-end justify-between gap-2 h-32 pt-4 px-1">
                {[
                  { m: 'Jul', h: '58%', c: '#81B29A' },
                  { m: 'Ago', h: '62%', c: '#81B29A' },
                  { m: 'Sep', h: '66%', c: '#3D405B' },
                  { m: 'Oct', h: '64%', c: '#81B29A' },
                  { m: 'Nov', h: '72%', c: '#3D405B' },
                  { m: 'Dic', h: '92%', c: '#E07A5F' },
                ].map((bar) => (
                  <div key={bar.m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full max-w-[34px] rounded-t-md transition-all duration-500"
                      style={{ height: bar.h, backgroundColor: bar.c }}
                    />
                    <span className="text-[10px] font-medium text-[#252525]/60">{bar.m}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#3D405B]/8 flex items-center justify-between text-[10px] text-[#252525]/60">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#81B29A]" /> Nómina regular
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E07A5F]" /> Incluye regalía pascual
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white rounded-xl border border-[#3D405B]/8 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-[#3D405B]/8 flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#3D405B]">Actividad reciente</h4>
              <span className="text-[10px] font-semibold text-[#527C68]">Ver todo</span>
            </div>
            <div className="divide-y divide-[#3D405B]/6">
              {recentActivity.map((act, idx) => (
                <div key={idx} className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F4F1DE]/25 transition-colors">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#3D405B] truncate">{act.title}</p>
                    <p className="text-[10px] text-[#252525]/60 truncate">{act.detail}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${act.tagBg}`}>
                      {act.tag}
                    </span>
                    <span className="text-[10px] text-[#252525]/45">{act.time}</span>
                  </div>
                </div>
              ))}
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
      {/* Tab Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[#3D405B] text-white border-[#3D405B] shadow-md'
                  : 'bg-white text-[#3D405B]/80 border-[#3D405B]/12 hover:bg-[#F4F1DE]/60 hover:text-[#3D405B]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#81B29A]' : 'text-[#3D405B]/50'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Mockup Window */}
      <div className="bg-white rounded-2xl border border-[#3D405B]/12 shadow-xl overflow-hidden max-w-5xl mx-auto">
        <div className="px-5 py-3 bg-[#F4F1DE]/60 border-b border-[#3D405B]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F2CC8F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#81B29A]" />
            <span className="ml-2 text-xs font-semibold text-[#3D405B]">
              CactusRD · {tabs.find((t) => t.id === activeTab)?.label}
            </span>
          </div>
          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#81B29A]/20 text-[#527C68]">
            Vista previa interactiva
          </span>
        </div>

        <div className="p-6 sm:p-8 min-h-[360px]">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8">
                  <p className="text-xs text-[#252525]/60">Plantilla activa</p>
                  <p className="text-2xl font-bold text-[#3D405B] mt-1">86 colaboradores</p>
                  <p className="text-[11px] text-[#527C68] mt-1">Organizados en 5 áreas</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8">
                  <p className="text-xs text-[#252525]/60">Próximo cierre de nómina</p>
                  <p className="text-2xl font-bold text-[#3D405B] mt-1">30 Dic</p>
                  <p className="text-[11px] text-[#E07A5F] mt-1">2 novedades por revisar</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8">
                  <p className="text-xs text-[#252525]/60">Obligaciones laborales</p>
                  <p className="text-2xl font-bold text-[#3D405B] mt-1">Al día</p>
                  <p className="text-[11px] text-[#527C68] mt-1">TSS / DGT-3 en preparación</p>
                </div>
              </div>
              <div className="p-5 rounded-xl border border-[#3D405B]/10 bg-white">
                <h4 className="text-sm font-bold text-[#3D405B] mb-3">Recordatorios administrativos</h4>
                <div className="space-y-2.5">
                  {[
                    { text: 'Revisar borrador de autodeterminación TSS', date: 'Pendiente', color: '#E07A5F' },
                    { text: 'Confirmar aprobaciones de vacaciones del mes', date: '4 solicitudes', color: '#F2CC8F' },
                    { text: 'Actualizar contratos de nuevos ingresos', date: '2 documentos', color: '#81B29A' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#F4F1DE]/30">
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs font-medium text-[#3D405B]">{item.text}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#252525]/60">{item.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'expediente' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <div className="p-5 rounded-xl bg-[#F4F1DE]/40 border border-[#3D405B]/8 text-center md:text-left">
                <div className="w-16 h-16 rounded-2xl bg-[#3D405B] text-[#F4F1DE] font-bold text-xl flex items-center justify-center mx-auto md:mx-0 mb-4">
                  AP
                </div>
                <h4 className="text-base font-bold text-[#3D405B]">Ana Sofía Pérez</h4>
                <p className="text-xs text-[#527C68] font-semibold">Gerente de Operaciones</p>
                <div className="mt-4 pt-4 border-t border-[#3D405B]/10 space-y-2 text-xs text-[#252525]/70">
                  <div className="flex justify-between"><span>Código</span><span className="font-semibold text-[#3D405B]">EMP-014</span></div>
                  <div className="flex justify-between"><span>Departamento</span><span className="font-semibold text-[#3D405B]">Operaciones</span></div>
                  <div className="flex justify-between"><span>Contrato</span><span className="font-semibold text-[#3D405B]">Indefinido</span></div>
                  <div className="flex justify-between"><span>Estado</span><span className="px-2 py-0.5 rounded bg-[#81B29A]/20 text-[#527C68] font-semibold">Activo</span></div>
                </div>
              </div>
              <div className="md:col-span-2 space-y-4">
                <h4 className="text-sm font-bold text-[#3D405B]">Documentos y contratos del expediente</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Contrato de trabajo firmado',
                    'Copia de cédula de identidad',
                    'Formulario de ingreso TSS',
                    'Carta de confidencialidad',
                  ].map((doc, i) => (
                    <div key={i} className="p-3.5 rounded-xl border border-[#3D405B]/10 flex items-center justify-between hover:border-[#81B29A] transition-colors">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#81B29A]" />
                        <span className="text-xs font-medium text-[#3D405B]">{doc}</span>
                      </div>
                      <Download className="w-3.5 h-3.5 text-[#3D405B]/40" />
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-[#3D405B] text-[#F4F1DE] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">Historial laboral centralizado</p>
                    <p className="text-[11px] text-[#F4F1DE]/70 mt-0.5">Ascensos, evaluaciones y cambios salariales en orden cronológico.</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#F2CC8F]" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vacaciones' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-[#3D405B]">Solicitudes de vacaciones y permisos</h4>
                  <p className="text-xs text-[#252525]/60">Aprobación rápida y control automático de balances.</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#F2CC8F]/30 text-[#3D405B]">
                  4 pendientes de revisión
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#3D405B]/10 text-[11px] font-semibold text-[#252525]/60 uppercase">
                      <th className="py-2.5 pr-4">Empleado</th>
                      <th className="py-2.5 pr-4">Tipo</th>
                      <th className="py-2.5 pr-4">Fechas</th>
                      <th className="py-2.5 pr-4">Balance</th>
                      <th className="py-2.5 text-right">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3D405B]/6 text-xs">
                    {[
                      { name: 'Carlos Méndez', type: 'Vacaciones', dates: '06 Ene - 10 Ene', bal: '14 días', status: 'Aprobado', badge: 'bg-[#81B29A]/20 text-[#527C68]' },
                      { name: 'María Fernanda Ruiz', type: 'Permiso médico', dates: '03 Ene', bal: '—', status: 'Pendiente', badge: 'bg-[#F2CC8F]/40 text-[#3D405B]' },
                      { name: 'Luis Eduardo Gómez', type: 'Vacaciones', dates: '15 Ene - 22 Ene', bal: '18 días', status: 'Pendiente', badge: 'bg-[#F2CC8F]/40 text-[#3D405B]' },
                      { name: 'Diana Carolina Torres', type: 'Licencia', dates: '20 Ene - 24 Ene', bal: '—', status: 'En revisión', badge: 'bg-[#E07A5F]/15 text-[#E07A5F]' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#F4F1DE]/25">
                        <td className="py-3 pr-4 font-semibold text-[#3D405B]">{row.name}</td>
                        <td className="py-3 pr-4 text-[#252525]/70">{row.type}</td>
                        <td className="py-3 pr-4 text-[#252525]/70">{row.dates}</td>
                        <td className="py-3 pr-4 text-[#3D405B] font-medium">{row.bal}</td>
                        <td className="py-3 text-right">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${row.badge}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'nomina' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-[#3D405B]/10 bg-[#F4F1DE]/30">
                  <p className="text-[11px] text-[#252525]/60">Salarios base</p>
                  <p className="text-xl font-bold text-[#3D405B] mt-1">RD$ 2,120,000</p>
                </div>
                <div className="p-4 rounded-xl border border-[#3D405B]/10 bg-[#F4F1DE]/30">
                  <p className="text-[11px] text-[#252525]/60">Horas extras y bonificaciones</p>
                  <p className="text-xl font-bold text-[#527C68] mt-1">RD$ 284,500</p>
                </div>
                <div className="p-4 rounded-xl border border-[#3D405B]/10 bg-[#F4F1DE]/30">
                  <p className="text-[11px] text-[#252525]/60">Deducciones y retenciones</p>
                  <p className="text-xl font-bold text-[#E07A5F] mt-1">RD$ 198,200</p>
                </div>
              </div>
              <div className="p-5 rounded-xl border border-[#3D405B]/10 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#3D405B]">Conceptos listos para procesar</h4>
                  <span className="text-[11px] font-semibold text-[#527C68]">Período demo</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {['Novedades de ingresos y salidas', 'Cálculo de horas extras', 'Aportes y deducciones legales', 'Generación de volantes de pago'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F4F1DE]/35">
                      <CheckCircle2 className="w-4 h-4 text-[#81B29A] shrink-0" />
                      <span className="text-[#3D405B] font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reclutamiento' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#3D405B]">Embudo de selección · Analista de RRHH</h4>
                <span className="text-[11px] text-[#252525]/60">Vista Kanban simplificada</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    stage: 'Postulados',
                    count: 12,
                    color: '#3D405B',
                    cards: ['Camila Santana', 'Jorge Luis Peña'],
                  },
                  {
                    stage: 'Entrevista',
                    count: 5,
                    color: '#F2CC8F',
                    cards: ['Valeria Ortiz', 'Andrés Castro'],
                  },
                  {
                    stage: 'Oferta enviada',
                    count: 2,
                    color: '#81B29A',
                    cards: ['Sofía Herrera'],
                  },
                ].map((col) => (
                  <div key={col.stage} className="p-3.5 rounded-xl bg-[#F4F1DE]/45 border border-[#3D405B]/8 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                        <span className="text-xs font-bold text-[#3D405B]">{col.stage}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#252525]/60">{col.count}</span>
                    </div>
                    <div className="space-y-2">
                      {col.cards.map((name) => (
                        <div key={name} className="p-3 rounded-lg bg-white border border-[#3D405B]/8 shadow-sm">
                          <p className="text-xs font-semibold text-[#3D405B]">{name}</p>
                          <p className="text-[10px] text-[#252525]/55 mt-0.5">Perfil revisado · CV adjunto</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * Main Landing Page Application
 */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalState, setModalState] = useState({ open: false, type: 'demo' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openModal = (type) => {
    setModalState({ open: true, type });
    setMobileMenuOpen(false);
  };

  const benefits = [
    {
      title: 'Todo centralizado',
      description: 'Mantén toda la información de tus empleados, contratos y documentos organizada en un solo lugar.',
      icon: Layers,
      accent: 'bg-[#81B29A]/15 text-[#527C68]',
    },
    {
      title: 'Procesos automatizados',
      description: 'Reduce tareas repetitivas, hojas de cálculo sueltas y simplifica las operaciones diarias de Recursos Humanos.',
      icon: Clock,
      accent: 'bg-[#3D405B]/10 text-[#3D405B]',
    },
    {
      title: 'Información en tiempo real',
      description: 'Consulta indicadores clave y reportes claros para tomar mejores decisiones sobre tu talento.',
      icon: TrendingUp,
      accent: 'bg-[#F2CC8F]/35 text-[#3D405B]',
    },
    {
      title: 'Cumplimiento laboral',
      description: 'Organiza tus procesos administrativos y obligaciones laborales dominicanas con mayor tranquilidad.',
      icon: ShieldCheck,
      accent: 'bg-[#E07A5F]/15 text-[#E07A5F]',
    },
  ];

  const modules = [
    {
      title: 'Gestión de empleados',
      icon: Users,
      items: ['Expedientes digitales', 'Información personal y laboral', 'Historial de empleados', 'Documentos y contratos', 'Organigramas'],
    },
    {
      title: 'Nómina',
      icon: Wallet,
      items: ['Gestión de salarios', 'Deducciones y retenciones', 'Horas extras', 'Bonificaciones', 'Historial de pagos', 'Reportes de nómina'],
    },
    {
      title: 'Vacaciones y permisos',
      icon: CalendarDays,
      items: ['Solicitudes en línea', 'Flujos de aprobaciones', 'Cálculo de balances', 'Calendario de ausencias'],
    },
    {
      title: 'Cumplimiento laboral dominicano',
      icon: FileCheck2,
      highlight: true,
      items: ['Gestión de información para TSS', 'Formularios DGT-2 y DGT-3', 'Regalía pascual', 'Prestaciones laborales', 'Hojas de cierre', 'Documentación laboral'],
    },
    {
      title: 'Reclutamiento y selección',
      icon: UserPlus,
      items: ['Publicación de vacantes', 'Gestión de candidatos', 'Etapas de selección', 'Entrevistas y evaluaciones', 'Contratación'],
    },
    {
      title: 'Reportes y analítica',
      icon: BarChart3,
      items: ['Indicadores de Recursos Humanos', 'Rotación de personal', 'Costos de nómina', 'Ausentismo', 'Reportes administrativos'],
    },
  ];

  const drComplianceItems = [
    {
      title: 'TSS',
      desc: 'Organiza la información para la autodeterminación y novedades de la Tesorería de la Seguridad Social.',
      icon: ShieldCheck,
    },
    {
      title: 'DGT-2 y DGT-3',
      desc: 'Prepara y estructura los datos necesarios para las planillas de personal fijo y móvil.',
      icon: FileText,
    },
    {
      title: 'Regalía pascual',
      desc: 'Simplifica el cálculo y seguimiento del salario de Navidad para cada colaborador.',
      icon: Calculator,
    },
    {
      title: 'Prestaciones laborales',
      desc: 'Estima preaviso, cesantía y derechos adquiridos con criterios claros y ordenados.',
      icon: ClipboardCheck,
    },
    {
      title: 'Hojas de cierre',
      desc: 'Mantén un control documental estructurado en los procesos de desvinculación.',
      icon: FileCheck2,
    },
  ];

  const companyProfiles = [
    {
      title: 'Pequeñas empresas',
      desc: 'Organiza tu equipo desde el inicio sin depender de hojas de cálculo dispersas ni procesos complejos.',
      icon: Building2,
      points: ['Expedientes digitales claros', 'Control simple de vacaciones', 'Base lista para crecer'],
    },
    {
      title: 'Empresas en crecimiento',
      desc: 'Estandariza la operación de RRHH, automatiza tareas clave y gana visibilidad sobre tu nómina.',
      icon: TrendingUp,
      points: ['Gestión de nómina estructurada', 'Procesos de reclutamiento ordenados', 'Indicadores en tiempo real'],
    },
    {
      title: 'Departamentos de Recursos Humanos',
      desc: 'Libera tiempo operativo para enfocarte en cultura, desarrollo y retención de talento.',
      icon: Briefcase,
      points: ['Flujos de aprobación centralizados', 'Preparación de documentación laboral', 'Reportes administrativos'],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F1DE] text-[#252525] font-sans antialiased selection:bg-[#81B29A]/30 selection:text-[#3D405B]">
      {/* Google Font: Plus Jakarta Sans & Inter fallback */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        html { scroll-behavior: smooth; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.35s ease-out forwards; }
      `}</style>

      {/* --- A. NAVBAR STICKY MINIMALISTA --- */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#F4F1DE]/90 backdrop-blur-md border-b border-[#3D405B]/10 shadow-sm'
            : 'bg-[#F4F1DE]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3.5">
          <a href="#" className="focus:outline-none">
            <CactusLogo size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D405B]/80">
            <a href="#plataforma" className="hover:text-[#3D405B] transition-colors">Plataforma</a>
            <a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Soluciones</a>
            <a href="#funcionalidades" className="hover:text-[#3D405B] transition-colors">Funcionalidades</a>
            <a href="#cumplimiento" className="hover:text-[#3D405B] transition-colors">Recursos</a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => openModal('login')}
              className="text-sm font-semibold text-[#3D405B] hover:text-[#527C68] transition-colors cursor-pointer"
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => openModal('demo')}
              className="px-4 py-2.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              Solicitar una demo
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#3D405B] hover:bg-[#3D405B]/5 transition-colors"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#3D405B]/10 px-4 pt-2 pb-5 space-y-3 shadow-lg animate-fadeIn">
            <a href="#plataforma" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Plataforma</a>
            <a href="#soluciones" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Soluciones</a>
            <a href="#funcionalidades" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Funcionalidades</a>
            <a href="#cumplimiento" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#3D405B]">Recursos</a>
            <div className="pt-3 border-t border-[#3D405B]/10 flex flex-col gap-2.5">
              <button
                onClick={() => openModal('login')}
                className="w-full py-2.5 rounded-xl border border-[#3D405B]/20 text-sm font-semibold text-[#3D405B]"
              >
                Iniciar sesión
              </button>
              <button
                onClick={() => openModal('demo')}
                className="w-full py-2.5 rounded-xl bg-[#81B29A] text-white text-sm font-semibold"
              >
                Solicitar una demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* --- B. HERO SECTION --- */}
      <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        {/* Subtle decorative background accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[#81B29A]/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#3D405B]/10 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E07A5F]" />
              <span className="text-xs font-semibold text-[#3D405B]">
                Todo tu equipo. Toda tu gestión. En un solo lugar.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3D405B] tracking-tight leading-[1.1]">
              Gestionar personas nunca había sido tan sencillo.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#252525]/75 leading-relaxed max-w-2xl mx-auto">
              Centraliza empleados, nómina, vacaciones, talento humano y cumplimiento laboral en una sola plataforma diseñada para simplificar el día a día de tu empresa.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => openModal('demo')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Solicitar una demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#plataforma"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-transparent border border-[#3D405B]/25 hover:border-[#3D405B] text-[#3D405B] text-sm font-semibold transition-all flex items-center justify-center"
              >
                Explorar la plataforma
              </a>
            </div>

            <p className="mt-5 text-xs font-medium text-[#3D405B]/60">
              Todo lo que Recursos Humanos necesita. Sin complicaciones.
            </p>
          </div>

          {/* Hero Main Visual: SaaS Dashboard Mockup */}
          <HeroDashboardMockup />
        </div>
      </section>

      {/* --- C. SECCIÓN DE BENEFICIOS --- */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#3D405B]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#527C68]">Beneficios</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">
              Menos procesos manuales. Más tiempo para las personas.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#F4F1DE]/35 border border-[#3D405B]/8 hover:border-[#81B29A]/60 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${benefit.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#3D405B] mb-2">{benefit.title}</h3>
                  <p className="text-sm text-[#252525]/70 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- D. SECCIÓN DE FUNCIONALIDADES --- */}
      <section id="funcionalidades" className="py-20 sm:py-24 bg-[#F4F1DE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E07A5F]">Módulos de la propuesta</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">
              Todo lo que necesitas para gestionar tu equipo.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252525]/70">
              Capacidades diseñadas para centralizar la operación de Recursos Humanos dentro de la plataforma CactusRD.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl bg-white border transition-all hover:shadow-lg ${
                    mod.highlight
                      ? 'border-[#81B29A] ring-1 ring-[#81B29A]/30'
                      : 'border-[#3D405B]/10 hover:border-[#3D405B]/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      mod.highlight ? 'bg-[#81B29A] text-white' : 'bg-[#F4F1DE] text-[#3D405B]'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {mod.highlight && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#81B29A]/15 text-[#527C68]">
                        Enfoque RD
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#3D405B] mb-4">{mod.title}</h3>
                  <ul className="space-y-2.5">
                    {mod.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#252525]/75">
                        <Check className="w-4 h-4 text-[#81B29A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- E. SECCIÓN ESPECIAL: GESTIÓN LABORAL DOMINICANA --- */}
      <section id="cumplimiento" className="py-20 sm:py-24 bg-[#3D405B] text-[#F4F1DE] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#81B29A]/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#F2CC8F]/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#81B29A]/20 text-[#F2CC8F] text-xs font-semibold">
                <Globe className="w-3.5 h-3.5" />
                República Dominicana
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                Conoce las particularidades de la gestión laboral dominicana.
              </h2>
              <p className="text-base text-[#F4F1DE]/80 leading-relaxed">
                Desde la administración de nómina hasta las obligaciones laborales, CactusRD busca simplificar los procesos que hacen única la gestión de Recursos Humanos en República Dominicana.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => openModal('demo')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F2CC8F] hover:bg-[#e8be76] text-[#3D405B] text-sm font-bold transition-all cursor-pointer"
                >
                  Conocer más sobre CactusRD
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {drComplianceItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl bg-white/6 border border-white/10 hover:border-[#81B29A]/60 transition-all backdrop-blur-sm ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#81B29A]/20 text-[#81B29A] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{item.title}</h3>
                        <p className="text-sm text-[#F4F1DE]/75 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --- F. SECCIÓN DE DASHBOARD / PRODUCTO (TABS INTERACTIVOS) --- */}
      <section id="plataforma" className="py-20 sm:py-24 bg-white border-b border-[#3D405B]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#527C68]">Experiencia de producto</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">
              Una plataforma. Una visión completa de tu equipo.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252525]/70">
              Explora las principales vistas diseñadas para hacer el trabajo de Recursos Humanos claro, rápido y agradable.
            </p>
          </div>

          <ProductShowcaseTabs />
        </div>
      </section>

      {/* --- G. SECCIÓN DE EMPRESAS --- */}
      <section id="soluciones" className="py-20 sm:py-24 bg-[#F4F1DE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E07A5F]">Soluciones</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#3D405B] tracking-tight">
              Para empresas que quieren gestionar mejor su talento.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {companyProfiles.map((profile, idx) => {
              const Icon = profile.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-white border border-[#3D405B]/10 flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#3D405B] text-[#F2CC8F] flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-[#3D405B] mb-2.5">{profile.title}</h3>
                    <p className="text-sm text-[#252525]/70 leading-relaxed mb-6">{profile.desc}</p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-[#3D405B]/8">
                    {profile.points.map((pt, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-semibold text-[#3D405B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#81B29A]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- H. CTA FINAL --- */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#3D405B] px-6 py-14 sm:px-14 sm:py-16 text-center relative overflow-hidden shadow-xl">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#81B29A]/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#E07A5F]/20 blur-2xl pointer-events-none" />

            <div className="relative max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Tu equipo merece una mejor forma de trabajar.
              </h2>
              <p className="text-base text-[#F4F1DE]/80 leading-relaxed">
                Descubre cómo CactusRD puede simplificar la gestión de Recursos Humanos de tu empresa.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  onClick={() => openModal('demo')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#81B29A] hover:bg-[#527C68] text-white text-sm font-semibold shadow-md transition-all cursor-pointer"
                >
                  Solicitar una demo
                </button>
                <button
                  onClick={() => openModal('demo')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  Contactar al equipo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- I. FOOTER --- */}
      <footer className="bg-[#F4F1DE] border-t border-[#3D405B]/10 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3D405B]/10">
            {/* Brand column */}
            <div className="lg:col-span-2 space-y-4">
              <CactusLogo size="md" />
              <p className="text-sm font-semibold text-[#527C68]">People. Culture. Growth.</p>
              <p className="text-sm text-[#252525]/65 max-w-xs leading-relaxed">
                Plataforma SaaS integral de Recursos Humanos diseñada para República Dominicana con visión de expansión hacia Latinoamérica.
              </p>
            </div>

            {/* Links columns */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D405B] mb-4">Plataforma</h4>
              <ul className="space-y-2.5 text-sm text-[#252525]/70">
                <li><a href="#plataforma" className="hover:text-[#3D405B] transition-colors">Vista general</a></li>
                <li><a href="#funcionalidades" className="hover:text-[#3D405B] transition-colors">Nómina y empleados</a></li>
                <li><a href="#funcionalidades" className="hover:text-[#3D405B] transition-colors">Vacaciones y permisos</a></li>
                <li><a href="#cumplimiento" className="hover:text-[#3D405B] transition-colors">Cumplimiento DR</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D405B] mb-4">Soluciones</h4>
              <ul className="space-y-2.5 text-sm text-[#252525]/70">
                <li><a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Pequeñas empresas</a></li>
                <li><a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Empresas en crecimiento</a></li>
                <li><a href="#soluciones" className="hover:text-[#3D405B] transition-colors">Departamentos de RRHH</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D405B] mb-4">Contacto & Legal</h4>
              <ul className="space-y-2.5 text-sm text-[#252525]/70">
                <li><button onClick={() => openModal('demo')} className="hover:text-[#3D405B] transition-colors cursor-pointer">Solicitar una demo</button></li>
                <li><a href="#cumplimiento" className="hover:text-[#3D405B] transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-[#3D405B] transition-colors">Política de privacidad</a></li>
                <li><a href="#" className="hover:text-[#3D405B] transition-colors">Términos y condiciones</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#252525]/60">
            <p>© 2026 CactusRD. Todos los derechos reservados.</p>
            <p>Todo tu equipo. Toda tu gestión. En un solo lugar.</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ActionModal
        isOpen={modalState.open}
        type={modalState.type}
        onClose={() => setModalState({ ...modalState, open: false })}
      />
    </div>
  );
}