import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Cpu,
  Cloud,
  Server,
  Layers,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Copy,
  Sparkles,
  Activity,
  Workflow,
  Compass,
  Award,
  ChevronRight,
  ChevronDown,
  MessageSquare,
  Database,
  Sliders,
  Zap,
  Building2,
  Eye,
  EyeOff,
  FileCheck2,
  Navigation,
  Maximize2,
  Minimize2,
  Plus,
  Minus,
  Car,
  Footprints,
  ExternalLink,
  Map as MapIcon,
  Satellite,
  LocateFixed,
  HelpCircle,
  Check,
  Lock,
  BarChart3,
  RefreshCw,
  Video,
  Search,
  Command,
  Globe,
  Headphones,
  Briefcase,
  AlertTriangle,
  TrendingUp,
  Terminal,
  Network,
  Landmark,
  ShoppingBag,
  Factory,
  HeartPulse,
  ShieldAlert,
  Wrench,
  BookOpen
} from 'lucide-react';

// ============================================================================
// 1. LOGOTIPO VECTORIAL OFICIAL — ASIMETRIX SOLUCIONES TECNOLÓGICAS, C.A.
// ============================================================================
const AsimetrixLogo = ({ inverted = false, compact = false, size = 'md' }) => {
  const wordmarkColor = inverted ? '#FFFFFF' : '#322D86';
  const subTextColor = inverted ? '#CBD5E1' : '#475569';
  const amber = '#F5B400';

  const sizeMap = {
    sm: {
      text: 'text-[22px] sm:text-[24px]',
      svgW: 'w-[26px] h-[20px]',
      sub: 'text-[8.5px]',
      rif: 'text-[7.5px]',
    },
    md: {
      text: 'text-[28px] sm:text-[32px]',
      svgW: 'w-[33px] h-[25px] sm:w-[37px] sm:h-[28px]',
      sub: 'text-[9.5px] sm:text-[10.5px]',
      rif: 'text-[8.5px] sm:text-[9.5px]',
    },
    lg: {
      text: 'text-[34px] sm:text-[40px]',
      svgW: 'w-[40px] h-[30px] sm:w-[46px] sm:h-[34px]',
      sub: 'text-[11px] sm:text-[12px]',
      rif: 'text-[9.5px] sm:text-[10.5px]',
    },
  };

  const s = sizeMap[size] || sizeMap.md;

  return (
    <div className="inline-flex flex-col select-none group">
      <div className="flex items-center leading-none">
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            color: wordmarkColor,
            letterSpacing: '-0.052em',
            fontWeight: 900,
          }}
          className={`${s.text} leading-none transition-colors duration-300`}
        >
          asimetri
        </span>

        {/* Isotipo X oficial de 4 polígonos en ámbar con cuña negativa a la derecha */}
        <svg
          viewBox="0 0 54 40"
          className={`${s.svgW} ml-[2px] shrink-0 transition-transform duration-300 group-hover:scale-105`}
          aria-label="x"
        >
          <polygon points="1,2 17,2 27.5,17.2 11.5,17.2" fill={amber} />
          <polygon points="11.5,22.8 27.5,22.8 17,38 1,38" fill={amber} />
          <polygon points="36.5,2 52.5,2 40,20 28.5,13.5" fill={amber} />
          <polygon points="28.5,26.5 40,20 52.5,38 36.5,38" fill={amber} />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col items-end -mt-0.5 pr-0.5">
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: subTextColor,
            }}
            className={`${s.sub} font-bold tracking-[-0.01em] leading-tight`}
          >
            Soluciones Tecnológicas, C.A.
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: subTextColor,
            }}
            className={`${s.rif} font-medium opacity-85 leading-tight tracking-tight`}
          >
            RIF: J-50704779-2
          </span>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. LOGOTIPOS VECTORIALES SVG DE LAS MARCAS ALIADAS GLOBALES
// ============================================================================
const PartnerLogo = ({ brand, id, inverted = false, className = 'h-8' }) => {
  const key = brand || id;
  const textPrimary = inverted ? '#F8FAFC' : '#0F172A';
  const textMuted = inverted ? '#94A3B8' : '#64748B';

  switch (key) {
    case 'hpe':
      return (
        <svg viewBox="0 0 185 48" className={className} fill="none">
          <rect x="2" y="4" width="54" height="14" stroke="#01A982" strokeWidth="3.8" />
          <text x="2" y="32" fill={textPrimary} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="13.5" letterSpacing="-0.3">
            Hewlett Packard
          </text>
          <text x="2" y="45" fill={textMuted} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fontSize="12.5">
            Enterprise
          </text>
        </svg>
      );
    case 'opsramp':
      return (
        <svg viewBox="0 0 170 46" className={className} fill="none">
          <polygon points="72,11 162,3 162,13" fill="#00A3E0" />
          <text x="4" y="34" fill={inverted ? '#CBD5E1' : '#334155'} fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="22" letterSpacing="-0.6">
            Ops
          </text>
          <text x="51" y="34" fill="#00A3E0" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="22" letterSpacing="-0.6">
            Ramp
          </text>
        </svg>
      );
    case 'hp':
      return (
        <svg viewBox="0 0 110 48" className={className} fill="none">
          <circle cx="28" cy="24" r="21" fill="#0096D6" />
          <path
            d="M21 7 L14 33 M17.5 20 H24.5 L21 33 M30.5 16 L24 41 M28.5 20 H35.5 C37 20 37.5 21.5 37 23.5 L34.8 31.5 C34.3 33 33 33.5 31 33.5 H26"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="58" y="29" fill={textPrimary} fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="15">
            HP
          </text>
        </svg>
      );
    case 'microsoft':
      return (
        <svg viewBox="0 0 175 44" className={className} fill="none">
          <rect x="2" y="8" width="12.5" height="12.5" fill="#F25022" />
          <rect x="16.5" y="8" width="12.5" height="12.5" fill="#7FBA00" />
          <rect x="2" y="22.5" width="12.5" height="12.5" fill="#00A4EF" />
          <rect x="16.5" y="22.5" width="12.5" height="12.5" fill="#FFB900" />
          <text x="37" y="28.5" fill={textPrimary} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="20.5" letterSpacing="-0.4">
            Microsoft
          </text>
        </svg>
      );
    case 'aruba':
      return (
        <svg viewBox="0 0 175 48" className={className} fill="none">
          <text x="4" y="26" fill="#FF8300" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="26" letterSpacing="-1">
            aruba
          </text>
          <text x="5" y="38" fill={textMuted} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fontSize="8.8">
            a Hewlett Packard Enterprise company
          </text>
        </svg>
      );
    case 'vmware':
      return (
        <svg viewBox="0 0 165 44" className={className} fill="none">
          <text x="4" y="30" fill={inverted ? '#FFFFFF' : '#475569'} fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="25" letterSpacing="-1.4">
            vm
          </text>
          <text x="44" y="30" fill={inverted ? '#CBD5E1' : '#64748B'} fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="25" letterSpacing="-1.2">
            ware
          </text>
          <circle cx="122" cy="14" r="2.5" stroke={textMuted} strokeWidth="1" />
        </svg>
      );
    case 'veeam':
      return (
        <svg viewBox="0 0 160 44" className={className} fill="none">
          <text x="4" y="30" fill="#00B336" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="24" letterSpacing="1.5">
            VEEAM
          </text>
        </svg>
      );
    case 'redhat':
      return (
        <svg viewBox="0 0 175 44" className={className} fill="none">
          <ellipse cx="22" cy="27" rx="18" ry="5.5" fill="#EE0000" />
          <path d="M10 25 C11 15, 16 11, 23 12 C28 12.5, 32 16, 34 25 Z" fill="#EE0000" />
          <path d="M10.5 23.5 C16 25.5, 27 25.5, 33.5 23.5" stroke="#8F0000" strokeWidth="2.4" />
          <text x="46" y="29" fill={textPrimary} fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="20.5" letterSpacing="-0.5">
            Red Hat
          </text>
        </svg>
      );
    case 'atlassian':
      return (
        <svg viewBox="0 0 190 44" className={className} fill="none">
          <path d="M10 32 L18 14 C19 12 21 12 22 14 L30 32 H10 Z" fill="#2684FF" />
          <path d="M4 32 L11 19 C12 17.5 13.8 17.8 14.5 19.5 L19 32 H4 Z" fill="#0052CC" />
          <text x="37" y="29" fill={inverted ? '#579DFF' : '#0052CC'} fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="17.5" letterSpacing="1.2">
            ATLASSIAN
          </text>
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 165 44" className={className} fill="none">
          <text x="4" y="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="25" letterSpacing="-0.6">
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 135 48" className={className} fill="none">
          <text x="10" y="27" fill={textPrimary} fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="25" letterSpacing="-0.8">
            aws
          </text>
          <path d="M8 34 Q42 46 76 33" stroke="#FF9900" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M71 30 L78 32.5 L74 39" stroke="#FF9900" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'azure':
      return (
        <svg viewBox="0 0 160 44" className={className} fill="none">
          <polygon points="17,7 27,7 15,34 4,34" fill="#0078D4" />
          <polygon points="23,13 35,35 16,35 24,27" fill="#38BDF8" />
          <text x="44" y="29.5" fill={inverted ? '#38BDF8' : '#0078D4'} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="22" letterSpacing="-0.4">
            Azure
          </text>
        </svg>
      );
    case 'juniper':
      return (
        <svg viewBox="0 0 180 46" className={className} fill="none">
          <text x="4" y="26" fill={textPrimary} fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="21" letterSpacing="2.5">
            JUNIPER
          </text>
          <text x="58" y="38" fill={textMuted} fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="8.5" letterSpacing="2.8">
            NETWORKS
          </text>
        </svg>
      );
    default:
      return null;
  }
};

// ============================================================================
// 3. ECOSISTEMA GLOBAL DE ALIADOS CON SITIOS WEB OFICIALES DIRECTOS
// ============================================================================
const PARTNERS_DATA = [
  {
    id: 'hpe',
    name: 'Hewlett Packard Enterprise',
    short: 'HPE',
    category: 'Infraestructura & Redes',
    catSlug: 'infraestructura',
    tier: 'Core Data Center & Hybrid',
    url: 'https://www.hpe.com',
    domain: 'hpe.com',
    role: 'Servidores empresariales ProLiant, almacenamiento all-flash Alletra/MSA y plataforma híbrida HPE GreenLake para cargas de misión crítica.',
    useCases: ['Consolidación de Data Center HA', 'Almacenamiento NVMe de baja latencia', 'Nube privada bajo demanda'],
  },
  {
    id: 'opsramp',
    name: 'OpsRamp',
    short: 'OpsRamp',
    category: 'Observabilidad, Respaldo & Gobernanza',
    catSlug: 'aiops',
    tier: 'Autonomous AIOps',
    url: 'https://www.opsramp.com',
    domain: 'opsramp.com',
    role: 'Observabilidad unificada full-stack, descubrimiento híbrido, correlación inteligente de eventos con IA y remediación automatizada.',
    useCases: ['Reducción de ruido de alertas TI', 'Monitoreo híbrido On-Prem y Cloud', 'Auto-remediación operativa'],
  },
  {
    id: 'hp',
    name: 'HP',
    short: 'HP',
    category: 'Infraestructura & Redes',
    catSlug: 'infraestructura',
    tier: 'Modern Enterprise Workplace',
    url: 'https://www.hp.com',
    domain: 'hp.com',
    role: 'Estaciones de trabajo ZBook, flotas corporativas EliteBook y protección de hardware desde el BIOS con HP Wolf Security.',
    useCases: ['Puestos de trabajo corporativos seguros', 'Workstations de ingeniería y datos', 'Gestión de flota endpoint'],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    short: 'Microsoft',
    category: 'Nube & Productividad',
    catSlug: 'cloud',
    tier: 'Productivity, Identity & Security',
    url: 'https://www.microsoft.com',
    domain: 'microsoft.com',
    role: 'Ecosistema corporativo Microsoft 365, gobierno de identidad Entra ID, defensa unificada Defender XDR y productividad asistida por Copilot.',
    useCases: ['Identidad Zero-Trust y MFA', 'Colaboración corporativa gobernada', 'Defensa activa de endpoints'],
  },
  {
    id: 'aruba',
    name: 'HPE Aruba Networking',
    short: 'Aruba',
    category: 'Infraestructura & Redes',
    catSlug: 'infraestructura',
    tier: 'Zero-Trust Campus & Edge',
    url: 'https://www.arubanetworks.com',
    domain: 'arubanetworks.com',
    role: 'Redes inalámbricas Wi-Fi 6E/7 de alta densidad, switching inteligente de campus, control de acceso ClearPass NAC y SD-Branch.',
    useCases: ['Conectividad corporativa multi-piso', 'Control NAC por identidad y rol', 'Gestión centralizada en la nube'],
  },
  {
    id: 'vmware',
    name: 'VMware',
    short: 'VMware',
    category: 'Virtualización & Linux',
    catSlug: 'virtualizacion',
    tier: 'Software-Defined Data Center',
    url: 'https://www.vmware.com',
    domain: 'vmware.com',
    role: 'Virtualización empresarial líder con vSphere HA, hiperconvergencia vSAN y movilidad continua de cargas críticas.',
    useCases: ['Clusters de alta disponibilidad', 'Consolidación de servidores físicos', 'Continuidad sin tiempo fuera'],
  },
  {
    id: 'veeam',
    name: 'Veeam',
    short: 'Veeam',
    category: 'Observabilidad, Respaldo & Gobernanza',
    catSlug: 'aiops',
    tier: 'Data Resilience & Recovery',
    url: 'https://www.veeam.com',
    domain: 'veeam.com',
    role: 'Respaldo inmutable anti-ransomware, replicación continua y orquestación verificada de recuperación ante desastres.',
    useCases: ['Bóvedas inmutables 3-2-1-1-0', 'Recuperación instantánea de VMs y BD', 'Pruebas automatizadas SureBackup'],
  },
  {
    id: 'redhat',
    name: 'Red Hat',
    short: 'Red Hat',
    category: 'Virtualización & Linux',
    catSlug: 'virtualizacion',
    tier: 'Enterprise Linux, OpenShift & IaC',
    url: 'https://www.redhat.com',
    domain: 'redhat.com',
    role: 'Sistemas operativos Red Hat Enterprise Linux endurecidos, contenedores empresariales OpenShift y automatización con Ansible.',
    useCases: ['Base Linux certificada para ERP/BD', 'Orquestación Kubernetes híbrida', 'Infraestructura como código'],
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    short: 'Atlassian',
    category: 'Observabilidad, Respaldo & Gobernanza',
    catSlug: 'aiops',
    tier: 'ITSM & Enterprise Agile',
    url: 'https://www.atlassian.com',
    domain: 'atlassian.com',
    role: 'Mesas de servicio Jira Service Management alineadas a ITIL, trazabilidad de cambios y base documental viva en Confluence.',
    useCases: ['Gobierno de incidentes y SLAs', 'Gestión de cambios auditables', 'Documentación de arquitectura'],
  },
  {
    id: 'google',
    name: 'Google Cloud',
    short: 'Google Cloud',
    category: 'Nube & Productividad',
    catSlug: 'cloud',
    tier: 'Cloud, Data Analytics & AI',
    url: 'https://cloud.google.com',
    domain: 'cloud.google.com',
    role: 'Infraestructura Google Cloud, analítica de escala empresarial en BigQuery, plataforma de IA Vertex AI y suite Google Workspace.',
    useCases: ['Data Warehousing en tiempo real', 'Agentes de IA generativa empresarial', 'Modernización de aplicaciones'],
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    short: 'AWS',
    category: 'Nube & Productividad',
    catSlug: 'cloud',
    tier: 'Hyperscale Cloud Architecture',
    url: 'https://aws.amazon.com',
    domain: 'aws.amazon.com',
    role: 'Arquitecturas cloud elásticas bajo el marco Well-Architected, migración segura de sistemas core, redes híbridas y disciplina FinOps.',
    useCases: ['Landing Zones multi-cuenta seguras', 'Sitios de contingencia elásticos', 'Optimización de costos cloud'],
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    short: 'Azure',
    category: 'Nube & Productividad',
    catSlug: 'cloud',
    tier: 'Hybrid Cloud & Enterprise AI',
    url: 'https://azure.microsoft.com',
    domain: 'azure.microsoft.com',
    role: 'Nube empresarial híbrida gobernada con Azure Arc, recuperación ante desastres Site Recovery y despliegues privados de Azure AI.',
    useCases: ['Extensión híbrida del Data Center', 'Contingencia DRP automatizada', 'Modelos RAG sobre datos privados'],
  },
  {
    id: 'juniper',
    name: 'Juniper Networks',
    short: 'Juniper',
    category: 'Infraestructura & Redes',
    catSlug: 'infraestructura',
    tier: 'AI-Native Core & WAN Networking',
    url: 'https://www.juniper.com',
    domain: 'juniper.com',
    role: 'Enrutamiento y conmutación de núcleo para centros de datos, interconexión segura multi-sede y operación asistida por Mist AI.',
    useCases: ['Switching de núcleo de alta capacidad', 'Enlaces seguros entre sucursales', 'Redes autónomas con telemetría IA'],
  },
];

// ============================================================================
// 4. LAS 4 PÁGINAS DEDICADAS DE SOLUCIONES (/soluciones/:slug)
// ============================================================================
const SOLUTIONS_CATALOG = [
  {
    slug: 'estrategicas',
    code: 'LÍNEA 01 · GOBERNANZA & FINOPS',
    shortTitle: 'Soluciones Estratégicas',
    title: 'Soluciones Estratégicas y Consultoría TI',
    subtitle:
      'Convertimos el presupuesto tecnológico en retorno financiero medible mediante arquitectura empresarial, gobierno ITSM y racionalización FinOps.',
    heroKpi: '-31% Gasto Operativo Ocioso',
    layerTag: 'Capa 03 · Inteligencia & Gobernanza',
    icon: Compass,
    allies: ['microsoft', 'atlassian', 'hpe', 'aws'],
    blueprintNodes: ['Objetivos Junta Directiva', 'Auditoría 360° & FinOps', 'Gobierno Jira ITSM', 'ROI & Continuidad'],
    capabilities: [
      {
        id: 'roadmap',
        tabLabel: 'Plan Maestro & Arquitectura',
        challenge:
          'Compras reactivas de hardware y licencias desconectadas de la estrategia financiera, generando deuda técnica y silos imposibles de escalar.',
        execution:
          'Levantamos el inventario completo de activos, riesgos y cargas para trazar una hoja de ruta trimestral priorizada por impacto operativo (CAPEX vs. OPEX).',
        deliverables: [
          'Blueprint Ejecutivo de Arquitectura Empresarial a 12-36 meses',
          'Matriz de riesgos operativos y brechas de continuidad',
          'Caso financiero comparativo On-Premise, Híbrido y Cloud',
        ],
      },
      {
        id: 'finops',
        tabLabel: 'Disciplina FinOps & Licencias',
        challenge:
          'Facturación cloud impredecible, suscripciones SaaS subutilizadas y contratos de mantenimiento duplicados entre departamentos.',
        execution:
          'Implementamos políticas de etiquetado, dimensionamiento exacto de cómputo y consolidación de acuerdos corporativos con fabricantes líderes.',
        deliverables: [
          'Auditoría de ahorro inmediato en consumo Cloud y licenciamiento',
          'Tablero ejecutivo de costos TI por unidad de negocio',
          'Políticas automatizadas de control presupuestario',
        ],
      },
      {
        id: 'itsm',
        tabLabel: 'Gobierno ITSM & Adopción',
        challenge:
          'Cambios en producción sin trazabilidad, solicitudes dispersas por correo o chat y baja adopción por parte de los usuarios finales.',
        execution:
          'Estructuramos mesas de servicio modernas alineadas a ITIL con flujos de aprobación claros y programas prácticos de gestión del cambio.',
        deliverables: [
          'Portal corporativo ITSM configurado sobre Atlassian Jira',
          'Catálogo de servicios con SLAs medibles y flujos de cambio',
          'Plan de transferencia de conocimiento a líderes internos',
        ],
      },
    ],
    comparator: [
      { metric: 'Planificación Presupuestaria', legacy: 'Compras de emergencia ante fallas o vencimientos', modern: 'Roadmap predecible con ahorro FinOps auditado' },
      { metric: 'Visibilidad para Directiva', legacy: 'Reportes técnicos aislados sin métricas de negocio', modern: 'KPIs claros de disponibilidad, riesgo y retorno' },
      { metric: 'Control de Cambios TI', legacy: 'Ajustes manuales sin registro ni rollback formal', modern: 'Flujos ITIL trazables con responsabilidades definidas' },
    ],
    phases: [
      { step: '01', name: 'Descubrimiento Ejecutivo', desc: 'Entrevistas con dirección y radiografía técnica de activos y contratos.' },
      { step: '02', name: 'Modelado Financiero & Técnico', desc: 'Diseño de arquitectura objetivo y simulación de ahorro CAPEX/OPEX.' },
      { step: '03', name: 'Implantación de Gobierno', desc: 'Despliegue de procesos ITSM, tableros de control y políticas de seguridad.' },
      { step: '04', name: 'Comité Trimestral', desc: 'Revisión continua de indicadores de desempeño y evolución tecnológica.' },
    ],
  },
  {
    slug: 'transformacion-digital',
    code: 'LÍNEA 02 · CLOUD, AUTOMATIZACIÓN & DATOS',
    shortTitle: 'Transformación Digital',
    title: 'Transformación Digital, Cloud y Automatización',
    subtitle:
      'Eliminamos cuellos de botella operativos integrando arquitecturas Multi-Cloud (IaaS/PaaS/SaaS), automatización BPM/RPA y experiencia omnicanal segura.',
    heroKpi: '-68% Tiempos de Ciclo Operativo',
    layerTag: 'Capa 02 · Agilidad & Nube',
    icon: Cloud,
    allies: ['aws', 'azure', 'google', 'microsoft', 'redhat'],
    blueprintNodes: ['Sistemas Core / ERP', 'Orquestación BPM & RPA', 'Multi-Cloud Landing Zone', 'Analítica & Canales 24/7'],
    capabilities: [
      {
        id: 'cloud-migration',
        tabLabel: 'Arquitectura Multi-Cloud',
        challenge:
          'Aplicaciones críticas atrapadas en infraestructuras rígidas que impiden crecer rápido, abrir nuevos canales digitales o trabajar de forma distribuida.',
        execution:
          'Diseñamos Landing Zones seguras en AWS, Microsoft Azure o Google Cloud y ejecutamos migraciones por oleadas sin interrumpir la facturación.',
        deliverables: [
          'Arquitectura Cloud certificada (identidad, redes híbridas y seguridad)',
          'Migración controlada de cargas, bases de datos y contenedores',
          'Esquema de contingencia híbrida y respaldo inter-región',
        ],
      },
      {
        id: 'bpm-rpa',
        tabLabel: 'Automatización BPM & RPA',
        challenge:
          'Equipos valiosos dedicando horas diarias a conciliar hojas de cálculo, transcribir facturas y validar órdenes manualmente entre sistemas desconectados.',
        execution:
          'Orquestamos reglas de negocio extremo a extremo y robots de software auditables que conectan su ERP, bancos, inventario y CRM las 24 horas.',
        deliverables: [
          'Flujos automatizados productivos con bitácora completa de auditoría',
          'Conectores seguros hacia ERP, portales bancarios y bases de datos',
          'Métricas en vivo de horas liberadas y reducción de errores humanos',
        ],
      },
      {
        id: 'data-cx',
        tabLabel: 'Analítica & Experiencia Digital',
        challenge:
          'Datos comerciales fragmentados en múltiples bases que retrasan el cierre gerencial y restan velocidad de respuesta frente al cliente.',
        execution:
          'Unificamos fuentes operativas en repositorios analíticos modernos para habilitar tableros ejecutivos en tiempo real y atención omnicanal.',
        deliverables: [
          'Pipeline unificado de datos corporativos gobernados',
          'Dashboards ejecutivos con indicadores predictivos de negocio',
          'Integración segura con plataformas CRM y productividad colaborativa',
        ],
      },
    ],
    comparator: [
      { metric: 'Procesos Administrativos y Core', legacy: 'Carga manual en hojas de cálculo propensa a retrasos', modern: 'Flujos BPM/RPA autónomos operando 24/7 sin errores' },
      { metric: 'Despliegue de Nuevos Servicios', legacy: 'Meses esperando aprovisionamiento físico', modern: 'Ambientes Cloud listos y asegurados en horas' },
      { metric: 'Toma de Decisiones', legacy: 'Reportes estáticos consolidados a fin de mes', modern: 'Analítica conectada en vivo para gerencia' },
    ],
    phases: [
      { step: '01', name: 'Mapeo de Procesos & Cargas', desc: 'Identificación de cuellos de botella de mayor retorno y evaluación cloud-readiness.' },
      { step: '02', name: 'Diseño Landing Zone & Flujos', desc: 'Construcción de cimientos seguros de nube, identidad y reglas de automatización.' },
      { step: '03', name: 'Migración & Automatización', desc: 'Puesta en producción progresiva sin ventanas traumáticas para el negocio.' },
      { step: '04', name: 'Escalamiento & Optimización', desc: 'Medición de ahorro horario, ajuste FinOps y expansión a nuevas áreas.' },
    ],
  },
  {
    slug: 'infraestructura',
    code: 'LÍNEA 03 · DATA CENTER, REDES & CONTINUIDAD',
    shortTitle: 'Infraestructura Tecnológica',
    title: 'Adecuación y Optimización de Infraestructura Crítica',
    subtitle:
      'Modernizamos centros de datos, clusters de virtualización, redes empresariales de alta densidad y bóvedas de respaldo inmutable sin puntos únicos de falla.',
    heroKpi: '99.98% Disponibilidad Objetivo',
    layerTag: 'Capa 01 · Base & Resiliencia',
    icon: Server,
    allies: ['hpe', 'vmware', 'redhat', 'aruba', 'juniper', 'veeam', 'hp'],
    blueprintNodes: ['Cómputo HPE + NVMe', 'Cluster HA VMware / RHEL', 'Core Juniper + Aruba NAC', 'Bóveda Inmutable Veeam'],
    capabilities: [
      {
        id: 'compute-storage',
        tabLabel: 'Cómputo, Storage & Virtualización',
        challenge:
          'Servidores fuera de ciclo de soporte, latencia elevada en bases de datos transaccionales y riesgo de caída total ante la falla de un nodo físico.',
        execution:
          'Renovamos y consolidamos su centro de datos con servidores HPE ProLiant, cabinas flash de ultra baja latencia y clusters HA en VMware o Red Hat.',
        deliverables: [
          'Arquitectura de Cómputo y Almacenamiento redundante (N+1)',
          'Cluster de virtualización vSphere / RHEL endurecido y balanceado',
          'Migración en caliente de máquinas virtuales críticas',
        ],
      },
      {
        id: 'networking',
        tabLabel: 'Redes Campus, Core & Wi-Fi 7',
        challenge:
          'Intermitencias inalámbricas en oficinas o almacenes, cuellos de botella en el núcleo de red y dispositivos conectándose sin segmentación de seguridad.',
        execution:
          'Desplegamos switching de núcleo Juniper, redes inalámbricas HPE Aruba de grado corporativo y control de acceso Zero-Trust ClearPass NAC.',
        deliverables: [
          'Diseño de red jerárquica segmentada por VLANs y políticas de rol',
          'Cobertura Wi-Fi empresarial certificada de alta densidad',
          'Enlaces multi-sede resilientes con priorización de tráfico crítico',
        ],
      },
      {
        id: 'backup-drp',
        tabLabel: 'Respaldo Inmutable & DRP',
        challenge:
          'Copias de seguridad tradicionales que tardan días en restaurar o que pueden ser borradas y cifradas durante un incidente de ransomware.',
        execution:
          'Implementamos la estrategia Veeam 3-2-1-1-0 con repositorios Linux endurecidos inmutables y planes formales de recuperación ante desastres.',
        deliverables: [
          'Bóveda de respaldo inmutable protegida contra alteración o cifrado',
          'Definición y cumplimiento de RTO/RPO menores a 15 minutos',
          'Protocolo DRP documentado con pruebas reales de restauración',
        ],
      },
    ],
    comparator: [
      { metric: 'Tolerancia a Fallas de Hardware', legacy: 'Caída inmediata del ERP ante falla de servidor', modern: 'Failover automático transparente en segundos (HA)' },
      { metric: 'Protección de Respaldos', legacy: 'Backups expuestos en la misma red productiva', modern: 'Inmutabilidad 3-2-1-1-0 verificada automáticamente' },
      { metric: 'Seguridad en Red Local', legacy: 'Red plana donde cualquier equipo ve los servidores', modern: 'Microsegmentación Zero-Trust con Aruba & Juniper' },
    ],
    phases: [
      { step: '01', name: 'Assessment Físico & Lógico', desc: 'Diagnóstico de salud de servidores, IOPS de almacenamiento, topología de red y backups.' },
      { step: '02', name: 'Ingeniería de Detalle HA', desc: 'Dimensionamiento exacto de hardware, licenciamiento, direccionamiento y energía.' },
      { step: '03', name: 'Implementación & Cutover', desc: 'Montaje, configuración endurecida y migración planificada sin impacto al usuario.' },
      { step: '04', name: 'Certificación & Simulacro DRP', desc: 'Pruebas de caída de nodos, validación de respaldos y entrega de planos As-Built.' },
    ],
  },
  {
    slug: 'tecnologia-punta',
    code: 'LÍNEA 04 · IA CORPORATIVA, AIOPS & CIBERDEFENSA',
    shortTitle: 'Tecnología de Punta',
    title: 'Soluciones de Avanzada, IA Privada y Ciberseguridad',
    subtitle:
      'Llevamos innovación empresarial real de 2026 a su operación: agentes de IA generativa sobre datos privados, observabilidad autónoma AIOps y ciberdefensa activa.',
    heroKpi: '-82% Ruido en Alertas Críticas',
    layerTag: 'Capa 03 · Inteligencia & Gobernanza',
    icon: Cpu,
    allies: ['opsramp', 'azure', 'google', 'redhat', 'microsoft', 'veeam'],
    blueprintNodes: ['Telemetría Full-Stack', 'Motor AIOps OpsRamp', 'Agentes IA Privados (RAG)', 'Defensa TDR Zero-Trust'],
    capabilities: [
      {
        id: 'private-ai',
        tabLabel: 'IA Generativa & Agentes Privados',
        challenge:
          'Necesidad de acelerar consultas técnicas, legales, financieras o comerciales con IA sin arriesgar la filtración de documentos confidenciales en chats públicos.',
        execution:
          'Desplegamos arquitecturas RAG (Generación Aumentada por Recuperación) en tenants privados de Azure AI o Google Vertex AI con control de permisos por rol.',
        deliverables: [
          'Copiloto corporativo conectado a sus manuales, contratos y bases internas',
          'Aislamiento criptográfico: sus datos jamás entrenan modelos públicos',
          'Trazabilidad de fuentes citadas y auditoría de consultas',
        ],
      },
      {
        id: 'aiops',
        tabLabel: 'Observabilidad Autónoma AIOps',
        challenge:
          'Cientos de alarmas desconectadas entre switches, servidores, bases de datos y nube que impiden detectar la causa raíz antes de que el usuario reclame.',
        execution:
          'Unificamos toda la telemetría híbrida en OpsRamp aplicando machine learning para correlacionar incidentes y disparar playbooks Ansible de auto-remediación.',
        deliverables: [
          'Consola única de observabilidad híbrida (Data Center + Multi-Cloud)',
          'Correlación automática de causa raíz y predicción de saturación',
          'Playbooks Red Hat Ansible para remediación proactiva 24/7',
        ],
      },
      {
        id: 'cyber-tdr',
        tabLabel: 'Ciberdefensa Activa & Zero-Trust',
        challenge:
          'Ataques sofisticados a credenciales, movimiento lateral silencioso y exigencias regulatorias cada vez más estrictas sobre datos sensibles.',
        execution:
          'Blindamos el ciclo completo con detección y respuesta ante amenazas (TDR), identidad condicional Entra ID, cifrado extremo y endurecimiento de sistemas.',
        deliverables: [
          'Arquitectura de acceso Zero-Trust e identidad multifactor condicional',
          'Endurecimiento (Hardening CIS) de servidores Linux/Windows y contenedores',
          'Monitoreo continuo de postura de seguridad y respuesta contenida',
        ],
      },
    ],
    comparator: [
      { metric: 'Adopción de Inteligencia Artificial', legacy: 'Uso riesgoso sin control en herramientas públicas', modern: 'Agentes RAG privados gobernados con identidad corporativa' },
      { metric: 'Operación del Centro de Cómputo', legacy: 'Reacción manual después de que cae un servicio', modern: 'Detección predictiva AIOps y remediación automatizada' },
      { metric: 'Postura de Ciberseguridad', legacy: 'Defensa centrada solo en el firewall perimetral', modern: 'Verificación continua Zero-Trust en identidad, red y dato' },
    ],
    phases: [
      { step: '01', name: 'Caso de Uso & Seguridad de Datos', desc: 'Selección de procesos de alto impacto y clasificación de confidencialidad.' },
      { step: '02', name: 'Arquitectura Privada & Telemetría', desc: 'Configuración de tenant aislado de IA, sensores AIOps y políticas Zero-Trust.' },
      { step: '03', name: 'Entrenamiento & Automatización', desc: 'Indexación documental segura, calibración de alertas y playbooks Ansible.' },
      { step: '04', name: 'Gobierno Continuo', desc: 'Monitoreo de precisión, auditoría de accesos y evolución de capacidades.' },
    ],
  },
];

// ============================================================================
// 5. VERTICALES DE INDUSTRIA (HOME + /recursos/industrias)
// ============================================================================
const INDUSTRIES_DATA = [
  {
    id: 'banca',
    name: 'Banca y Servicios Financieros',
    icon: Landmark,
    headline: 'Continuidad transaccional 24/7, baja latencia y cumplimiento regulatorio estricto',
    pain: 'Cualquier microcorte o degradación en bases de datos impacta canales electrónicos, pagos móviles y confianza institucional.',
    processes: [
      'Clusters de alta disponibilidad para core financiero y canales digitales',
      'Conciliación automatizada BPM/RPA y prevención de fraude operativo',
      'Bóvedas de respaldo inmutable Veeam con pruebas DRP auditables',
    ],
    allies: ['hpe', 'vmware', 'redhat', 'juniper', 'veeam', 'opsramp'],
    kpi: 'RPO < 5 min en sistemas transaccionales',
  },
  {
    id: 'seguros',
    name: 'Seguros y Salud Corporativa',
    icon: ShieldCheck,
    headline: 'Agilidad en emisión, gestión inteligente de siniestros y protección de expedientes sensibles',
    pain: 'Validación manual de pólizas, recaudos y reembolsos que alarga tiempos de respuesta a asegurados y corredores.',
    processes: [
      'Automatización documental y copilotos privados de consulta de pólizas',
      'Modernización híbrida de plataformas core hacia AWS / Azure',
      'Cifrado extremo y control de identidad Zero-Trust para datos médicos',
    ],
    allies: ['microsoft', 'azure', 'aws', 'veeam', 'atlassian'],
    kpi: '-65% tiempo en procesamiento de siniestros',
  },
  {
    id: 'retail',
    name: 'Retail, Consumo y Distribución',
    icon: ShoppingBag,
    headline: 'Conectividad multi-sucursal siempre activa e inventario sincronizado en tiempo real',
    pain: 'Caídas de enlace en tiendas o centros de distribución que detienen la facturación y desfasan la reposición logística.',
    processes: [
      'Redes inalámbricas HPE Aruba en sedes, almacenes y puntos de venta',
      'Integración omnicanal entre ERP, facturación, logística y comercio digital',
      'Analítica de demanda e inventario sobre Google Cloud / Azure',
    ],
    allies: ['aruba', 'juniper', 'google', 'microsoft', 'hpe'],
    kpi: '99.95% continuidad en enlaces de sucursales',
  },
  {
    id: 'manufactura',
    name: 'Manufactura, Energía e Industria',
    icon: Factory,
    headline: 'Infraestructura robusta en planta, segmentación OT/IT y continuidad de cadena productiva',
    pain: 'Equipos críticos en planta operando sin redundancia local ni separación segura frente a la red administrativa.',
    processes: [
      'Cómputo local resiliente HPE/VMware para sistemas MES y ERP industrial',
      'Microsegmentación de red industrial contra movimiento lateral de amenazas',
      'Observabilidad unificada de infraestructura crítica multi-planta',
    ],
    allies: ['hpe', 'vmware', 'aruba', 'redhat', 'veeam', 'hp'],
    kpi: 'Cero paradas no planificadas por infraestructura',
  },
  {
    id: 'telecom',
    name: 'Telecomunicaciones y Servicios B2B',
    icon: Network,
    headline: 'Núcleo de red de alto rendimiento, automatización IaC y mesas de servicio con SLA garantizado',
    pain: 'Crecimiento acelerado de tráfico y clientes que desborda la operación manual de redes, contenedores y soporte.',
    processes: [
      'Switching y routing de alta capacidad con Juniper Networks',
      'Plataformas de contenedores Red Hat OpenShift y automatización Ansible',
      'Correlación AIOps con OpsRamp integrada a Jira Service Management',
    ],
    allies: ['juniper', 'redhat', 'opsramp', 'atlassian', 'aws'],
    kpi: '-80% tiempo medio de diagnóstico (MTTR)',
  },
];

// ============================================================================
// 6. ESCENARIOS DE LA CONSOLA HERO EN VIVO (ASIMETRIX CORE LIVE CONSOLE)
// ============================================================================
const HERO_CONSOLE_TABS = [
  {
    id: 'infra',
    label: 'Infraestructura & Continuidad',
    badge: 'CAPA 01 · DATA CENTER & RESILIENCIA',
    title: 'Alta disponibilidad local sincronizada con respaldo inmutable',
    metricPill: '99.98% Uptime Verificado',
    nodes: [
      { top: 'CÓMPUTO & SAN', main: 'HPE + NVMe', sub: '0.38 ms latencia' },
      { top: 'HIPERVISOR HA', main: 'VMware / RHEL', sub: 'Failover activo' },
      { top: 'RED ZERO-TRUST', main: 'Aruba & Juniper', sub: 'NAC segmentado' },
      { top: 'BÓVEDA DRP', main: 'Veeam Vault', sub: 'Inmutable 3-2-1-1-0' },
    ],
    allies: ['hpe', 'vmware', 'redhat', 'aruba', 'juniper', 'veeam'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Automatización',
    badge: 'CAPA 02 · MULTI-CLOUD & FLUJO OPERATIVO',
    title: 'Escalabilidad elástica y procesos de negocio operando 24/7 sin fricción',
    metricPill: '-68% Tiempo de Ciclo',
    nodes: [
      { top: 'SISTEMAS CORE', main: 'ERP / Finanzas', sub: 'Conectores API' },
      { top: 'ORQUESTACIÓN', main: 'BPM + RPA', sub: 'Ejecución autónoma' },
      { top: 'MULTI-CLOUD', main: 'AWS · Azure · GCP', sub: 'FinOps gobernado' },
      { top: 'GOBIERNO TI', main: 'Atlassian ITSM', sub: 'Trazabilidad ITIL' },
    ],
    allies: ['aws', 'azure', 'google', 'microsoft', 'atlassian'],
  },
  {
    id: 'ai',
    label: 'IA & Ciberseguridad',
    badge: 'CAPA 03 · INTELIGENCIA PRIVADA & AIOPS',
    title: 'Observabilidad predictiva y agentes de IA sobre datos 100% privados',
    metricPill: '-82% Ruido Operativo',
    nodes: [
      { top: 'TELEMETRÍA', main: 'Full-Stack Sensors', sub: 'Red + Cloud + Apps' },
      { top: 'MOTOR AIOPS', main: 'OpsRamp IA', sub: 'Causa raíz predictiva' },
      { top: 'IA CORPORATIVA', main: 'RAG Privado', sub: 'Sin fuga de datos' },
      { top: 'CIBERDEFENSA', main: 'Zero-Trust TDR', sub: 'Entra ID + Cifrado' },
    ],
    allies: ['opsramp', 'microsoft', 'azure', 'google', 'redhat', 'hp'],
  },
];

// ============================================================================
// 7. UBICACIÓN TORRE CHACAO PARA GOOGLE MAPS COMMAND CENTER (/contacto)
// ============================================================================
const CHACAO_LANDMARKS = [
  {
    id: 'hq',
    shortLabel: 'Sede Asimetrix · Torre Chacao',
    title: 'Sede Asimetrix (Torre Chacao 19-02, Piso 7)',
    query: 'Torre Chacao, Av. Francisco de Miranda, Chacao, Caracas, Venezuela',
    defaultZoom: 17,
    coords: '10.4918° N, 66.8534° W',
    badge: 'Sede Corporativa · Piso 7',
    detail:
      'Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7. Sala ejecutiva de arquitectura TI y atención a clientes corporativos.',
  },
  {
    id: 'metro',
    shortLabel: 'Metro Estación Chacao',
    title: 'Metro de Caracas (Estación Chacao)',
    query: 'Estacion Metro Chacao, Av. Francisco de Miranda, Caracas, Venezuela',
    defaultZoom: 17,
    coords: 'Acceso Peatonal Directo · ~2 min',
    badge: 'Conexión Peatonal Directa',
    detail:
      'Salida directa sobre la Av. Francisco de Miranda a pocos metros de Torre Chacao, facilitando el traslado ágil de equipos.',
  },
  {
    id: 'finanzas',
    shortLabel: 'Eje Financiero Chacao / El Rosal',
    title: 'Corredor Financiero Chacao / El Rosal',
    query: 'El Rosal, Chacao, Caracas, Venezuela',
    defaultZoom: 15,
    coords: 'Nodo Bancario & Corporativo · ~4 min',
    badge: 'Conectividad Empresarial',
    detail:
      'Conectada en minutos con las principales sedes bancarias, aseguradoras y grupos empresariales de Caracas.',
  },
  {
    id: 'altamira',
    shortLabel: 'Acceso Autopista / Altamira',
    title: 'Acceso Autopista / Distribuidor Altamira',
    query: 'Distribuidor Altamira, Caracas, Venezuela',
    defaultZoom: 15,
    coords: 'Conexión Vehicular Rápida · ~5 min',
    badge: 'Acceso Vial Expreso',
    detail:
      'Ingreso vehicular rápido desde la Autopista Gran Cacique Guaicaipuro vía Distribuidor Altamira o Chacao.',
  },
];

const CARACAS_ORIGINS = [
  { id: 'altamira', label: 'Altamira', query: 'Plaza Francia, Altamira, Caracas, Venezuela' },
  { id: 'mercedes', label: 'Las Mercedes', query: 'Las Mercedes, Caracas, Venezuela' },
  { id: 'rosal', label: 'El Rosal', query: 'El Rosal, Caracas, Venezuela' },
  { id: 'castellana', label: 'La Castellana', query: 'La Castellana, Chacao, Caracas, Venezuela' },
  { id: 'plazavzla', label: 'Plaza Venezuela', query: 'Plaza Venezuela, Caracas, Venezuela' },
];

// ============================================================================
// 8. PREGUNTAS FRECUENTES CORPORATIVAS (/soporte)
// ============================================================================
const SUPPORT_FAQS = [
  {
    q: '¿Cómo se estructura el inicio de un proyecto o diagnóstico con Asimetrix?',
    a: 'Iniciamos con una sesión ejecutiva —presencial en nuestra sede de Torre Chacao (Piso 7) o virtual— para evaluar su arquitectura actual, acuerdos de nivel de servicio requeridos y prioridades financieras. A partir de ello entregamos un blueprint técnico-comercial por fases claramente acotadas.',
  },
  {
    q: '¿Implementan soluciones On-Premise, Cloud o arquitecturas híbridas?',
    a: 'Diseñamos e integramos los tres modelos. Construimos centros de datos locales de alta disponibilidad con HPE, VMware, Red Hat, Aruba, Juniper y Veeam, así como entornos nativos o híbridos sobre AWS, Microsoft Azure y Google Cloud adaptados a la realidad operativa en Venezuela.',
  },
  {
    q: '¿Qué diferencia a Asimetrix frente a un comercializador tradicional de licencias o hardware?',
    a: 'Actuamos como arquitectos e integradores multi-marca. No forzamos un fabricante único: seleccionamos la combinación tecnológica óptima, ejecutamos la migración sin interrumpir su negocio, documentamos toda la ingeniería y acompañamos la operación continua con SLAs formales.',
  },
  {
    q: '¿Cómo garantizan la privacidad corporativa al desplegar Inteligencia Artificial?',
    a: 'Nuestras implementaciones de IA empresarial utilizan arquitecturas RAG privadas dentro de tenants corporativos gobernados (Azure, Google Cloud o AWS) con control de identidad Zero-Trust y cifrado extremo, asegurando que sus documentos internos jamás entrenen modelos públicos.',
  },
  {
    q: '¿Cómo funciona el soporte técnico y la respuesta ante incidentes críticos?',
    a: 'Contamos con centro de ingeniería en Caracas (Lun–Vie 08:30–17:30 VET) apoyado por monitoreo predictivo AIOps 24/7, mesas de servicio estructuradas bajo prácticas ITIL y protocolos escalonados de atención para infraestructuras de misión crítica.',
  },
  {
    q: '¿Pueden auditar y optimizar una infraestructura o nube que ya tenemos en producción?',
    a: 'Sí. Realizamos diagnósticos de salud arquitectónica, ciber-resiliencia de respaldos y auditorías FinOps para corregir cuellos de botella de rendimiento, eliminar gastos cloud innecesarios y cerrar brechas de disponibilidad sin rehacer todo desde cero.',
  },
];

// ============================================================================
// 8B. GUÍAS EJECUTIVAS PARA CIOs Y GERENTES DE TI (MODAL INTERNO EN /recursos)
// ============================================================================
const EXECUTIVE_GUIDES = [
  {
    id: 'guia-drp-inmutable',
    tag: 'GUÍA CIO · CIBER-RESILIENCIA',
    readTime: 'Lectura 4 min',
    title: 'Arquitectura 3-2-1-1-0: Cómo blindar su ERP y bases de datos ante Ransomware moderno',
    summary:
      'Lineamientos prácticos para diseñar repositorios Linux endurecidos inmutables, aislamiento de red de respaldo y pruebas automatizadas de recuperación en menos de 15 minutos.',
    sections: [
      {
        heading: '1. Por qué el respaldo tradicional ya no es suficiente',
        body: 'Los ataques corporativos actuales buscan primero comprometer credenciales administrativas para cifrar o eliminar los repositorios de backup antes de impactar los servidores productivos.',
      },
      {
        heading: '2. Inmutabilidad criptográfica y separación de planos',
        body: 'Con Veeam y repositorios Red Hat endurecidos sin acceso SSH ni unión al dominio Windows, ningún administrador ni atacante puede borrar bloques dentro del período de retención.',
      },
      {
        heading: '3. Verificación automatizada de RTO y RPO',
        body: 'Un respaldo no probado es un riesgo latente. Ejecutamos laboratorios aislados que levantan las máquinas virtuales críticas semanalmente y certifican la integridad de sus bases transaccionales.',
      },
    ],
    recommendedSolution: 'Adecuación y Optimización de Infraestructura Crítica',
    recommendedPath: '/soluciones/infraestructura',
  },
  {
    id: 'guia-finops-multicloud',
    tag: 'PLAYBOOK CFO & TI · CLOUD',
    readTime: 'Lectura 5 min',
    title: 'Gobierno FinOps Multi-Cloud en Latinoamérica: De costos impredecibles a eficiencia auditada',
    summary:
      'Metodología para dimensionar cargas híbridas entre AWS, Microsoft Azure, Google Cloud y centros de datos locales HPE evitando sobredimensionamiento y facturación sorpresa.',
    sections: [
      {
        heading: '1. Qué cargas deben ir a la nube y cuáles permanecer en casa',
        body: 'Evaluamos latencia transaccional, transferencia de datos (egress) y licenciamiento existente para ubicar cada sistema donde entregue el mejor costo por transacción.',
      },
      {
        heading: '2. Etiquetado financiero y derechos de cómputo (Rightsizing)',
        body: 'Reducimos entre un 24% y un 40% del gasto mensual eliminando instancias ociosas, ajustando almacenamiento por niveles y programando ambientes de desarrollo.',
      },
      {
        heading: '3. Automatización BPM/RPA conectada al negocio',
        body: 'Liberamos cientos de horas mensuales integrando sistemas contables, bancarios y comerciales mediante flujos auditables sin intervención manual.',
      },
    ],
    recommendedSolution: 'Transformación Digital, Cloud y Automatización',
    recommendedPath: '/soluciones/transformacion-digital',
  },
  {
    id: 'guia-ia-privada-rag',
    tag: 'BLUEPRINT 2026 · IA & AIOPS',
    readTime: 'Lectura 4 min',
    title: 'IA Generativa Privada (RAG) y AIOps: Productividad ejecutiva sin exponer datos confidenciales',
    summary:
      'Cómo desplegar asistentes corporativos conectados a contratos, manuales y bases internas bajo control de identidad Zero-Trust y observabilidad autónoma.',
    sections: [
      {
        heading: '1. Cero entrenamiento de modelos públicos',
        body: 'Desplegamos modelos empresariales dentro de tenants privados en Azure AI o Google Vertex AI donde sus documentos permanecen cifrados bajo sus propias llaves.',
      },
      {
        heading: '2. Control de acceso por rol e identidad Entra ID',
        body: 'Cada colaborador consulta únicamente la documentación autorizada para su cargo, con citas exactas del documento fuente y bitácora completa de auditoría.',
      },
      {
        heading: '3. De monitoreo reactivo a correlación autónoma OpsRamp',
        body: 'Reducimos más del 80% del ruido de alertas correlacionando red, servidores, hipervisores y nube en una sola vista de causa raíz.',
      },
    ],
    recommendedSolution: 'Soluciones de Avanzada, IA Privada y Ciberseguridad',
    recommendedPath: '/soluciones/tecnologia-punta',
  },
];

// ============================================================================
// 9. UTILIDADES DE ENRUTAMIENTO SPA MULTIPÁGINA (100% EN LA MISMA PESTAÑA)
// ============================================================================
const normalizeRoutePath = (raw) => {
  if (!raw) return '/';
  let cleaned = String(raw).trim();
  if (cleaned.startsWith('#')) cleaned = cleaned.slice(1);
  if (!cleaned.startsWith('/')) cleaned = '/' + cleaned;
  if (cleaned.length > 1 && cleaned.endsWith('/')) cleaned = cleaned.slice(0, -1);
  if (cleaned === '/soluciones/tecnologia-de-punta') return '/soluciones/tecnologia-punta';
  return cleaned || '/';
};

const readCurrentRouteFromWindow = () => {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname;
  if (
    pathname &&
    pathname !== '/' &&
    !pathname.endsWith('.html') &&
    !pathname.includes('/_/')
  ) {
    return normalizeRoutePath(pathname);
  }
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return normalizeRoutePath(hash);
  }
  return '/';
};

// ============================================================================
// 10. COMPONENTE PRINCIPAL — ASIMETRIX MULTI-PAGE ENTERPRISE PLATFORM (SPA)
// ============================================================================
export default function App() {
  const [currentPath, setCurrentPath] = useState(() => readCurrentRouteFromWindow());

  // Estados de Navegación Superior, Mega-Menús y Command Palette (⌘K)
  const [activeMega, setActiveMega] = useState(null);
  const megaCloseTimerRef = useRef(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  // Estados de Interacción en Home y /core
  const [heroTab, setHeroTab] = useState('infra');
  const [selectedIndustryId, setSelectedIndustryId] = useState('banca');
  const [homeFaqIdx, setHomeFaqIdx] = useState(0);
  const [coreCompareLayer, setCoreCompareLayer] = useState('all');

  // Estados de Páginas Internas (/soluciones, /aliados, /recursos, /soporte)
  const [solutionSubTab, setSolutionSubTab] = useState(0);
  const [selectedPartnerCategory, setSelectedPartnerCategory] = useState('Todos');
  const [partnerSearch, setPartnerSearch] = useState('');
  const [highlightedPartnerId, setHighlightedPartnerId] = useState(null);
  const [activeGuideModal, setActiveGuideModal] = useState(null);
  const [supportTriageLevel, setSupportTriageLevel] = useState('p1');

  // Estados de Recursos (/recursos)
  const [diagPriority, setDiagPriority] = useState('continuidad');
  const [diagEnv, setDiagEnv] = useState('hibrido');
  const [diagScale, setDiagScale] = useState('corporativo');
  const [tcoServers, setTcoServers] = useState(18);
  const [tcoDowntimeCost, setTcoDowntimeCost] = useState(3500);
  const [tcoManualHours, setTcoManualHours] = useState(140);

  // Estados de Soporte (/soporte)
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Estados de Google Maps Command Center & Contacto (/contacto)
  const [selectedLandmarkId, setSelectedLandmarkId] = useState('hq');
  const [mapType, setMapType] = useState('m');
  const [mapZoom, setMapZoom] = useState(17);
  const [mapLoading, setMapLoading] = useState(false);
  const [showFloatingCard, setShowFloatingCard] = useState(true);
  const [fullscreenMapOpen, setFullscreenMapOpen] = useState(false);
  const [travelMode, setTravelMode] = useState('driving');
  const [selectedOriginPreset, setSelectedOriginPreset] = useState('altamira');
  const [customOrigin, setCustomOrigin] = useState('');

  const contactFormRef = useRef(null);
  const [toastMsg, setToastMsg] = useState('');
  const [formState, setFormState] = useState({
    meetingMode: 'Reunión presencial en Torre Chacao · Piso 7',
    fullName: '',
    company: '',
    email: '',
    phone: '',
    solutionLine: 'Transformación Digital, Cloud y Automatización',
    details: '',
  });
  const [briefReady, setBriefReady] = useState(null);

  // Carga de fuentes corporativas
  useEffect(() => {
    const id = 'asimetrix-multipage-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Sincronización con los botones Atrás / Adelante del navegador (popstate) en la misma pestaña
  useEffect(() => {
    const handlePopState = () => {
      const next = readCurrentRouteFromWindow();
      setCurrentPath(next);
      setSolutionSubTab(0);
      setActiveMega(null);
      setMobileDrawerOpen(false);
      setCmdOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sincroniza subrutas automáticas cuando cambia currentPath
  useEffect(() => {
    if (currentPath === '/aliados/cloud') setSelectedPartnerCategory('Nube & Productividad');
    else if (currentPath === '/aliados/infraestructura') setSelectedPartnerCategory('Infraestructura & Redes');
    else if (currentPath === '/aliados/virtualizacion') setSelectedPartnerCategory('Virtualización & Linux');
    else if (currentPath === '/aliados/aiops') setSelectedPartnerCategory('Observabilidad, Respaldo & Gobernanza');

    if (
      currentPath.startsWith('/recursos/') ||
      currentPath.startsWith('/soporte/') ||
      currentPath.startsWith('/organizacion/')
    ) {
      const subId = currentPath.split('/')[2];
      if (subId) {
        setTimeout(() => {
          const el = document.getElementById(`sec-${subId}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 110);
      }
    }
  }, [currentPath]);

  // Atajo global Ctrl+K / Cmd+K para el Explorador Rápido
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setActiveMega(null);
        setActiveGuideModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // ==========================================================================
  // FUNCIÓN ÚNICA DE NAVEGACIÓN SPA EN LA MISMA PESTAÑA (CERO NUEVAS PESTAÑAS)
  // ==========================================================================
  const navigateTo = (targetPath, options = {}) => {
    const clean = normalizeRoutePath(targetPath);

    // Cerrar todos los menús flotantes y modales de navegación
    if (megaCloseTimerRef.current) clearTimeout(megaCloseTimerRef.current);
    setActiveMega(null);
    setMobileDrawerOpen(false);
    setCmdOpen(false);
    setActiveGuideModal(null);

    // Aplicar parámetros opcionales de estado antes de renderizar la vista destino
    if (options.partnerCategory) {
      setSelectedPartnerCategory(options.partnerCategory);
    } else if (clean === '/aliados' && !options.highlightPartner) {
      setSelectedPartnerCategory('Todos');
    }

    if (options.highlightPartner) {
      setSelectedPartnerCategory('Todos');
      setPartnerSearch('');
      setHighlightedPartnerId(options.highlightPartner);
    } else if (!clean.startsWith('/aliados')) {
      setHighlightedPartnerId(null);
    }

    if (options.preselectedService) {
      setFormState((prev) => ({
        ...prev,
        solutionLine: options.preselectedService,
        details: options.prefillDetails || prev.details,
      }));
      setBriefReady(null);
    }

    if (options.meetingMode) {
      setFormState((prev) => ({
        ...prev,
        meetingMode: options.meetingMode,
      }));
    }

    setSolutionSubTab(typeof options.solutionTab === 'number' ? options.solutionTab : 0);
    setCurrentPath(clean);

    // Actualizar URL limpia en Vercel / Cloudflare sin recargar ni abrir pestaña
    try {
      window.history.pushState({}, '', clean);
    } catch (err) {
      // Fallback silencioso en entornos embebidos con origen restringido
    }

    if (options.scrollToId) {
      setTimeout(() => {
        const targetEl = document.getElementById(options.scrollToId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 90);
    } else if (options.focusContactForm) {
      setTimeout(() => {
        if (contactFormRef.current) {
          contactFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 110);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Botón reutilizable de navegación interna 100% en la misma pestaña (<button type="button">)
  const NavButton = ({ to, options, className = '', children, title }) => (
    <button
      type="button"
      title={title}
      onClick={() => navigateTo(to, options)}
      className={`text-left cursor-pointer ${className}`}
    >
      {children}
    </button>
  );

  // Control suave de apertura/cierre de Mega-Menús sin parpadeos
  const openMegaMenu = (key) => {
    if (megaCloseTimerRef.current) clearTimeout(megaCloseTimerRef.current);
    setActiveMega(key);
  };

  const scheduleCloseMegaMenu = () => {
    if (megaCloseTimerRef.current) clearTimeout(megaCloseTimerRef.current);
    megaCloseTimerRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 170);
  };

  // Estado horario en tiempo real en Caracas (UTC-4 VET)
  const officeStatus = useMemo(() => {
    try {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const vet = new Date(utcMs - 4 * 3600000);
      const day = vet.getDay();
      const mins = vet.getHours() * 60 + vet.getMinutes();
      const isOpen = day >= 1 && day <= 5 && mins >= 510 && mins <= 1050;
      const hh = String(vet.getHours()).padStart(2, '0');
      const mm = String(vet.getMinutes()).padStart(2, '0');
      return {
        isOpen,
        vetClock: `${hh}:${mm} VET`,
        shortStatus: isOpen ? 'NOC & Sede Caracas · Abierto' : 'NOC Activo · Oficina Lun–Vie 08:30–17:30',
      };
    } catch {
      return {
        isOpen: true,
        vetClock: 'Caracas VET',
        shortStatus: 'Sede Caracas · Lun–Vie 08:30–17:30',
      };
    }
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text);
    showToast(`${label} copiado: ${text}`);
  };

  // URL para el enlace secundario explícito de WhatsApp (solo en /contacto, /soporte y tarjeta FAQ)
  const buildWhatsAppHref = (text) =>
    `https://wa.me/584242712180?text=${encodeURIComponent(text)}`;

  // Resultados dinámicos del Command Palette (⌘K) — TODOS navegan en la misma pestaña
  const commandItems = useMemo(() => {
    const baseItems = [
      { group: 'Páginas Principales', label: 'Inicio · Plataforma Ejecutiva Asimetrix', to: '/' },
      { group: 'Arquitectura Unificada', label: '✦ Asimetrix Core · Gobernanza, Observabilidad & Comparador 2026', to: '/core' },
      { group: 'Páginas Principales', label: 'Portafolio General de Soluciones B2B', to: '/soluciones' },
      { group: 'Páginas Principales', label: 'Ecosistema Global de Aliados Tecnológicos', to: '/aliados' },
      { group: 'Páginas Principales', label: 'Centro de Recursos, Diagnóstico TI y Guías CIO', to: '/recursos' },
      { group: 'Páginas Principales', label: 'Soporte, Continuidad Operativa, SLAs y Triaje NOC', to: '/soporte' },
      { group: 'Páginas Principales', label: 'Nuestra Organización, Valores y Metodología', to: '/organizacion' },
      { group: 'Páginas Principales', label: 'Contacto y Google Maps · Torre Chacao Piso 7', to: '/contacto' },
      ...SOLUTIONS_CATALOG.map((s) => ({
        group: 'Líneas de Solución Dedicadas',
        label: `${s.title} (${s.layerTag})`,
        to: `/soluciones/${s.slug}`,
      })),
      ...PARTNERS_DATA.map((p) => ({
        group: 'Ficha de Integración de Fabricantes Aliados',
        label: `${p.name} (${p.tier}) — Ver integración en Aliados`,
        to: '/aliados',
        options: { highlightPartner: p.id },
      })),
    ];

    if (!cmdQuery.trim()) return baseItems.slice(0, 12);
    const q = cmdQuery.toLowerCase();
    return baseItems.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [cmdQuery]);

  // Datos derivados para Home, Aliados, Diagnóstico y Google Maps
  const activeHeroConsole = useMemo(
    () => HERO_CONSOLE_TABS.find((t) => t.id === heroTab) || HERO_CONSOLE_TABS[0],
    [heroTab]
  );

  const activeIndustry = useMemo(
    () => INDUSTRIES_DATA.find((i) => i.id === selectedIndustryId) || INDUSTRIES_DATA[0],
    [selectedIndustryId]
  );

  const filteredPartners = useMemo(() => {
    const list = PARTNERS_DATA.filter((p) => {
      const matchCat = selectedPartnerCategory === 'Todos' || p.category === selectedPartnerCategory;
      const q = partnerSearch.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (highlightedPartnerId) {
      return [...list].sort((a, b) =>
        a.id === highlightedPartnerId ? -1 : b.id === highlightedPartnerId ? 1 : 0
      );
    }
    return list;
  }, [selectedPartnerCategory, partnerSearch, highlightedPartnerId]);

  // Recomendación calculada del Simulador de Diagnóstico TI (/recursos)
  const diagnosticRecommendation = useMemo(() => {
    const map = {
      continuidad: {
        title: 'Arquitectura de Alta Disponibilidad & Respaldo Inmutable',
        solutionName: 'Adecuación y Optimización de Infraestructura Crítica',
        route: '/soluciones/infraestructura',
        score: diagEnv === 'onprem' ? 64 : 78,
        summary:
          'Priorizamos eliminar puntos únicos de falla en servidores y almacenamiento, segmentar la red local y blindar sus datos críticos con bóvedas inmutables.',
        allies: ['hpe', 'vmware', 'veeam', 'aruba', 'juniper'],
      },
      cloud: {
        title: 'Modernización Multi-Cloud & Automatización Operativa',
        solutionName: 'Transformación Digital, Cloud y Automatización',
        route: '/soluciones/transformacion-digital',
        score: diagScale === 'enterprise' ? 86 : 79,
        summary:
          'Diseñamos una Landing Zone gobernada bajo disciplina FinOps e integramos flujos BPM/RPA para acelerar procesos clave sin elevar costos fijos.',
        allies: ['aws', 'azure', 'google', 'redhat', 'microsoft'],
      },
      ia: {
        title: 'Observabilidad Autónoma AIOps, IA Privada & Ciberdefensa',
        solutionName: 'Soluciones de Avanzada, IA Privada y Ciberseguridad',
        route: '/soluciones/tecnologia-punta',
        score: 88,
        summary:
          'Implementamos correlación predictiva de incidentes full-stack y copilotos RAG aislados sobre su propia documentación corporativa bajo Zero-Trust.',
        allies: ['opsramp', 'azure', 'google', 'microsoft', 'redhat'],
      },
      gobernanza: {
        title: 'Plan Maestro TI, Optimización FinOps & Gobierno ITSM',
        solutionName: 'Soluciones Estratégicas y Consultoría TI',
        route: '/soluciones/estrategicas',
        score: 82,
        summary:
          'Alineamos contratos, licenciamiento e inversiones tecnológicas con indicadores financieros claros y mesas de servicio auditables.',
        allies: ['atlassian', 'microsoft', 'hpe', 'aws'],
      },
    };
    return map[diagPriority] || map.continuidad;
  }, [diagPriority, diagEnv, diagScale]);

  // Cálculos del Evaluador CFO / Director TI (/recursos/modernizar)
  const tcoSimulation = useMemo(() => {
    const annualRiskExposure = Math.round(tcoDowntimeCost * 8.5 + tcoServers * 420);
    const annualAutomationRecovery = Math.round(tcoManualHours * 12 * 18);
    const estimatedSavingsPct = Math.min(44, Math.max(24, Math.round(22 + tcoServers * 0.45)));
    return {
      annualRiskExposure,
      annualAutomationRecovery,
      estimatedSavingsPct,
    };
  }, [tcoServers, tcoDowntimeCost, tcoManualHours]);

  // Google Maps URLs (/contacto)
  const currentLandmark = useMemo(
    () => CHACAO_LANDMARKS.find((l) => l.id === selectedLandmarkId) || CHACAO_LANDMARKS[0],
    [selectedLandmarkId]
  );

  const googleMapsEmbedUrl = useMemo(() => {
    const encodedQ = encodeURIComponent(currentLandmark.query);
    return `https://maps.google.com/maps?q=${encodedQ}&t=${mapType}&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`;
  }, [currentLandmark, mapType, mapZoom]);

  const googleDirectionsUrl = useMemo(() => {
    const presetObj = CARACAS_ORIGINS.find((o) => o.id === selectedOriginPreset);
    const originText = customOrigin.trim()
      ? customOrigin.trim()
      : presetObj
      ? presetObj.query
      : 'Altamira, Caracas, Venezuela';
    const destination = 'Torre Chacao, Av. Francisco de Miranda, Chacao, Caracas, Venezuela';
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
      originText
    )}&destination=${encodeURIComponent(destination)}&travelmode=${travelMode}`;
  }, [selectedOriginPreset, customOrigin, travelMode]);

  const updateMapView = (updater) => {
    setMapLoading(true);
    updater();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const code = `ASMX-${Math.floor(100000 + Math.random() * 900000)}`;
    setBriefReady({
      ...formState,
      code,
      createdAt: new Date().toLocaleString('es-VE'),
    });
    showToast('Brief ejecutivo generado y listo para despacho');
  };

  // Determinación de vista activa según currentPath
  const activeSectionKey = useMemo(() => {
    if (currentPath === '/') return 'home';
    if (currentPath.startsWith('/core')) return 'core';
    if (currentPath.startsWith('/soluciones')) return 'soluciones';
    if (currentPath.startsWith('/aliados')) return 'aliados';
    if (currentPath.startsWith('/recursos')) return 'recursos';
    if (currentPath.startsWith('/soporte')) return 'soporte';
    if (currentPath.startsWith('/organizacion')) return 'organizacion';
    if (currentPath.startsWith('/contacto')) return 'contacto';
    return 'home';
  }, [currentPath]);

  // ==========================================================================
  // SUB-RENDER: MAPA INTERACTIVO GOOGLE MAPS (USADO EN /contacto)
  // ==========================================================================
  const renderGoogleMapsCenter = (isFullscreen = false) => (
    <div
      className={`relative rounded-3xl overflow-hidden border border-[#E4E7F2] bg-[#EEF1FA] shadow-[0_20px_50px_-20px_rgba(20,17,59,0.16)] ${
        isFullscreen ? 'h-[74vh]' : 'h-[470px] sm:h-[520px]'
      }`}
    >
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md">
          <button
            type="button"
            onClick={() => updateMapView(() => setMapType('m'))}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              mapType === 'm' ? 'bg-[#322D86] text-white shadow-sm' : 'text-slate-700 hover:text-[#322D86]'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Mapa Vial</span>
          </button>
          <button
            type="button"
            onClick={() => updateMapView(() => setMapType('h'))}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              mapType === 'h' ? 'bg-[#322D86] text-white shadow-sm' : 'text-slate-700 hover:text-[#322D86]'
            }`}
          >
            <Satellite className="w-3.5 h-3.5" />
            <span>Satelital</span>
          </button>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <div className="hidden sm:inline-flex items-center p-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md">
            {[
              { label: 'Edificio · 18x', z: 18 },
              { label: 'Eje Chacao · 16x', z: 16 },
              { label: 'Caracas · 13x', z: 13 },
            ].map((preset) => (
              <button
                key={preset.z}
                type="button"
                onClick={() => updateMapView(() => setMapZoom(preset.z))}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  mapZoom === preset.z ? 'bg-[#F5B400] text-[#14113B]' : 'text-slate-600 hover:text-[#322D86]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md overflow-hidden">
            <button
              type="button"
              onClick={() => updateMapView(() => setMapZoom((z) => Math.max(11, z - 1)))}
              className="p-2 text-slate-700 hover:bg-slate-100"
              title="Alejar"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="px-2 text-[11px] font-bold text-[#322D86]">
              {mapZoom}x
            </span>
            <button
              type="button"
              onClick={() => updateMapView(() => setMapZoom((z) => Math.min(20, z + 1)))}
              className="p-2 text-slate-700 hover:bg-slate-100"
              title="Acercar"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowFloatingCard((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md text-xs font-bold text-slate-700 hover:text-[#322D86]"
          >
            {showFloatingCard ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{showFloatingCard ? 'Despejar' : 'Ficha Sede'}</span>
          </button>

          <button
            type="button"
            onClick={() => setFullscreenMapOpen(!isFullscreen)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#14113B] text-white shadow-md text-xs font-bold hover:bg-[#322D86]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-[#F5B400]" />
                <span>Cerrar</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-[#F5B400]" />
                <span className="hidden sm:inline">Expandir</span>
              </>
            )}
          </button>
        </div>
      </div>

      {mapLoading && (
        <div className="absolute inset-0 z-10 bg-white/45 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-[#14113B] text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg">
            <RefreshCw className="w-3.5 h-3.5 text-[#F5B400] animate-spin" />
            <span>Actualizando cartografía...</span>
          </div>
        </div>
      )}

      <iframe
        key={googleMapsEmbedUrl}
        title="Sede Asimetrix Soluciones Tecnológicas - Torre Chacao Piso 7"
        src={googleMapsEmbedUrl}
        onLoad={() => setMapLoading(false)}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`w-full h-full border-0 transition-opacity duration-500 ${mapLoading ? 'opacity-70' : 'opacity-100'}`}
      />

      {showFloatingCard && (
        <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:max-w-md z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E4E7F2] p-4 shadow-[0_20px_45px_-15px_rgba(20,17,59,0.28)]">
          <div className="flex items-start justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800">
              <span className={`w-2 h-2 rounded-full ${officeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-[#F5B400]'}`} />
              <span>{officeStatus.shortStatus}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowFloatingCard(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-2.5">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold uppercase text-[#322D86]">
              {currentLandmark.badge} · {currentLandmark.coords}
            </span>
            <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
              {currentLandmark.title}
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{currentLandmark.detail}</p>
          </div>

          <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                copyToClipboard('Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas', 'Dirección oficial')
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F7FC] hover:bg-slate-200/70 border border-[#E4E7F2] text-xs font-bold text-slate-800"
            >
              <Copy className="w-3.5 h-3.5 text-[#322D86]" />
              <span>Copiar dirección</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFullscreenMapOpen(false);
                setFormState((prev) => ({
                  ...prev,
                  meetingMode: 'Reunión presencial en Torre Chacao · Piso 7',
                }));
                contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold shadow-sm"
            >
              <Building2 className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Agendar en Piso 7</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // ==========================================================================
  // VISTAS DEDICADAS MULTIPÁGINA (100% NAVEGACIÓN EN LA MISMA PESTAÑA)
  // ==========================================================================

  // VISTA 1: PÁGINA PRINCIPAL EJECUTIVA (/)
  const renderHomePage = () => (
    <>
      {/* HERO EJECUTIVO CON ASIMETRIX CORE LIVE CONSOLE */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-white">
        <div
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[980px] h-[440px] rounded-full blur-[135px] pointer-events-none opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(50,45,134,0.16) 0%, rgba(245,180,0,0.12) 55%, transparent 75%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <NavButton
              to="/core"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F6F7FC] hover:bg-[#ECEFFA] border border-[#E4E7F2] text-xs font-bold text-[#322D86] mb-6 shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Arquitectura Empresarial, Multi-Cloud, IA Privada &amp; Continuidad Operativa</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#322D86]" />
            </NavButton>

            <h1
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-slate-950 leading-[1.07]"
            >
              Ingeniería tecnológica que{' '}
              <span className="relative inline-block text-[#322D86]">
                conecta, automatiza y blinda
                <span className="absolute left-0 right-0 -bottom-1 h-2.5 bg-[#F5B400]/35 -z-10 rounded-full" />
              </span>{' '}
              el crecimiento de su empresa
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Integramos infraestructura crítica, nube híbrida, automatización de procesos y ciberseguridad junto a los fabricantes tecnológicos líderes del mundo, adaptados a la realidad operativa de su organización.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <NavButton
                to="/contacto"
                options={{ focusContactForm: true }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-sm sm:text-base font-bold shadow-[0_16px_35px_-10px_rgba(50,45,134,0.55)] transition-all"
              >
                <span>Solicitar diagnóstico con un especialista</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </NavButton>

              <NavButton
                to="/soluciones"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#F6F7FC] text-slate-900 border border-[#E4E7F2] text-sm sm:text-base font-bold transition-all"
              >
                <span>Explorar soluciones</span>
                <ChevronRight className="w-4 h-4 text-[#322D86]" />
              </NavButton>
            </div>
          </div>

          {/* ASIMETRIX CORE LIVE CONSOLE */}
          <div className="mt-14 max-w-5xl mx-auto rounded-[30px] bg-[#0E0C2B] text-white border border-[#2B266E] shadow-[0_32px_90px_-22px_rgba(20,17,59,0.45)] overflow-hidden">
            <div className="px-4 sm:px-6 py-3.5 bg-[#14113B] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400/90" />
                <span className="w-3 h-3 rounded-full bg-[#F5B400]" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="ml-2 text-[11px] font-semibold text-indigo-200/80"
                >
                  asimetrix.core // live-architecture-fabric
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {HERO_CONSOLE_TABS.map((tab) => {
                  const active = tab.id === heroTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHeroTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#F5B400] text-[#14113B] shadow-sm'
                          : 'bg-white/5 text-indigo-100 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="text-[11px] font-bold uppercase tracking-wider text-[#F5B400]"
                  >
                    {activeHeroConsole.badge}
                  </span>
                  <h2
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg sm:text-2xl font-extrabold text-white mt-1"
                  >
                    {activeHeroConsole.title}
                  </h2>
                </div>
                <span className="self-start md:self-center inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{activeHeroConsole.metricPill}</span>
                </span>
              </div>

              <div className="relative pt-7">
                <svg
                  viewBox="0 0 800 36"
                  className="hidden lg:block w-full h-8 mb-2 pointer-events-none"
                  fill="none"
                >
                  <line x1="80" y1="18" x2="720" y2="18" stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeDasharray="6 6" />
                  <circle r="5" fill="#F5B400">
                    <animateMotion dur="3.4s" repeatCount="indefinite" path="M 80 18 L 720 18" />
                  </circle>
                  <circle r="4" fill="#38BDF8">
                    <animateMotion dur="3.4s" begin="1.7s" repeatCount="indefinite" path="M 80 18 L 720 18" />
                  </circle>
                </svg>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {activeHeroConsole.nodes.map((node, idx) => (
                    <div
                      key={node.main}
                      className="rounded-2xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 p-4 transition-all"
                    >
                      <div className="flex items-center justify-between text-[10px] text-indigo-300 mb-1.5">
                        <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{node.top}</span>
                        <span
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[#F5B400] font-bold"
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-white">
                        {node.main}
                      </div>
                      <div className="text-xs text-emerald-300 font-medium mt-1">{node.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Clic en fabricante -> navega en la MISMA pestaña a /aliados resaltando ese aliado */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-indigo-200 font-medium">
                    Fabricantes integrados en esta capa (clic para ver su ficha en Aliados):
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {activeHeroConsole.allies.map((allyId) => {
                      const allyObj = PARTNERS_DATA.find((p) => p.id === allyId);
                      if (!allyObj) return null;
                      return (
                        <NavButton
                          key={allyObj.id}
                          to="/aliados"
                          options={{ highlightPartner: allyObj.id }}
                          title={`Ver integración de ${allyObj.name} en Aliados`}
                          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all"
                        >
                          <PartnerLogo brand={allyObj.id} inverted className="h-5 w-auto" />
                        </NavButton>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE CONTINUO DE ALIADOS — NAVEGA EN LA MISMA PESTAÑA A /aliados RESALTANDO LA MARCA */}
      <section className="py-8 bg-[#F6F7FC] border-y border-[#E4E7F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-2">
          <p
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[11px] font-bold uppercase tracking-widest text-slate-500"
          >
            ECOSISTEMA GLOBAL DE ALIADOS TECNOLÓGICOS · INTEGRACIÓN CERTIFICADA
          </p>
          <NavButton
            to="/aliados"
            className="text-xs font-bold text-[#322D86] hover:underline inline-flex items-center gap-1"
          >
            <span>Explorar catálogo de Aliados</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
          </NavButton>
        </div>

        <div className="animate-atom-marquee gap-4 px-4">
          {[...PARTNERS_DATA, ...PARTNERS_DATA].map((partner, idx) => (
            <NavButton
              key={`${partner.id}-${idx}`}
              to="/aliados"
              options={{ highlightPartner: partner.id }}
              title={`Ver integración de ${partner.name}`}
              className="group px-6 py-3.5 rounded-2xl bg-white border border-[#E4E7F2] hover:border-[#322D86]/45 flex items-center gap-3 shrink-0 transition-all shadow-sm"
            >
              <PartnerLogo brand={partner.id} className="h-7 w-auto" />
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#322D86] transition-colors" />
            </NavButton>
          ))}
        </div>
      </section>

      {/* TRES PROBLEMAS QUE FRENAN TU OPERACIÓN (ESTILO ROCKETBOT) */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
            >
              DIAGNÓSTICO DE REALIDAD EMPRESARIAL
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
            >
              Tres problemas que frenan su operación y crecimiento
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Identificamos y eliminamos las fricciones estructurales que encarecen la operación y ponen en riesgo la continuidad del negocio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldAlert,
                tag: 'PROBLEMA 01 · RIESGO DE PARADA',
                title: 'Fragilidad en infraestructura crítica',
                problem:
                  'Servidores envejecidos, redes sin segmentar y respaldos vulnerables que convierten cualquier falla física o ataque en días de inactividad.',
                resolution:
                  'Clusters HA sin puntos únicos de falla, redes Zero-Trust y bóvedas inmutables con recuperación verificada en minutos.',
                linkTo: '/soluciones/infraestructura',
                linkLabel: 'Ver Infraestructura Crítica',
              },
              {
                icon: Workflow,
                tag: 'PROBLEMA 02 · LENTITUD OPERATIVA',
                title: 'Procesos manuales y silos de datos',
                problem:
                  'Equipos clave atrapados conciliando hojas de cálculo entre sistemas aislados que frenan cierres financieros, ventas y atención.',
                resolution:
                  'Automatización BPM/RPA conectada a su ERP y arquitecturas Multi-Cloud elásticas con disciplina financiera FinOps.',
                linkTo: '/soluciones/transformacion-digital',
                linkLabel: 'Ver Transformación Digital',
              },
              {
                icon: EyeOff,
                tag: 'PROBLEMA 03 · CEGUERA REACTIVA',
                title: 'Exposición sin observabilidad ni IA gobernada',
                problem:
                  'Enterarse de las caídas cuando reclama el cliente y usar IA pública sin resguardo sobre información corporativa confidencial.',
                resolution:
                  'Observabilidad predictiva AIOps full-stack, defensa activa TDR y agentes de IA privados sobre sus propios repositorios.',
                linkTo: '/soluciones/tecnologia-punta',
                linkLabel: 'Ver Tecnología de Punta',
              },
            ].map((card) => {
              const IconC = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-[28px] bg-[#F6F7FC] border border-[#E4E7F2] hover:border-[#322D86]/40 p-7 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-white border border-[#E4E7F2] text-[#322D86]"
                      >
                        {card.tag}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-[#322D86]/10 text-[#322D86] flex items-center justify-center">
                        <IconC className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-extrabold text-slate-950">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{card.problem}</p>

                    <div className="mt-4 p-4 rounded-2xl bg-white border border-[#E4E7F2]">
                      <div
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="text-[10px] font-bold uppercase text-emerald-700 mb-1"
                      >
                        ✓ Respuesta Asimetrix
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">{card.resolution}</p>
                    </div>
                  </div>

                  <NavButton
                    to={card.linkTo}
                    className="mt-6 pt-4 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86] hover:text-[#14113B]"
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                  </NavButton>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENTO GRID DE 5 TARJETAS CON MINI-UI MOCKUPS ESTILO ATOM + CAPAS CONECTADAS */}
      <section className="py-20 lg:py-28 bg-[#F6F7FC] border-y border-[#E4E7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                ARQUITECTURA CONECTADA EN 3 CAPAS · SUITE BENTO
              </span>
              <h2
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
              >
                 Cinco capacidades sincronizadas en una sola plataforma
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Haga clic en cualquier módulo para cargar su arquitectura detallada en esta misma ventana.
              </p>
            </div>

            <NavButton
              to="/soluciones"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs sm:text-sm font-bold shadow-sm"
            >
              <span>Ver catálogo completo de Soluciones</span>
              <ArrowRight className="w-4 h-4 text-[#F5B400]" />
            </NavButton>
          </div>

          {/* Bento Grid de 5 tarjetas estilo Atom */}
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Tarjeta 1 Destacada Oscura: Asimetrix Core (6 cols) */}
            <div className="lg:col-span-7 rounded-[28px] bg-[#14113B] text-white p-7 sm:p-8 border border-[#2C2675] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
                  >
                    ✦ ASIMETRIX CORE · ORQUESTACIÓN UNIFICADA
                  </span>
                  <span className="text-xs font-bold text-emerald-300">99.98% SLA</span>
                </div>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl font-black mt-4">
                  Un solo plano de control entre su Data Center, la Nube e IA
                </h3>
                <p className="text-sm text-indigo-100 mt-2 leading-relaxed">
                  Unificamos observabilidad AIOps, gobierno de seguridad Zero-Trust y eficiencia FinOps para que dirección de TI tenga visibilidad total en tiempo real.
                </p>

                {/* Mini-UI Mockup embebido */}
                <div className="mt-5 rounded-2xl bg-[#0E0C2B] border border-white/10 p-4 grid sm:grid-cols-3 gap-3">
                  {[
                    { k: 'CAPA 01 · INFRA HA', v: 'Clusters N+1 Activos', s: 'RPO < 5 min' },
                    { k: 'CAPA 02 · CLOUD & RPA', v: 'Landing Zones + Bots', s: '-68% ciclo' },
                    { k: 'CAPA 03 · IA & AIOPS', v: 'OpsRamp + RAG Privado', s: '-82% alertas' },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                      <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[9.5px] font-bold text-[#F5B400]">
                        {m.k}
                      </div>
                      <div className="text-xs font-extrabold text-white mt-1">{m.v}</div>
                      <div className="text-[11px] text-emerald-300 mt-0.5">{m.s}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-indigo-200">Comparador interactivo Tradicional vs. Asimetrix 2026</span>
                <NavButton
                  to="/core"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs font-extrabold"
                >
                  <span>Explorar Asimetrix Core</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </NavButton>
              </div>
            </div>

            {/* Tarjeta 2: Infraestructura Crítica (5 cols) */}
            <div className="lg:col-span-5 rounded-[28px] bg-white p-7 border border-[#E4E7F2] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]">
                    CAPA 01 · DATA CENTER &amp; DRP
                  </span>
                  <Server className="w-5 h-5 text-[#322D86]" />
                </div>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950 mt-3">
                  Infraestructura Crítica e Inmutabilidad
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Servidores HPE, clusters VMware/Red Hat, redes Aruba &amp; Juniper y bóvedas Veeam 3-2-1-1-0.
                </p>

                {/* Mini-UI Health Mockup */}
                <div className="mt-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>Cluster vSphere / RHEL HA</span>
                    <span className="text-emerald-600">● Balanceado</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="w-[94%] h-full bg-[#322D86] rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Bóveda Inmutable Veeam</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[#322D86] font-bold">
                      Verificada 100%
                    </span>
                  </div>
                </div>
              </div>

              <NavButton
                to="/soluciones/infraestructura"
                className="mt-5 pt-3.5 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86]"
              >
                <span>Abrir arquitectura de Infraestructura</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </NavButton>
            </div>

            {/* Tarjeta 3: Transformación Digital & Cloud (4 cols) */}
            <div className="lg:col-span-4 rounded-[28px] bg-white p-6 sm:p-7 border border-[#E4E7F2] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]">
                    CAPA 02 · MULTI-CLOUD &amp; RPA
                  </span>
                  <Cloud className="w-5 h-5 text-[#322D86]" />
                </div>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-black text-slate-950 mt-3">
                  Transformación Digital y Automatización
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Landing Zones en AWS, Azure y Google Cloud junto a robots BPM/RPA conectados a su ERP 24/7.
                </p>
                <div className="mt-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3 flex flex-wrap gap-1.5">
                  {['ERP → RPA Sync', 'Landing Zone', 'BigQuery / BI'].map((b) => (
                    <span key={b} className="px-2.5 py-1 rounded-lg bg-white border border-[#E4E7F2] text-[11px] font-bold text-slate-700">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <NavButton
                to="/soluciones/transformacion-digital"
                className="mt-5 pt-3 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86]"
              >
                <span>Abrir Transformación Digital</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </NavButton>
            </div>

            {/* Tarjeta 4: Tecnología de Punta IA & AIOps (4 cols) */}
            <div className="lg:col-span-4 rounded-[28px] bg-white p-6 sm:p-7 border border-[#E4E7F2] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]">
                    CAPA 03 · IA PRIVADA &amp; TDR
                  </span>
                  <Cpu className="w-5 h-5 text-[#322D86]" />
                </div>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-black text-slate-950 mt-3">
                  Tecnología de Punta, IA &amp; Ciberseguridad
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Agentes RAG sobre repositorios privados sin fuga de datos, OpsRamp AIOps y defensa Zero-Trust.
                </p>
                <div className="mt-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3 text-[11px] font-semibold text-slate-700">
                  <span className="text-emerald-700 font-extrabold">● Tenant Privado:</span> Cifrado extremo &amp; Entra ID
                </div>
              </div>
              <NavButton
                to="/soluciones/tecnologia-punta"
                className="mt-5 pt-3 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86]"
              >
                <span>Abrir Tecnología de Punta</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </NavButton>
            </div>

            {/* Tarjeta 5: Soluciones Estratégicas & FinOps (4 cols) */}
            <div className="lg:col-span-4 rounded-[28px] bg-white p-6 sm:p-7 border border-[#E4E7F2] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]">
                    CAPA 03 · FINOPS &amp; ITSM
                  </span>
                  <Compass className="w-5 h-5 text-[#322D86]" />
                </div>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-black text-slate-950 mt-3">
                  Soluciones Estratégicas y Gobernanza
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Plan maestro de arquitectura TI, optimización de licenciamiento y gobierno ITIL con Atlassian.
                </p>
                <div className="mt-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">Ahorro OPEX Objetivo</span>
                  <span className="text-[#322D86]">-31% auditado</span>
                </div>
              </div>
              <NavButton
                to="/soluciones/estrategicas"
                className="mt-5 pt-3 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86]"
              >
                <span>Abrir Soluciones Estratégicas</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </NavButton>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTOR INTERACTIVO DE SOLUCIONES POR INDUSTRIA */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                ARQUITECTURAS VERTICALES
              </span>
              <h2
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
              >
                Soluciones adaptadas a la exigencia de su industria
              </h2>
            </div>

            <NavButton
              to="/recursos"
              options={{ scrollToId: 'sec-industrias' }}
              className="text-xs sm:text-sm font-extrabold text-[#322D86] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Abrir Hub de Industrias y Diagnóstico TI</span>
              <ArrowRight className="w-4 h-4 text-[#F5B400]" />
            </NavButton>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {INDUSTRIES_DATA.map((ind) => {
              const IconI = ind.icon;
              const active = ind.id === selectedIndustryId;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setSelectedIndustryId(ind.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                    active
                      ? 'bg-[#322D86] text-white border-[#322D86] shadow-md'
                      : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                  }`}
                >
                  <IconI className={`w-4 h-4 ${active ? 'text-[#F5B400]' : 'text-[#322D86]'}`} />
                  <span>{ind.name}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-[28px] bg-[#F6F7FC] border border-[#E4E7F2] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="inline-block text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800"
              >
                IMPACTO REFERENCIAL: {activeIndustry.kpi}
              </span>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950">
                {activeIndustry.headline}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{activeIndustry.pain}</p>

              <div className="space-y-2.5 pt-2">
                {activeIndustry.processes.map((proc) => (
                  <div key={proc} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-[#322D86] shrink-0 mt-1" />
                    <span>{proc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E4E7F2] p-6 space-y-5 shadow-sm">
              <div>
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-slate-500 mb-3"
                >
                  STACK MULTI-VENDOR RECOMENDADO
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {activeIndustry.allies.map((id) => {
                    const p = PARTNERS_DATA.find((x) => x.id === id);
                    if (!p) return null;
                    return (
                      <NavButton
                        key={p.id}
                        to="/aliados"
                        options={{ highlightPartner: p.id }}
                        title={`Ver integración de ${p.name}`}
                        className="px-3.5 py-2 rounded-xl bg-[#F6F7FC] hover:bg-slate-100 border border-[#E4E7F2] transition-colors"
                      >
                        <PartnerLogo brand={p.id} className="h-5 w-auto" />
                      </NavButton>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4E7F2] flex flex-col gap-2.5">
                <NavButton
                  to="/recursos"
                  options={{ scrollToId: 'sec-diagnostico' }}
                  className="w-full py-3.5 px-5 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Simular diagnóstico para mi sector</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                </NavButton>
                <NavButton
                  to="/contacto"
                  options={{
                    focusContactForm: true,
                    prefillDetails: `Consulta de arquitectura vertical para el sector: ${activeIndustry.name}.`,
                  }}
                  className="w-full py-3 px-5 rounded-full bg-[#F6F7FC] hover:bg-slate-200/60 text-slate-800 border border-[#E4E7F2] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Cotizar arquitectura con un especialista</span>
                </NavButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA 01 / 02 / 03 */}
      <section className="py-16 lg:py-20 bg-[#F6F7FC] border-t border-[#E4E7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#322D86]">
              EJECUCIÓN SIN IMPROVISACIONES
            </span>
            <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Metodología de ingeniería en tres tiempos
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                n: '01',
                t: 'Diagnóstico & Blueprint',
                d: 'Evaluamos cargas, riesgos, licenciamiento y SLAs antes de proponer cualquier inversión.',
                to: '/recursos',
                opts: { scrollToId: 'sec-diagnostico' },
                cta: 'Abrir Simulador TI',
              },
              {
                n: '02',
                t: 'Arquitectura e Integración',
                d: 'Despliegue certificado junto a marcas globales líderes sin ventanas traumáticas de corte.',
                to: '/organizacion',
                opts: { scrollToId: 'sec-metodologia' },
                cta: 'Ver Metodología Completa',
              },
              {
                n: '03',
                t: 'Operación Continua & NOC',
                d: 'Acompañamiento desde Caracas con monitoreo predictivo AIOps y soporte gobernado.',
                to: '/soporte',
                opts: {},
                cta: 'Explorar Soporte y SLAs',
              },
            ].map((s) => (
              <div key={s.n} className="rounded-3xl bg-white border border-[#E4E7F2] p-7 flex flex-col justify-between shadow-sm">
                <div>
                  <span style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl font-black text-[#322D86]/20">
                    {s.n}
                  </span>
                  <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-extrabold text-slate-950 mt-1">
                    {s.t}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.d}</p>
                </div>
                <NavButton
                  to={s.to}
                  options={s.opts}
                  className="mt-5 pt-3 border-t border-[#E4E7F2] w-full text-xs font-extrabold text-[#322D86] inline-flex items-center justify-between"
                >
                  <span>{s.cta}</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                </NavButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ EJECUTIVO DE 2 COLUMNAS EN HOME + BANNER CTA EN #14113B */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#E4E7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-5 space-y-4">
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#322D86]">
                PREGUNTAS FRECUENTES EJECUTIVAS
              </span>
              <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950">
                Respuestas claras para decisiones tecnológicas críticas
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Acompañamos a juntas directivas, gerencias de TI y operaciones en todo el ciclo de transformación e infraestructura.
              </p>

              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 space-y-3">
                <div className="text-sm font-extrabold text-slate-900">¿Desea revisar su arquitectura actual?</div>
                <p className="text-xs text-slate-600">
                  Sede Torre Chacao 19-02, Piso 7, Caracas · Lun–Vie 08:30–17:30 VET
                </p>
                <NavButton
                  to="/contacto"
                  options={{ focusContactForm: true }}
                  className="w-full py-3 px-4 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Agendar evaluación en Contacto</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                </NavButton>
                <a
                  href={buildWhatsAppHref('Hola Asimetrix Soluciones Tecnológicas, tengo una consulta sobre arquitectura empresarial.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-white hover:bg-slate-50 border border-[#E4E7F2] text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Abrir chat en WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {SUPPORT_FAQS.slice(0, 4).map((faq, idx) => {
                const open = homeFaqIdx === idx;
                return (
                  <div key={faq.q} className="rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setHomeFaqIdx(open ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-slate-900">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-[#322D86] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed bg-white border-t border-[#E4E7F2]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Banner CTA Ejecutivo Final en #14113B */}
          <div className="rounded-[32px] bg-gradient-to-br from-[#14113B] via-[#1D1952] to-[#322D86] text-white p-8 sm:p-14 relative overflow-hidden">
            <div
              className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{ backgroundColor: '#F5B400' }}
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-xs font-bold uppercase tracking-widest text-[#F5B400]"
                >
                  SEDE TORRE CHACAO · PISO 7 · CARACAS
                </span>
                <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-4xl font-black mt-2 leading-tight">
                  Construyamos la arquitectura tecnológica de su próximo quinquenio
                </h2>
                <p className="mt-3 text-sm sm:text-base text-indigo-100">
                  Coordine una mesa técnica presencial en nuestras oficinas de Chacao o vía videoconferencia ejecutiva.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <NavButton
                  to="/contacto"
                  options={{ focusContactForm: true }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-sm font-extrabold shadow-lg transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Agendar evaluación en Contacto</span>
                </NavButton>
                <NavButton
                  to="/recursos"
                  options={{ scrollToId: 'sec-diagnostico' }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold"
                >
                  <Sliders className="w-4 h-4 text-[#F5B400]" />
                  <span>Simular Diagnóstico TI</span>
                </NavButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  // VISTA 1B: PÁGINA DEDICADA ✦ ASIMETRIX CORE (/core)
  const renderCorePage = () => {
    const compareRows = [
      {
        layer: 'infra',
        area: 'Centro de Datos & Respaldos',
        legacy: 'Servidores aislados y copias de seguridad expuestas en la misma red ante ataques de ransomware.',
        core: 'Clusters HA N+1 HPE/VMware/RHEL y bóveda Veeam 3-2-1-1-0 criptográficamente inmutable.',
      },
      {
        layer: 'cloud',
        area: 'Nube & Flujos de Negocio',
        legacy: 'Crecimiento cloud desordenado sin control de costos y carga manual repetitiva entre sistemas.',
        core: 'Landing Zones gobernadas con FinOps (-31% gasto ocioso) y robots BPM/RPA operando 24/7.',
      },
      {
        layer: 'ai',
        area: 'Observabilidad & Adopción de IA',
        legacy: 'Múltiples pantallas de alertas inconexas y riesgo de fuga documental en chats de IA públicos.',
        core: 'Correlación autónoma OpsRamp AIOps (-82% ruido) y copilotos RAG en tenants 100% privados.',
      },
      {
        layer: 'gov',
        area: 'Seguridad & Gobernanza TI',
        legacy: 'Perímetro tradicional plano y cambios en producción sin trazabilidad ni acuerdos de servicio.',
        core: 'Microsegmentación Zero-Trust (Aruba, Juniper, Entra ID) y mesa ITIL auditable en Atlassian.',
      },
    ].filter((r) => coreCompareLayer === 'all' || r.layer === coreCompareLayer);

    return (
      <div className="bg-white">
        <section className="py-16 lg:py-22 bg-[#14113B] text-white relative overflow-hidden">
          <div
            className="absolute -right-24 -top-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: '#F5B400' }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase px-3.5 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>✦ ASIMETRIX CORE · ARQUITECTURA DE REFERENCIA 2026</span>
            </span>
            <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-4 max-w-4xl leading-tight">
              Gobernanza, observabilidad y resiliencia unificadas de punta a punta
            </h1>
            <p className="mt-4 text-base sm:text-lg text-indigo-100 max-w-3xl leading-relaxed">
              Asimetrix Core es nuestro marco de ingeniería para integrar infraestructura local, múltiples nubes, automatización e inteligencia artificial bajo un único modelo operativo seguro y medible.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <NavButton
                to="/contacto"
                options={{
                  focusContactForm: true,
                  preselectedService: 'Soluciones Estratégicas y Consultoría TI',
                  prefillDetails: 'Deseo conocer cómo implementar el marco de arquitectura unificada Asimetrix Core.',
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-sm font-extrabold"
              >
                <span>Solicitar sesión de arquitectura Core</span>
                <ArrowRight className="w-4 h-4" />
              </NavButton>
              <NavButton
                to="/recursos"
                options={{ scrollToId: 'sec-diagnostico' }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold"
              >
                <span>Evaluar madurez actual en 60s</span>
              </NavButton>
            </div>
          </div>
        </section>

        {/* Pilares de Asimetrix Core */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-5 mb-16">
              {[
                { icon: Server, t: 'Base Inmutable', d: 'Alta disponibilidad física/virtual y recuperación verificada ante desastres.', to: '/soluciones/infraestructura' },
                { icon: Cloud, t: 'Nube & Flujo Ágil', d: 'Arquitectura híbrida Multi-Cloud y automatización BPM/RPA sin fricción.', to: '/soluciones/transformacion-digital' },
                { icon: Cpu, t: 'AIOps & IA Privada', d: 'Detección predictiva OpsRamp y agentes generativos sobre datos aislados.', to: '/soluciones/tecnologia-punta' },
                { icon: Compass, t: 'Gobierno & FinOps', d: 'Control financiero continuo y trazabilidad ITSM alineada al negocio.', to: '/soluciones/estrategicas' },
              ].map((p) => {
                const IconP = p.icon;
                return (
                  <div key={p.t} className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center mb-4">
                        <IconP className="w-5 h-5" />
                      </div>
                      <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-extrabold text-slate-950">
                        {p.t}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{p.d}</p>
                    </div>
                    <NavButton
                      to={p.to}
                      className="mt-5 pt-3 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86]"
                    >
                      <span>Explorar práctica</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                    </NavButton>
                  </div>
                );
              })}
            </div>

            {/* Comparador Interactivo Tradicional vs. Asimetrix 2026 */}
            <div className="rounded-[30px] bg-[#F6F7FC] border border-[#E4E7F2] p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                <div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
                    COMPARADOR ARQUITECTÓNICO INTERACTIVO
                  </span>
                  <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                    Operación Tradicional Fragmentada vs. Asimetrix Core 2026
                  </h2>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', l: 'Todas las capas' },
                    { id: 'infra', l: 'Infraestructura' },
                    { id: 'cloud', l: 'Cloud & RPA' },
                    { id: 'ai', l: 'IA & AIOps' },
                    { id: 'gov', l: 'Gobernanza' },
                  ].map((flt) => (
                    <button
                      key={flt.id}
                      type="button"
                      onClick={() => setCoreCompareLayer(flt.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                        coreCompareLayer === flt.id
                          ? 'bg-[#322D86] text-white border-[#322D86]'
                          : 'bg-white text-slate-700 border-[#E4E7F2]'
                      }`}
                    >
                      {flt.l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {compareRows.map((row) => (
                  <div key={row.area} className="rounded-2xl bg-white border border-[#E4E7F2] p-5 grid lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-3">
                      <span style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-black text-slate-950">
                        {row.area}
                      </span>
                    </div>
                    <div className="lg:col-span-4 p-3.5 rounded-xl bg-rose-50/70 border border-rose-100 text-xs text-slate-700">
                      <strong className="text-rose-700 block mb-1">Esquema Tradicional Reactivo:</strong>
                      {row.legacy}
                    </div>
                    <div className="lg:col-span-5 p-3.5 rounded-xl bg-emerald-50/75 border border-emerald-200 text-xs text-slate-900 font-medium">
                      <strong className="text-emerald-800 block mb-1">Estándar Asimetrix Core 2026:</strong>
                      {row.core}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // VISTA 2: SUITE DE SOLUCIONES (/soluciones) O PÁGINA PROFUNDA DE UNA SOLUCIÓN (/soluciones/:slug)
  const renderSolutionsPage = () => {
    const slug = currentPath.startsWith('/soluciones/') ? currentPath.replace('/soluciones/', '') : null;
    const activeSol = slug ? SOLUTIONS_CATALOG.find((s) => s.slug === slug) : null;

    if (!activeSol) {
      return (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                PORTAFOLIO DE INGENIERÍA EMPRESARIAL
              </span>
              <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black text-slate-950 mt-2">
                Suite de Soluciones Tecnológicas 2026
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                Cada práctica de ingeniería de Asimetrix posee arquitectura validada, entregables auditables y respaldo directo de fabricantes globales. Seleccione una línea para cargar su expediente técnico en pantalla.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-7">
              {SOLUTIONS_CATALOG.map((sol) => {
                const IconS = sol.icon;
                return (
                  <div
                    key={sol.slug}
                    className="rounded-[30px] bg-[#F6F7FC] border border-[#E4E7F2] hover:border-[#322D86]/45 p-7 sm:p-9 flex flex-col justify-between transition-all shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[11px] font-bold px-3 py-1 rounded-full bg-white border border-[#E4E7F2] text-[#322D86]"
                        >
                          {sol.code}
                        </span>
                        <div className="w-11 h-11 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center">
                          <IconS className="w-5 h-5" />
                        </div>
                      </div>

                      <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl font-black text-slate-950 mt-5">
                        {sol.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{sol.subtitle}</p>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {sol.capabilities.map((c, cIdx) => (
                          <NavButton
                            key={c.id}
                            to={`/soluciones/${sol.slug}`}
                            options={{ solutionTab: cIdx }}
                            className="rounded-2xl bg-white hover:border-[#322D86]/40 border border-[#E4E7F2] p-3 transition-colors"
                          >
                            <div className="text-xs font-extrabold text-slate-900">{c.tabLabel}</div>
                            <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Ver entregables →</div>
                          </NavButton>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E4E7F2] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {sol.allies.slice(0, 4).map((b) => (
                          <PartnerLogo key={b} brand={b} className="h-5 w-auto" />
                        ))}
                      </div>

                      <NavButton
                        to={`/soluciones/${sol.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold"
                      >
                        <span>Explorar solución</span>
                        <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                      </NavButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    }

    const activeCap = activeSol.capabilities[solutionSubTab] || activeSol.capabilities[0];
    const IconActive = activeSol.icon;

    return (
      <div className="bg-white">
        <section className="py-14 lg:py-20 bg-[#14113B] text-white relative overflow-hidden">
          <div
            className="absolute -right-24 -top-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: '#F5B400' }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
              >
                {activeSol.code}
              </span>
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/10 text-indigo-100"
              >
                {activeSol.layerTag}
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black leading-tight">
                  {activeSol.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-indigo-100 leading-relaxed">{activeSol.subtitle}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <NavButton
                    to="/contacto"
                    options={{
                      preselectedService: activeSol.title,
                      focusContactForm: true,
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-sm font-extrabold"
                  >
                    <span>Cotizar arquitectura de esta línea</span>
                    <ArrowRight className="w-4 h-4" />
                  </NavButton>
                  <NavButton
                    to="/soluciones"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold"
                  >
                    <span>Ver todas las líneas de solución</span>
                  </NavButton>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#0E0C2B] border border-white/15 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <IconActive className="w-5 h-5 text-[#F5B400]" />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-indigo-200">
                      FLUJO TÉCNICO DE ARQUITECTURA
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    {activeSol.heroKpi}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeSol.blueprintNodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
                      <span
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="w-6 h-6 rounded-lg bg-[#F5B400] text-[#14113B] text-xs font-black flex items-center justify-center shrink-0"
                      >
                        {i + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white">{node}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {activeSol.capabilities.map((cap, idx) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSolutionSubTab(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                    solutionSubTab === idx
                      ? 'bg-[#322D86] text-white border-[#322D86] shadow-md'
                      : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                  }`}
                >
                  {cap.tabLabel}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-3xl bg-rose-50/70 border border-rose-200 p-6">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-rose-700">
                    Desafío Empresarial
                  </span>
                  <p className="text-sm text-slate-800 mt-2 leading-relaxed font-medium">{activeCap.challenge}</p>
                </div>

                <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-[#322D86]">
                    Ejecución e Ingeniería Asimetrix
                  </span>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed">{activeCap.execution}</p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E4E7F2] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-emerald-700">
                    Entregables Ejecutivos Auditables
                  </span>
                  <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950 mt-1 mb-4">
                    Qué recibe su organización en {activeCap.tabLabel}
                  </h3>
                  <div className="space-y-3">
                    {activeCap.deliverables.map((d) => (
                      <div key={d} className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-sm font-bold text-slate-900">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E4E7F2] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-slate-500 block mb-2.5">
                      Fabricantes integrados (clic para ver ficha en Aliados):
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {activeSol.allies.map((allyId) => {
                        const p = PARTNERS_DATA.find((x) => x.id === allyId);
                        if (!p) return null;
                        return (
                          <NavButton
                            key={p.id}
                            to="/aliados"
                            options={{ highlightPartner: p.id }}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F7FC] hover:bg-slate-100 border border-[#E4E7F2]"
                          >
                            <PartnerLogo brand={p.id} className="h-5 w-auto" />
                          </NavButton>
                        );
                      })}
                    </div>
                  </div>

                  <NavButton
                    to="/contacto"
                    options={{
                      preselectedService: activeSol.title,
                      prefillDetails: `Interés específico en capacidad: ${activeCap.tabLabel} (${activeSol.shortTitle}).`,
                      focusContactForm: true,
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold"
                  >
                    <span>Agendar evaluación de {activeCap.tabLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                  </NavButton>
                </div>
              </div>
            </div>

            <div className="mt-14 rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 sm:p-8">
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl sm:text-2xl font-black text-slate-950 mb-5">
                Comparativa Operativa: Esquema Tradicional vs. Estándar Asimetrix 2026
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {activeSol.comparator.map((row) => (
                  <div key={row.metric} className="rounded-2xl bg-white border border-[#E4E7F2] p-5 space-y-3">
                    <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-[#322D86]">
                      {row.metric}
                    </div>
                    <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-100 text-xs text-slate-600">
                      <strong className="text-rose-700 block mb-0.5">Enfoque Reactivo:</strong>
                      {row.legacy}
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 font-medium">
                      <strong className="text-emerald-800 block mb-0.5">Arquitectura Asimetrix:</strong>
                      {row.modern}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeSol.phases.map((ph) => (
                <div key={ph.step} className="rounded-3xl bg-white border border-[#E4E7F2] p-6">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-[#F5B400] bg-[#14113B] px-2.5 py-1 rounded-lg">
                    FASE {ph.step}
                  </span>
                  <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950 mt-3">
                    {ph.name}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{ph.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  // VISTA 3: PÁGINA DEDICADA DE ALIADOS TECNOLÓGICOS (/aliados)
  // CERO mención al número 13. Enlace secundario explícito "Visitar web oficial ↗"
  const renderPartnersPage = () => {
    const highlightedObj = highlightedPartnerId
      ? PARTNERS_DATA.find((p) => p.id === highlightedPartnerId)
      : null;

    return (
      <div className="bg-white">
        <section className="py-14 lg:py-20 bg-[#14113B] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#F5B400]"
            >
              ECOSISTEMA GLOBAL DE ALIADOS
            </span>
            <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-2 max-w-4xl">
              Nuestros Aliados Tecnológicos de Clase Mundial
            </h1>
            <p className="mt-4 text-base sm:text-lg text-indigo-100 max-w-3xl leading-relaxed">
              Integramos localmente en Venezuela las plataformas líderes de infraestructura, nube, virtualización, redes, observabilidad y ciber-resiliencia. Filtre por especialidad, cotice integración con Asimetrix o visite el portal oficial de cada fabricante.
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {highlightedObj && (
              <div className="mb-8 rounded-2xl bg-[#F6F7FC] border-2 border-[#322D86] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 rounded-xl bg-white border border-[#E4E7F2]">
                    <PartnerLogo brand={highlightedObj.id} className="h-7 w-auto" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase text-[#322D86]">
                      Fabricante seleccionado · {highlightedObj.category}
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {highlightedObj.name} — {highlightedObj.role}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHighlightedPartnerId(null)}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E4E7F2] text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  Quitar resaltado
                </button>
              </div>
            )}

            {/* Filtros sin salir de la pestaña y sin contadores numéricos */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
              <div className="flex flex-wrap gap-2">
                {[
                  'Todos',
                  'Nube & Productividad',
                  'Infraestructura & Redes',
                  'Virtualización & Linux',
                  'Observabilidad, Respaldo & Gobernanza',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedPartnerCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                      selectedPartnerCategory === cat
                        ? 'bg-[#322D86] text-white border-[#322D86] shadow-sm'
                        : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={partnerSearch}
                  onChange={(e) => setPartnerSearch(e.target.value)}
                  placeholder="Buscar fabricante o especialidad..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPartners.map((partner) => {
                const isHighlighted = partner.id === highlightedPartnerId;
                return (
                  <div
                    key={partner.id}
                    className={`rounded-[26px] bg-white border p-6 flex flex-col justify-between transition-all ${
                      isHighlighted
                        ? 'border-2 border-[#322D86] ring-4 ring-[#F5B400]/25 shadow-lg'
                        : 'border-[#E4E7F2] hover:border-[#322D86]/50 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E4E7F2]">
                        <PartnerLogo brand={partner.id} className="h-8 w-auto" />
                        <span
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]"
                        >
                          {partner.tier}
                        </span>
                      </div>

                      <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950">
                        {partner.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{partner.role}</p>

                      <div className="mt-4 space-y-1.5">
                        {partner.useCases.map((uc) => (
                          <div key={uc} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{uc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Acción Primaria (MISMA PESTAÑA -> /contacto) + Acción Secundaria Explícita (Web Oficial ↗) */}
                    <div className="mt-6 pt-4 border-t border-[#E4E7F2] flex flex-wrap items-center justify-between gap-2">
                      <NavButton
                        to="/contacto"
                        options={{
                          focusContactForm: true,
                          prefillDetails: `Requiero asesoría e integración local con tecnología ${partner.name} (${partner.tier}).`,
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold transition-colors"
                      >
                        <span>Cotizar integración</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                      </NavButton>

                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#322D86] transition-colors"
                      >
                        <span>Visitar web oficial</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#F5B400]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Arquitecturas Multi-Marca */}
            <div className="mt-16 rounded-[30px] bg-[#F6F7FC] border border-[#E4E7F2] p-7 sm:p-10">
              <div className="max-w-2xl mb-8">
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
                  SINERGIA TECNOLÓGICA
                </span>
                <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                  Arquitecturas de Referencia Multi-Marca
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Combinamos lo mejor de cada fabricante en stacks probados para máxima compatibilidad y soporte empresarial.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {[
                  {
                    title: 'Data Center Híbrido Inmutable',
                    desc: 'Cómputo HPE + Virtualización VMware/Red Hat + Bóveda Veeam sincronizada hacia Azure o AWS.',
                    brands: ['hpe', 'vmware', 'redhat', 'veeam'],
                  },
                  {
                    title: 'Campus Corporativo Zero-Trust',
                    desc: 'Núcleo de red Juniper + Wi-Fi empresarial HPE Aruba + Identidad condicional Microsoft Entra ID.',
                    brands: ['juniper', 'aruba', 'microsoft', 'hp'],
                  },
                  {
                    title: 'Operación Autónoma AIOps & IA',
                    desc: 'Observabilidad OpsRamp + Mesa ITSM Atlassian + Analítica e IA privada en Google Cloud y Azure.',
                    brands: ['opsramp', 'atlassian', 'google', 'azure'],
                  },
                ].map((arch) => (
                  <div key={arch.title} className="rounded-2xl bg-white border border-[#E4E7F2] p-6 flex flex-col justify-between">
                    <div>
                      <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950">
                        {arch.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{arch.desc}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E4E7F2] flex flex-wrap items-center gap-3">
                      {arch.brands.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            setSelectedPartnerCategory('Todos');
                            setPartnerSearch('');
                            setHighlightedPartnerId(b);
                            window.scrollTo({ top: 260, behavior: 'smooth' });
                          }}
                          title="Resaltar fabricante en el catálogo"
                          className="hover:opacity-80 transition-opacity"
                        >
                          <PartnerLogo brand={b} className="h-5 w-auto" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // VISTA 4: CENTRO DE RECURSOS EJECUTIVOS (/recursos) + GUÍAS EN MODAL MISMA PESTAÑA
  const renderResourcesPage = () => (
    <div className="bg-white">
      <section className="py-14 lg:py-20 bg-[#14113B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#F5B400]">
            HERRAMIENTAS PARA CIOs, DIRECTORES DE TI &amp; FINANZAS
          </span>
          <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-2">
            Centro de Recursos, Guías y Diagnóstico TI
          </h1>
          <p className="mt-3 text-base sm:text-lg text-indigo-100 max-w-3xl">
            Evalúe en 3 pasos la madurez de su operación, lea nuestras guías ejecutivas de arquitectura sin salir de esta ventana y simule el impacto económico de modernizar su plataforma.
          </p>
        </div>
      </section>

      {/* 1. Simulador Interactivo de Diagnóstico TI */}
      <section id="sec-diagnostico" className="py-16 lg:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[30px] bg-[#F6F7FC] border border-[#E4E7F2] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
                  01 · SIMULADOR DE MADUREZ Y ARQUITECTURA EN 3 PASOS
                </span>
                <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                  Diagnóstico Rápido de Prioridad Tecnológica
                </h2>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-600 mb-2">
                  Paso 1 · Prioridad Estratégica Principal
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    { id: 'continuidad', label: 'Infraestructura HA & Backup Inmutable' },
                    { id: 'cloud', label: 'Migración Cloud & Automatización RPA' },
                    { id: 'ia', label: 'IA Privada, AIOps & Ciberseguridad' },
                    { id: 'gobernanza', label: 'Optimización FinOps & Gobierno ITSM' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDiagPriority(opt.id)}
                      className={`p-3 rounded-2xl border text-left text-xs font-bold transition-all ${
                        diagPriority === opt.id
                          ? 'bg-[#322D86] text-white border-[#322D86]'
                          : 'bg-white text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-600 mb-2">Paso 2 · Entorno Actual</label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'onprem', l: '100% Local' },
                      { id: 'hibrido', l: 'Híbrido' },
                      { id: 'cloud', l: 'Multi-Cloud' },
                    ].map((e) => (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => setDiagEnv(e.id)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border ${
                          diagEnv === e.id ? 'bg-[#F5B400] text-[#14113B] border-[#F5B400]' : 'bg-white text-slate-700 border-[#E4E7F2]'
                        }`}
                      >
                        {e.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-600 mb-2">Paso 3 · Escala Operativa</label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'crecimiento', l: '1-3 Sedes' },
                      { id: 'corporativo', l: 'Multi-Sede' },
                      { id: 'enterprise', l: 'Misión Crítica 24/7' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setDiagScale(s.id)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border ${
                          diagScale === s.id ? 'bg-[#F5B400] text-[#14113B] border-[#F5B400]' : 'bg-white text-slate-700 border-[#E4E7F2]'
                        }`}
                      >
                        {s.l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-[#14113B] text-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-[#F5B400]">
                  RUTA RECOMENDADA ASIMETRIX
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold">
                  Índice de Preparación: {diagnosticRecommendation.score}/100
                </span>
              </div>

              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl sm:text-2xl font-black">
                {diagnosticRecommendation.title}
              </h3>
              <p className="text-sm text-indigo-100 leading-relaxed">{diagnosticRecommendation.summary}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {diagnosticRecommendation.allies.map((b) => (
                  <NavButton
                    key={b}
                    to="/aliados"
                    options={{ highlightPartner: b }}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20"
                  >
                    <PartnerLogo brand={b} inverted className="h-5 w-auto" />
                  </NavButton>
                ))}
              </div>

              {/* Ambos botones navegan en la MISMA pestaña */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <NavButton
                  to={diagnosticRecommendation.route}
                  className="flex-1 py-3 px-4 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs font-extrabold text-center inline-flex items-center justify-center gap-1.5"
                >
                  <span>Ver arquitectura recomendada</span>
                  <ArrowRight className="w-4 h-4" />
                </NavButton>
                <NavButton
                  to="/contacto"
                  options={{
                    preselectedService: diagnosticRecommendation.solutionName,
                    prefillDetails: `Diagnóstico TI completado: ${diagnosticRecommendation.title} (Entorno: ${diagEnv}, Escala: ${diagScale}). Solicito sesión con especialista.`,
                    focusContactForm: true,
                  }}
                  className="py-3 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <span>Agendar evaluación con este resultado</span>
                </NavButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Guías Ejecutivas para CIOs y Gerentes (Lectura en Modal en la misma pestaña) */}
      <section id="sec-guias" className="py-16 bg-[#F6F7FC] border-y border-[#E4E7F2] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
              02 · BIBLIOTECA EJECUTIVA B2B
            </span>
            <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Guías de Arquitectura para CIOs y Gerentes de TI
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Abra cada documento técnico directamente en pantalla sin descargas forzadas ni pestañas externas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {EXECUTIVE_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="rounded-3xl bg-white border border-[#E4E7F2] p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-[#322D86]/45 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F6F7FC] text-[#322D86]">
                      {guide.tag}
                    </span>
                    <span className="text-[11px] text-slate-400 font-semibold">{guide.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-extrabold text-slate-950 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{guide.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGuideModal(guide)}
                  className="mt-6 pt-4 border-t border-[#E4E7F2] w-full inline-flex items-center justify-between text-xs font-extrabold text-[#322D86] hover:text-[#14113B]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#F5B400]" />
                    <span>Leer guía ejecutiva aquí</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#322D86]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Evaluador Financiero CFO & TI */}
      <section id="sec-modernizar" className="py-16 bg-white border-b border-[#E4E7F2] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
              03 · EVALUADOR FINANCIERO CFO &amp; TI
            </span>
            <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
              Simulador: Costo de Mantener Deuda Técnica vs. Modernizar
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>Servidores / Cargas Críticas Activas</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[#322D86]">
                    {tcoServers} nodos
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={80}
                  value={tcoServers}
                  onChange={(e) => setTcoServers(Number(e.target.value))}
                  className="w-full accent-[#322D86]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>Impacto Estimado por Hora de Inactividad (USD)</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[#322D86]">
                    ${tcoDowntimeCost.toLocaleString()}/h
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={15000}
                  step={500}
                  value={tcoDowntimeCost}
                  onChange={(e) => setTcoDowntimeCost(Number(e.target.value))}
                  className="w-full accent-[#322D86]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>Horas Mensuales en Tareas Manuales / Reproceso TI</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[#322D86]">
                    {tcoManualHours} h/mes
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={500}
                  step={20}
                  value={tcoManualHours}
                  onChange={(e) => setTcoManualHours(Number(e.target.value))}
                  className="w-full accent-[#322D86]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6">
                <span className="text-xs font-bold text-slate-500">Riesgo Anual Mitigado (HA/DRP)</span>
                <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-2xl font-black text-slate-950 mt-2">
                  ${tcoSimulation.annualRiskExposure.toLocaleString()}
                </div>
                <p className="text-[11px] text-emerald-700 font-semibold mt-2">Protección ante caídas y ransomware</p>
              </div>

              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6">
                <span className="text-xs font-bold text-slate-500">Productividad Recuperada</span>
                <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-2xl font-black text-[#322D86] mt-2">
                  ${tcoSimulation.annualAutomationRecovery.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-500 font-medium mt-2">Automatización BPM/RPA + AIOps</p>
              </div>

              <div className="rounded-3xl bg-[#14113B] text-white p-6">
                <span className="text-xs font-bold text-indigo-200">Eficiencia FinOps Estimada</span>
                <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-2xl font-black text-[#F5B400] mt-2">
                  -{tcoSimulation.estimatedSavingsPct}% OPEX
                </div>
                <p className="text-[11px] text-indigo-200 mt-2">Consolidación de cómputo y licencias</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Hub de Industrias */}
      <section id="sec-industrias" className="py-16 lg:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
            04 · BLUEPRINTS SECTORIALES
          </span>
          <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mt-1 mb-8">
            Matriz Completa de Soluciones por Industria
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_DATA.map((ind) => {
              const IconI = ind.icon;
              return (
                <div key={ind.id} className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center mb-4">
                      <IconI className="w-5 h-5" />
                    </div>
                    <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-extrabold text-slate-950">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{ind.headline}</p>
                    <ul className="mt-4 space-y-1.5">
                      {ind.processes.map((pr) => (
                        <li key={pr} className="text-xs font-semibold text-slate-800 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E4E7F2] flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#322D86]">{ind.kpi}</span>
                    <NavButton
                      to="/contacto"
                      options={{
                        focusContactForm: true,
                        prefillDetails: `Consulta de solución vertical para ${ind.name}.`,
                      }}
                      className="text-xs font-extrabold text-[#322D86] hover:underline"
                    >
                      Consultar →
                    </NavButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Interno de Lectura de Guía Ejecutiva (Misma Pestaña) */}
      {activeGuideModal && (
        <div
          onClick={() => setActiveGuideModal(null)}
          className="fixed inset-0 z-[90] bg-[#14113B]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[30px] bg-white border border-[#E4E7F2] shadow-2xl p-6 sm:p-8 max-h-[86vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4E7F2]">
              <div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold text-[#322D86]">
                  {activeGuideModal.tag} · {activeGuideModal.readTime}
                </span>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl sm:text-2xl font-black text-slate-950 mt-1">
                  {activeGuideModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuideModal(null)}
                className="p-2 rounded-full bg-[#F6F7FC] hover:bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              {activeGuideModal.sections.map((sec) => (
                <div key={sec.heading} className="rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-4">
                  <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-extrabold text-slate-950">
                    {sec.heading}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E4E7F2] flex flex-wrap items-center justify-between gap-3">
              <NavButton
                to={activeGuideModal.recommendedPath}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#322D86] hover:underline"
              >
                <span>Ir a {activeGuideModal.recommendedSolution}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
              </NavButton>

              <NavButton
                to="/contacto"
                options={{
                  preselectedService: activeGuideModal.recommendedSolution,
                  prefillDetails: `Solicito asesoría ejecutiva basada en la guía: "${activeGuideModal.title}".`,
                  focusContactForm: true,
                }}
                className="px-5 py-2.5 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Aplicar en mi empresa</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
              </NavButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // VISTA 5: CENTRO DE SOPORTE, TRIAJE INTERACTIVO NOC, SLAs Y FAQs (/soporte)
  const renderSupportPage = () => {
    const triageData = {
      p1: {
        badge: 'SEVERIDAD CRÍTICA P1 · PRODUCCIÓN DETENIDA',
        sla: 'Respuesta inicial < 15 min · Contención inmediata',
        action: 'Activación simultánea de ingeniero líder de guardia, aislamiento preventivo de red/nodos y protocolo de failover HA o restauración Veeam.',
      },
      p2: {
        badge: 'SEVERIDAD ALTA P2 · DEGRADACIÓN PARCIAL',
        sla: 'Respuesta inicial < 45 min · Diagnóstico AIOps',
        action: 'Correlación de telemetría OpsRamp para identificar cuellos de botella en almacenamiento, enlaces WAN o consumo anómalo en nube.',
      },
      p3: {
        badge: 'CAMBIO PROGRAMADO P3 · VENTANA CONTROLADA',
        sla: 'Planificación ITIL en Jira Service Management',
        action: 'Ejecución de actualizaciones de firmware, parches de seguridad o ampliación de capacidad con plan documentado de rollback.',
      },
    }[supportTriageLevel];

    return (
      <div className="bg-white">
        <section className="py-14 lg:py-20 bg-[#14113B] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#F5B400]">
              CONTINUIDAD OPERATIVA &amp; ACOMPAÑAMIENTO
            </span>
            <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-2">
              Centro de Soporte, NOC Caracas y SLAs
            </h1>
            <p className="mt-3 text-base sm:text-lg text-indigo-100 max-w-3xl">
              No dejamos su operación sola después del despliegue. Gobernamos la disponibilidad, seguridad y evolución continua de su plataforma con métricas auditables.
            </p>
          </div>
        </section>

        {/* Protocolo NOC + Triaje Interactivo en la misma pestaña */}
        <section id="sec-continuidad" className="py-16 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mb-8">
              Flujo de Respuesta NOC en 4 Etapas
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {[
                { step: '01 · Telemetría', title: 'Detección Temprana AIOps', desc: 'Sensores OpsRamp identifican degradación de latencia, disco o red antes de afectar usuarios.' },
                { step: '02 · Triage ITSM', title: 'Apertura & Clasificación', desc: 'Registro trazable en Jira Service Management con asignación inmediata a especialista certificado.' },
                { step: '03 · Contención', title: 'Remediación & Failover', desc: 'Ejecución de playbooks validados, aislamiento preventivo o conmutación de alta disponibilidad.' },
                { step: '04 · Post-Mortem', title: 'Causa Raíz & Blindaje', desc: 'Informe ejecutivo RCA y ajuste definitivo de arquitectura para evitar recurrencia.' },
              ].map((p) => (
                <div key={p.step} className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-[#322D86]">
                    {p.step}
                  </span>
                  <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950 mt-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Simulador de Triaje NOC en la misma pestaña */}
            <div className="rounded-[28px] bg-[#14113B] text-white p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold text-[#F5B400]">
                  TRIAJE INTERACTIVO DE INCIDENTES
                </span>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black">
                  Simule nuestro protocolo según el nivel de urgencia
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { id: 'p1', l: 'Crítico P1' },
                    { id: 'p2', l: 'Degradación P2' },
                    { id: 'p3', l: 'Cambio P3' },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setSupportTriageLevel(lvl.id)}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                        supportTriageLevel === lvl.id
                          ? 'bg-[#F5B400] text-[#14113B]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {lvl.l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#0E0C2B] border border-white/10 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold text-[#F5B400]">
                    {triageData.badge}
                  </span>
                  <span className="text-xs font-bold text-emerald-300">{triageData.sla}</span>
                </div>
                <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">{triageData.action}</p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <NavButton
                    to="/contacto"
                    options={{
                      focusContactForm: true,
                      prefillDetails: `Solicitud de mesa de soporte / contrato SLA (${triageData.badge}).`,
                    }}
                    className="px-4 py-2 rounded-full bg-[#F5B400] text-[#14113B] text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <span>Registrar requerimiento en Contacto</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </NavButton>
                  <a
                    href={buildWhatsAppHref('Hola Asimetrix, requiero asistencia de la mesa de soporte e ingeniería.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Abrir chat en WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F5B400]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modelos de SLA */}
        <section id="sec-sla" className="py-16 bg-[#F6F7FC] border-y border-[#E4E7F2] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mb-8">
              Esquemas de Acompañamiento y Acuerdos de Servicio (SLA)
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  tier: 'ESQUEMA BASE',
                  name: 'Soporte Consultivo Horario Hábil',
                  hours: 'Lun–Vie · 08:30 – 17:30 VET',
                  items: ['Mesa de ayuda ITSM estructurada', 'Actualizaciones programadas de parches y firmware', 'Revisión trimestral de salud de plataforma'],
                  featured: false,
                },
                {
                  tier: 'ESQUEMA CORPORATIVO',
                  name: 'Continuidad & Observabilidad Proactiva',
                  hours: 'Monitoreo AIOps 24/7 + Ingeniería Caracas',
                  items: ['Alertamiento predictivo OpsRamp full-stack', 'Verificación periódica de respaldos inmutables Veeam', 'Comité mensual de capacidad y optimización FinOps'],
                  featured: true,
                },
                {
                  tier: 'MISIÓN CRÍTICA',
                  name: 'Operación Dedicada Multi-Vendor',
                  hours: 'Cobertura Crítica 24/7/365',
                  items: ['Arquitecto líder asignado a su cuenta', 'Simulacros semestrales de recuperación ante desastres (DRP)', 'Escalamiento directo con soporte oficial de fabricantes'],
                  featured: false,
                },
              ].map((m) => (
                <div
                  key={m.name}
                  className={`rounded-3xl p-7 border flex flex-col justify-between ${
                    m.featured
                      ? 'bg-[#14113B] text-white border-[#2E297A] shadow-xl'
                      : 'bg-white text-slate-900 border-[#E4E7F2]'
                  }`}
                >
                  <div>
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${
                        m.featured ? 'bg-[#F5B400] text-[#14113B]' : 'bg-[#F6F7FC] text-[#322D86]'
                      }`}
                    >
                      {m.tier}
                    </span>
                    <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black mt-3">
                      {m.name}
                    </h3>
                    <div className={`text-xs font-bold mt-1 ${m.featured ? 'text-[#F5B400]' : 'text-[#322D86]'}`}>
                      {m.hours}
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {m.items.map((it) => (
                        <li key={it} className={`text-xs flex items-start gap-2 ${m.featured ? 'text-indigo-100' : 'text-slate-600'}`}>
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${m.featured ? 'text-[#F5B400]' : 'text-emerald-600'}`} />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <NavButton
                    to="/contacto"
                    options={{
                      focusContactForm: true,
                      prefillDetails: `Deseo dimensionar el esquema de soporte SLA: ${m.name}.`,
                    }}
                    className={`mt-7 py-3 px-5 rounded-full text-xs font-extrabold text-center ${
                      m.featured
                        ? 'bg-[#F5B400] text-[#14113B] hover:bg-[#E0A300]'
                        : 'bg-[#322D86] text-white hover:bg-[#26216B]'
                    }`}
                  >
                    Dimensionar este acuerdo SLA
                  </NavButton>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preguntas Frecuentes Ejecutivas */}
        <section id="sec-faqs" className="py-16 lg:py-20 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase text-[#322D86]">
                PREGUNTAS FRECUENTES
              </span>
              <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950">
                Claridad técnica y comercial desde el primer día
              </h2>
              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 space-y-3">
                <div className="text-sm font-extrabold text-slate-900">Escalamiento con Ingeniería</div>
                <p className="text-xs text-slate-600">
                  Torre Chacao 19-02, Piso 7, Caracas · Lun–Vie 08:30–17:30 VET
                </p>
                <NavButton
                  to="/contacto"
                  options={{ focusContactForm: true }}
                  className="w-full py-3 px-4 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Ir al formulario ejecutivo</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                </NavButton>
                <a
                  href={buildWhatsAppHref('Hola Asimetrix, requiero información sobre soporte empresarial (+58 424-271-2180).')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-white border border-[#E4E7F2] text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Abrir chat en WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {SUPPORT_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-slate-900">{item.q}</span>
                      <ChevronDown className={`w-5 h-5 text-[#322D86] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed bg-white border-t border-[#E4E7F2]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  };

  // VISTA 6: PÁGINA DEDICADA DE NUESTRA ORGANIZACIÓN (/organizacion)
  const renderOrganizationPage = () => (
    <div className="bg-white">
      <section className="py-14 lg:py-20 bg-[#14113B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#F5B400]">
            IDENTIDAD INSTITUCIONAL · RIF: J-50704779-2
          </span>
          <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-2">
            Nuestra Organización
          </h1>
          <p className="mt-3 text-base sm:text-lg text-indigo-100 max-w-3xl leading-relaxed">
            Ingeniería venezolana con estándar corporativo internacional, enfocada en convertir la complejidad tecnológica en continuidad, eficiencia y ventaja competitiva real.
          </p>
        </div>
      </section>

      {/* Identidad, Propuesta de Valor, Misión y Visión (100% impecables) */}
      <section id="sec-identidad" className="py-16 lg:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-7 flex flex-col justify-between">
            <div>
              <AsimetrixLogo size="md" />
              <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950 mt-6">
                Propuesta de Valor
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Integramos estrategia ejecutiva, arquitectura multi-marca certificada y acompañamiento local cercano en Caracas para que cada proyecto tecnológico entregue resultados verificables desde su puesta en marcha.
              </p>
            </div>
            <div
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="mt-6 pt-4 border-t border-[#E4E7F2] text-xs text-slate-600 space-y-1"
            >
              <div>Asimetrix Soluciones Tecnológicas, C.A.</div>
              <div className="font-bold text-[#322D86]">RIF: J-50704779-2</div>
              <div>Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas</div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#E4E7F2] p-7 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-[#322D86]/10 text-[#322D86] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950">
                Nuestra Misión
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Nuestra misión corporativa es acompañar a nuestros clientes en su evolución tecnológica para ser más competitivos y exitosos, diseñando e implementando soluciones seguras, resilientes y adaptadas a la realidad de su negocio.
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#E4E7F2] p-7 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-[#F5B400]/20 text-[#14113B] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950">
                Nuestra Visión
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Consolidarnos como el referente tecnológico y aliado estratégico de primera elección en el mercado venezolano, reconocidos por la excelencia de nuestra ingeniería en transformación digital, nube e infraestructura crítica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores de Ingeniería */}
      <section id="sec-valores" className="py-16 bg-[#F6F7FC] border-y border-[#E4E7F2] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mb-8">
            Valores Corporativos y de Ingeniería
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ShieldCheck, t: 'Rigor Arquitectónico', d: 'Diseñamos sin improvisaciones, validando compatibilidad, seguridad y tolerancia a fallas.' },
              { icon: Eye, t: 'Transparencia Ejecutiva', d: 'Recomendaciones agnósticas sustentadas en métricas técnicas y retorno financiero real.' },
              { icon: Lock, t: 'Resiliencia por Diseño', d: 'La protección de los datos críticos y la continuidad del cliente son innegociables.' },
              { icon: Headphones, t: 'Compromiso Cercano', d: 'Presencia activa en Caracas y acompañamiento continuo en cada etapa operativa.' },
            ].map((v) => {
              const IconV = v.icon;
              return (
                <div key={v.t} className="rounded-3xl bg-white border border-[#E4E7F2] p-6">
                  <div className="w-10 h-10 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center mb-4">
                    <IconV className="w-5 h-5" />
                  </div>
                  <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950">
                    {v.t}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{v.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Metodología de Ingeniería en 5 Fases */}
      <section id="sec-metodologia" className="py-16 lg:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-2xl sm:text-3xl font-black text-slate-950 mb-8">
            Metodología de Ejecución en 5 Fases
          </h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { f: '01', n: 'Descubrimiento', d: 'Levantamiento de infraestructura, procesos, SLAs y riesgos.' },
              { f: '02', n: 'Arquitectura', d: 'Diseño multi-vendor detallado, dimensionamiento y caso FinOps.' },
              { f: '03', n: 'Implementación', d: 'Despliegue certificado, hardening de seguridad e integración.' },
              { f: '04', n: 'Validación & DRP', d: 'Pruebas de estrés, failover y transferencia documental As-Built.' },
              { f: '05', n: 'Operación AIOps', d: 'Monitoreo continuo, soporte ITSM y evolución trimestral.' },
            ].map((m) => (
              <div key={m.f} className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-5">
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-black text-[#322D86]">
                  FASE {m.f}
                </span>
                <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-extrabold text-slate-950 mt-2">
                  {m.n}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{m.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#14113B] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold text-[#F5B400]">
                PRESENCIA EJECUTIVA EN CARACAS
              </span>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl sm:text-2xl font-black mt-1">
                Visítenos en Torre Chacao, Piso 7
              </h3>
              <p className="text-xs sm:text-sm text-indigo-100 mt-1">
                Av. Francisco de Miranda, Municipio Chacao · Lun–Vie 08:30–17:30 VET
              </p>
            </div>
            <NavButton
              to="/contacto"
              className="px-6 py-3.5 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shrink-0"
            >
              <MapPin className="w-4 h-4" />
              <span>Ver ubicación y agendar reunión</span>
            </NavButton>
          </div>
        </div>
      </section>
    </div>
  );

  // VISTA 7: CONTACTO EJECUTIVO & GOOGLE MAPS COMMAND CENTER (/contacto)
  const renderContactPage = () => (
    <div className="bg-white">
      <section className="py-12 lg:py-16 bg-[#14113B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs font-bold uppercase tracking-widest text-[#F5B400]">
            SEDE CORPORATIVA TORRE CHACAO · PISO 7 · CARACAS
          </span>
          <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-3xl sm:text-5xl font-black mt-2">
            Contacto Ejecutivo y Ubicación Interactiva
          </h1>
          <p className="mt-3 text-base text-indigo-100 max-w-3xl">
            Coordine una sesión presencial en nuestra sala de arquitectura en Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, o agende una videoconferencia técnica.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-slate-500 mr-1">
              Puntos de referencia:
            </span>
            {CHACAO_LANDMARKS.map((lm) => {
              const active = lm.id === selectedLandmarkId;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() =>
                    updateMapView(() => {
                      setSelectedLandmarkId(lm.id);
                      setMapZoom(lm.defaultZoom);
                      setShowFloatingCard(true);
                    })
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    active
                      ? 'bg-[#322D86] text-white border-[#322D86] shadow-sm'
                      : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${active ? 'text-[#F5B400]' : 'text-[#322D86]'}`} />
                  <span>{lm.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              {renderGoogleMapsCenter(false)}

              {/* Planificador Cómo llegar */}
              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm sm:text-base font-extrabold text-slate-950">
                        Cómo llegar a Torre Chacao (Piso 7)
                      </h3>
                      <p className="text-xs text-slate-500">Trace su ruta directa en Google Maps</p>
                    </div>
                  </div>

                  <div className="inline-flex p-1 rounded-full bg-white border border-[#E4E7F2]">
                    <button
                      type="button"
                      onClick={() => setTravelMode('driving')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                        travelMode === 'driving' ? 'bg-[#322D86] text-white' : 'text-slate-600'
                      }`}
                    >
                      <Car className="w-3.5 h-3.5" />
                      <span>Vehículo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravelMode('walking')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                        travelMode === 'walking' ? 'bg-[#322D86] text-white' : 'text-slate-600'
                      }`}
                    >
                      <Footprints className="w-3.5 h-3.5" />
                      <span>Peatonal / Metro</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {CARACAS_ORIGINS.map((orig) => {
                    const isSel = !customOrigin.trim() && selectedOriginPreset === orig.id;
                    return (
                      <button
                        key={orig.id}
                        type="button"
                        onClick={() => {
                          setSelectedOriginPreset(orig.id);
                          setCustomOrigin('');
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                          isSel ? 'bg-[#F5B400] text-[#14113B] border-[#F5B400]' : 'bg-white text-slate-700 border-[#E4E7F2]'
                        }`}
                      >
                        Desde {orig.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={customOrigin}
                    onChange={(e) => setCustomOrigin(e.target.value)}
                    placeholder="O indique otra zona de origen en Caracas..."
                    className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#E4E7F2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86]"
                  />
                  <a
                    href={googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#322D86] hover:bg-[#26216B] text-white text-xs sm:text-sm font-bold shrink-0"
                  >
                    <span>Trazar ruta externa en Google Maps</span>
                    <ExternalLink className="w-4 h-4 text-[#F5B400]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Formulario Ejecutivo B2B */}
            <div ref={contactFormRef} className="lg:col-span-5">
              <div className="rounded-[28px] bg-white border border-[#E4E7F2] p-6 sm:p-8 shadow-[0_24px_60px_-22px_rgba(20,17,59,0.14)]">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E4E7F2]">
                  <div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-[#322D86]">
                      MESA DE INGENIERÍA B2B
                    </span>
                    <h2 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xl font-black text-slate-950 mt-0.5">
                      Agendar Sesión o Propuesta
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                    SLA &lt; 24h
                  </span>
                </div>

                {briefReady ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
                      <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="font-bold text-emerald-800">
                        BRIEF LISTO · {briefReady.code}
                      </div>
                      <p className="text-slate-700 mt-1">
                        Copie el resumen o despáchelo por su canal corporativo preferido:
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] text-xs space-y-1.5">
                      <div><strong>Modalidad:</strong> {briefReady.meetingMode}</div>
                      <div><strong>Contacto:</strong> {briefReady.fullName} ({briefReady.company})</div>
                      <div><strong>Correo / Tel:</strong> {briefReady.email} · {briefReady.phone || 'S/N'}</div>
                      <div><strong>Línea:</strong> {briefReady.solutionLine}</div>
                      <div><strong>Alcance:</strong> {briefReady.details}</div>
                    </div>

                    <a
                      href={`mailto:contacto@asimetrixtech.com?subject=${encodeURIComponent(
                        `[${briefReady.code}] ${briefReady.meetingMode} - ${briefReady.company}`
                      )}&body=${encodeURIComponent(
                        `Modalidad: ${briefReady.meetingMode}\nNombre: ${briefReady.fullName}\nEmpresa: ${briefReady.company}\nCorreo: ${briefReady.email}\nTeléfono: ${briefReady.phone}\nLínea: ${briefReady.solutionLine}\n\nDetalle:\n${briefReady.details}`
                      )}`}
                      className="w-full py-3.5 px-5 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-[#F5B400]" />
                      <span>Enviar por correo a contacto@asimetrixtech.com</span>
                    </a>

                    <a
                      href={buildWhatsAppHref(
                        `*Solicitud Corporativa Asimetrix (${briefReady.code})*\n• Modalidad: ${briefReady.meetingMode}\n• Contacto: ${briefReady.fullName} (${briefReady.company})\n• Correo: ${briefReady.email}\n• Línea: ${briefReady.solutionLine}\n• Detalle: ${briefReady.details}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Abrir chat en WhatsApp (+58 424-271-2180)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setBriefReady(null)}
                      className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      Editar solicitud
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { val: 'Reunión presencial en Torre Chacao · Piso 7', short: 'Presencial · Piso 7', icon: Building2 },
                        { val: 'Sesión Virtual Ejecutiva', short: 'Sesión Virtual', icon: Video },
                      ].map((opt) => {
                        const IconM = opt.icon;
                        const active = formState.meetingMode === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setFormState({ ...formState, meetingMode: opt.val })}
                            className={`p-3 rounded-2xl border text-left flex items-center gap-2 ${
                              active
                                ? 'bg-[#322D86] text-white border-[#322D86]'
                                : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2]'
                            }`}
                          >
                            <IconM className={`w-4 h-4 shrink-0 ${active ? 'text-[#F5B400]' : 'text-[#322D86]'}`} />
                            <span className="text-xs font-bold">{opt.short}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                        placeholder="Nombre y Cargo *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      />
                      <input
                        type="text"
                        required
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="Empresa *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="Correo Corporativo *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      />
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="Teléfono / WhatsApp"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      />
                    </div>

                    <select
                      value={formState.solutionLine}
                      onChange={(e) => setFormState({ ...formState, solutionLine: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                    >
                      {SOLUTIONS_CATALOG.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>

                    <textarea
                      rows={3}
                      required
                      value={formState.details}
                      onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                      placeholder="Describa brevemente su requerimiento o proyecto prioritario *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                    />

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Generar Solicitud Ejecutiva</span>
                      <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                    </button>
                  </form>
                )}

                <div className="mt-5 pt-4 border-t border-[#E4E7F2] space-y-2.5 text-xs text-slate-600">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => copyToClipboard('contacto@asimetrixtech.com', 'Correo')}
                      className="inline-flex items-center gap-1.5 font-bold text-[#322D86] hover:underline"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>contacto@asimetrixtech.com</span>
                    </button>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>+58 (424) 271-2180</span>
                  </div>

                  <a
                    href={buildWhatsAppHref('Hola Asimetrix Soluciones Tecnológicas, deseo coordinar una sesión con un especialista.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F6F7FC] hover:bg-slate-100 border border-[#E4E7F2] text-slate-700 font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Abrir chat en WhatsApp</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {fullscreenMapOpen && (
        <div className="fixed inset-0 z-[85] bg-[#14113B]/80 backdrop-blur-md p-3 sm:p-6 flex flex-col justify-center">
          <div className="max-w-7xl w-full mx-auto bg-white rounded-[32px] p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-lg font-black text-slate-950">
                Asimetrix · Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas
              </h3>
              <button
                type="button"
                onClick={() => setFullscreenMapOpen(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderGoogleMapsCenter(true)}
          </div>
        </div>
      )}
    </div>
  );

  // ==========================================================================
  // RENDER GENERAL CON LA BARRA DE NAVEGACIÓN "WOW" DE ALTA SENIORITY VISUAL
  // ==========================================================================
  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#F5B400] selection:text-[#14113B] flex flex-col"
    >
      <style>{`
        @keyframes atomPartnerMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-atom-marquee {
          display: flex;
          width: max-content;
          animation: atomPartnerMarquee 38s linear infinite;
        }
        .animate-atom-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* TOAST DE CONFIRMACIÓN */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[95] flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#14113B] text-white border border-[#F5B400]/50 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#F5B400] shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMsg}</span>
        </div>
      )}

      {/* ====================================================================
          1. BARRA SUPERIOR DE TELEMETRÍA EJECUTIVA (#14113B)
      ==================================================================== */}
      <div className="bg-[#14113B] text-indigo-100 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-wide text-white">
              <span className={`w-2 h-2 rounded-full ${officeStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#F5B400]'}`} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                ARQUITECTURA &amp; CONTINUIDAD EMPRESARIAL · CARACAS
              </span>
            </span>
            <span className="hidden xl:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-[10px] text-indigo-200 font-medium">
              HPE · AWS · Microsoft · VMware · Red Hat · Veeam · Google
            </span>
          </div>

          <div className="flex items-center gap-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[#F5B400] font-bold transition-colors"
            >
              <Search className="w-3 h-3" />
              <span>Explorador Rápido ⌘K</span>
            </button>
            <span className="hidden md:inline text-indigo-200">{officeStatus.shortStatus}</span>
            <button
              type="button"
              onClick={() => copyToClipboard('contacto@asimetrixtech.com', 'Correo corporativo')}
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#F5B400] transition-colors"
            >
              <Mail className="w-3 h-3 text-[#F5B400]" />
              <span>contacto@asimetrixtech.com</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. NAVBAR FLOTANTE CON SENIORITY VISUAL "WOW" + 5 MEGA-MENÚS EN VIVO
             100% BOTONES INTERNOS EN LA MISMA PESTAÑA (CERO target="_blank")
      ==================================================================== */}
      <header
        onMouseLeave={scheduleCloseMegaMenu}
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#E4E7F2]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          {/* Logo principal -> navega a Inicio (/) en la misma pestaña */}
          <NavButton to="/" className="focus:outline-none shrink-0">
            <AsimetrixLogo size="sm" />
          </NavButton>

          {/* Píldora Central de Navegación con Micro-Iconos + ✦ Asimetrix Core */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#F6F7FC]/90 border border-[#E4E7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            <NavButton
              to="/core"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm transition-all mr-1 ${
                activeSectionKey === 'core'
                  ? 'bg-[#F5B400] text-[#14113B]'
                  : 'bg-gradient-to-r from-[#14113B] via-[#322D86] to-[#14113B] text-white hover:opacity-95'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${activeSectionKey === 'core' ? 'text-[#14113B]' : 'text-[#F5B400]'}`} />
              <span>Asimetrix Core</span>
            </NavButton>

            {[
              { key: 'soluciones', label: 'Soluciones', to: '/soluciones', icon: Layers, hasMega: true },
              { key: 'aliados', label: 'Aliados', to: '/aliados', icon: Globe, hasMega: true },
              { key: 'recursos', label: 'Recursos', to: '/recursos', icon: Sliders, hasMega: true },
              { key: 'soporte', label: 'Soporte', to: '/soporte', icon: Headphones, hasMega: true },
              { key: 'organizacion', label: 'Organización', to: '/organizacion', icon: Building2, hasMega: true },
              { key: 'contacto', label: 'Contacto', to: '/contacto', icon: MapPin, hasMega: false },
            ].map((navItem) => {
              const IconN = navItem.icon;
              const isCurrent = activeSectionKey === navItem.key;
              const isMegaOpen = activeMega === navItem.key;

              return (
                <div
                  key={navItem.key}
                  onMouseEnter={() => (navItem.hasMega ? openMegaMenu(navItem.key) : setActiveMega(null))}
                  className="relative"
                >
                  <NavButton
                    to={navItem.to}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs xl:text-[13px] font-bold transition-all ${
                      isCurrent || isMegaOpen
                        ? 'bg-white text-[#322D86] shadow-sm border border-[#E4E7F2]'
                        : 'text-slate-700 hover:text-[#322D86] hover:bg-white/70'
                    }`}
                  >
                    <IconN className={`w-3.5 h-3.5 ${isCurrent || isMegaOpen ? 'text-[#F5B400]' : 'text-[#322D86]/70'}`} />
                    <span>{navItem.label}</span>
                    {navItem.hasMega && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                          isMegaOpen ? 'rotate-180 text-[#322D86]' : ''
                        }`}
                      />
                    )}
                  </NavButton>
                </div>
              );
            })}
          </nav>

          {/* Cluster Derecho: Spotlight ⌘K + CTA Principal (navega a /contacto en la MISMA pestaña) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              title="Abrir buscador rápido (Ctrl+K / ⌘K)"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#F6F7FC] hover:bg-slate-200/70 border border-[#E4E7F2] text-xs font-bold text-slate-700 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#322D86]" />
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] text-slate-500">
                ⌘K
              </span>
            </button>

            <NavButton
              to="/contacto"
              options={{ focusContactForm: true }}
              className="inline-flex items-center gap-2 pl-4 pr-2.5 py-2 rounded-full bg-[#322D86] hover:bg-[#26216B] text-white text-xs sm:text-[13px] font-extrabold shadow-[0_12px_25px_-8px_rgba(50,45,134,0.55)] transition-all"
            >
              <span>Hablar con un especialista</span>
              <span className="w-6 h-6 rounded-full bg-[#F5B400] text-[#14113B] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </NavButton>
          </div>

          {/* Controles Móvil */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Buscar"
              className="p-2.5 rounded-xl border border-[#E4E7F2] text-[#322D86] bg-[#F6F7FC]"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              aria-label="Menú"
              className="p-2.5 rounded-xl border border-[#E4E7F2] text-slate-900 hover:bg-[#F6F7FC]"
            >
              {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* ==================================================================
            LOS 5 MEGA-MENÚS BENTO CON WIDGETS EN VIVO (#14113B) — MISMA PESTAÑA
        ================================================================== */}
        {activeMega && (
          <div
            onMouseEnter={() => openMegaMenu(activeMega)}
            onMouseLeave={scheduleCloseMegaMenu}
            className="hidden lg:block absolute left-0 right-0 top-full pt-2 z-50"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="rounded-[28px] bg-white border border-[#E4E7F2] shadow-[0_32px_80px_-20px_rgba(20,17,59,0.25)] p-6 overflow-hidden">
                {/* 1. MEGA-MENÚ SOLUCIONES */}
                {activeMega === 'soluciones' && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-8 grid grid-cols-2 gap-3.5">
                      {SOLUTIONS_CATALOG.map((sol) => {
                        const IconS = sol.icon;
                        return (
                          <NavButton
                            key={sol.slug}
                            to={`/soluciones/${sol.slug}`}
                            className="group p-4 rounded-2xl bg-[#F6F7FC]/70 hover:bg-[#F6F7FC] border border-transparent hover:border-[#322D86]/30 transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-[#322D86]/10 group-hover:bg-[#322D86] text-[#322D86] group-hover:text-[#F5B400] flex items-center justify-center transition-colors">
                                  <IconS className="w-5 h-5" />
                                </div>
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#E4E7F2] text-[#322D86]">
                                  <span>{sol.heroKpi}</span>
                                  <ChevronRight className="w-3 h-3 text-[#F5B400]" />
                                </span>
                              </div>
                              <div
                                style={{ fontFamily: "'Montserrat', sans-serif" }}
                                className="text-sm font-extrabold text-slate-950 mt-3 group-hover:text-[#322D86]"
                              >
                                {sol.shortTitle}
                              </div>
                              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{sol.subtitle}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-[#E4E7F2] flex items-center justify-between text-[11px] font-bold text-[#322D86]">
                              <span>{sol.layerTag}</span>
                              <span>Ver solución →</span>
                            </div>
                          </NavButton>
                        );
                      })}
                    </div>

                    <div className="col-span-4 rounded-3xl bg-[#14113B] text-white p-5 flex flex-col justify-between relative overflow-hidden">
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
                          >
                            ● ASIMETRIX CORE FABRIC
                          </span>
                          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold text-emerald-300">
                            99.98% Continuidad
                          </span>
                        </div>

                        <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-black mt-3">
                          Topología Multi-Capa en Vivo
                        </h4>

                        <div className="mt-3 rounded-2xl bg-[#0E0C2B] border border-white/10 p-3">
                          <svg viewBox="0 0 280 120" className="w-full h-28" fill="none">
                            <path d="M45 30 L140 60 L235 30 M45 90 L140 60 L235 90" stroke="rgba(255,255,255,0.18)" strokeWidth="1.6" />
                            <circle r="3.5" fill="#F5B400">
                              <animateMotion dur="2.6s" repeatCount="indefinite" path="M45 30 L140 60 L235 30" />
                            </circle>
                            <circle r="3.5" fill="#34D399">
                              <animateMotion dur="2.8s" repeatCount="indefinite" path="M45 90 L140 60 L235 90" />
                            </circle>

                            <rect x="10" y="16" width="70" height="26" rx="8" fill="#1E1A54" stroke="#4F46E5" />
                            <text x="45" y="33" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">CLOUD</text>

                            <rect x="10" y="78" width="70" height="26" rx="8" fill="#1E1A54" stroke="#4F46E5" />
                            <text x="45" y="95" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">INFRA HA</text>

                            <rect x="102" y="45" width="76" height="30" rx="10" fill="#F5B400" />
                            <text x="140" y="64" textAnchor="middle" fill="#14113B" fontSize="10" fontWeight="900">CORE 2026</text>

                            <rect x="200" y="16" width="70" height="26" rx="8" fill="#1E1A54" stroke="#10B981" />
                            <text x="235" y="33" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">IA / AIOPS</text>

                            <rect x="200" y="78" width="70" height="26" rx="8" fill="#1E1A54" stroke="#10B981" />
                            <text x="235" y="95" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="700">ZERO-TRUST</text>
                          </svg>
                        </div>
                      </div>

                      <NavButton
                        to="/core"
                        className="mt-4 py-2.5 px-4 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <span>Explorar arquitectura Core</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </NavButton>
                    </div>
                  </div>
                )}

                {/* 2. MEGA-MENÚ ALIADOS — NAVEGA EN LA MISMA PESTAÑA A /aliados RESALTANDO MARCA O CATEGORÍA */}
                {activeMega === 'aliados' && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-7 space-y-3">
                      <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] font-bold uppercase text-[#322D86]">
                        DIRECTORIO DE FABRICANTES GLOBALES POR ESPECIALIDAD
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          {
                            cat: 'Nube & Productividad',
                            title: 'Nube, Datos & Productividad',
                            desc: 'AWS, Microsoft, Microsoft Azure y Google Cloud.',
                          },
                          {
                            cat: 'Infraestructura & Redes',
                            title: 'Infraestructura Crítica & Redes',
                            desc: 'HPE, HPE Aruba Networking, Juniper Networks y HP.',
                          },
                          {
                            cat: 'Virtualización & Linux',
                            title: 'Virtualización, Linux & Contenedores',
                            desc: 'VMware y Red Hat Enterprise / OpenShift.',
                          },
                          {
                            cat: 'Observabilidad, Respaldo & Gobernanza',
                            title: 'Observabilidad, Respaldo & Gobernanza',
                            desc: 'OpsRamp, Veeam y Atlassian.',
                          },
                        ].map((item) => (
                          <NavButton
                            key={item.cat}
                            to="/aliados"
                            options={{ partnerCategory: item.cat }}
                            className="group p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E4E7F2] hover:border-[#322D86]/40 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-extrabold text-slate-950 group-hover:text-[#322D86]">
                                {item.title}
                              </span>
                              <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </NavButton>
                        ))}
                      </div>
                      <NavButton
                        to="/aliados"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#322D86] pt-1 hover:underline"
                      >
                        <span>Ver catálogo completo de Nuestros Aliados Tecnológicos</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                      </NavButton>
                    </div>

                    <div className="col-span-5 rounded-3xl bg-[#14113B] text-white p-5 flex flex-col justify-between">
                      <div>
                        <span
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
                        >
                          CONSTELACIÓN MULTI-VENDOR
                        </span>
                        <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-black mt-2.5">
                          Integración Local Certificada
                        </h4>
                        <p className="text-xs text-indigo-200 mt-1">
                          Seleccione una marca para inspeccionar su ficha técnica en Aliados:
                        </p>

                        <div className="mt-3.5 grid grid-cols-4 gap-2">
                          {['hpe', 'aws', 'microsoft', 'vmware', 'redhat', 'veeam', 'google', 'aruba'].map((id) => (
                            <NavButton
                              key={id}
                              to="/aliados"
                              options={{ highlightPartner: id }}
                              className="h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center px-2 transition-all"
                            >
                              <PartnerLogo brand={id} inverted className="h-5 w-auto" />
                            </NavButton>
                          ))}
                        </div>
                      </div>

                      <NavButton
                        to="/aliados"
                        className="mt-4 py-2.5 px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <span>Explorar todas las marcas aliadas</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                      </NavButton>
                    </div>
                  </div>
                )}

                {/* 3. MEGA-MENÚ RECURSOS */}
                {activeMega === 'recursos' && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-8 grid grid-cols-3 gap-3.5">
                      {[
                        {
                          scrollId: 'sec-diagnostico',
                          icon: Sliders,
                          tag: 'INTERACTIVO',
                          title: 'Simulador de Diagnóstico TI',
                          desc: 'Obtenga en 3 pasos su hoja de ruta tecnológica y stack sugerido.',
                        },
                        {
                          scrollId: 'sec-guias',
                          icon: BookOpen,
                          tag: 'GUÍAS CIO',
                          title: 'Guías Ejecutivas de Arquitectura',
                          desc: 'Lectura inmediata sobre DRP Inmutable, FinOps Multi-Cloud e IA Privada.',
                        },
                        {
                          scrollId: 'sec-modernizar',
                          icon: TrendingUp,
                          tag: 'FINOPS & CFO',
                          title: 'Modernizar vs. Mantener',
                          desc: 'Simule el impacto económico de eliminar riesgo operativo y reproceso.',
                        },
                      ].map((r) => {
                        const IconR = r.icon;
                        return (
                          <NavButton
                            key={r.scrollId}
                            to="/recursos"
                            options={{ scrollToId: r.scrollId }}
                            className="group p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E4E7F2] hover:border-[#322D86]/40 transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="w-10 h-10 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center mb-3">
                                <IconR className="w-5 h-5" />
                              </div>
                              <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold text-[#322D86]">
                                {r.tag}
                              </span>
                              <div style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-extrabold text-slate-950 mt-1">
                                {r.title}
                              </div>
                              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{r.desc}</p>
                            </div>
                            <span className="mt-4 text-xs font-extrabold text-[#322D86] inline-flex items-center gap-1">
                              <span>Abrir recurso</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                            </span>
                          </NavButton>
                        );
                      })}
                    </div>

                    <div className="col-span-4 rounded-3xl bg-[#14113B] text-white p-5 flex flex-col justify-between">
                      <div className="flex items-center gap-4">
                        <svg viewBox="0 0 84 84" className="w-20 h-20 shrink-0">
                          <circle cx="42" cy="42" r="34" stroke="rgba(255,255,255,0.12)" strokeWidth="7" fill="none" />
                          <circle
                            cx="42"
                            cy="42"
                            r="34"
                            stroke="#F5B400"
                            strokeWidth="7"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray="213"
                            strokeDashoffset="34"
                            transform="rotate(-90 42 42)"
                          />
                          <text x="42" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
                            2026
                          </text>
                        </svg>
                        <div>
                          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold text-[#F5B400]">
                            ÍNDICE DE MADUREZ TI
                          </span>
                          <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-black mt-1">
                            ¿Qué tan resiliente es hoy su plataforma?
                          </h4>
                          <p className="text-[11px] text-indigo-200 mt-1">
                            Genere un brief técnico listo para comité directivo.
                          </p>
                        </div>
                      </div>

                      <NavButton
                        to="/recursos"
                        options={{ scrollToId: 'sec-diagnostico' }}
                        className="mt-4 py-2.5 px-4 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <span>Evaluar mi operación en 60s</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </NavButton>
                    </div>
                  </div>
                )}

                {/* 4. MEGA-MENÚ SOPORTE — MISMA PESTAÑA */}
                {activeMega === 'soporte' && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-8 grid grid-cols-3 gap-3.5">
                      {[
                        {
                          scrollId: 'sec-continuidad',
                          icon: Activity,
                          title: 'Centro de Continuidad & Triaje NOC',
                          desc: 'Protocolo en 4 etapas y simulador de respuesta por severidad.',
                        },
                        {
                          scrollId: 'sec-sla',
                          icon: FileCheck2,
                          title: 'Modelos de SLA & Operación',
                          desc: 'Acuerdos escalonados desde horario hábil hasta cobertura crítica 24/7.',
                        },
                        {
                          scrollId: 'sec-faqs',
                          icon: HelpCircle,
                          title: 'Preguntas Frecuentes B2B',
                          desc: 'Respuestas claras sobre migraciones, privacidad IA y soporte multi-sede.',
                        },
                      ].map((s) => {
                        const IconSup = s.icon;
                        return (
                          <NavButton
                            key={s.scrollId}
                            to="/soporte"
                            options={{ scrollToId: s.scrollId }}
                            className="group p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E4E7F2] hover:border-[#322D86]/40 transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="w-10 h-10 rounded-2xl bg-[#322D86]/10 text-[#322D86] flex items-center justify-center mb-3">
                                <IconSup className="w-5 h-5" />
                              </div>
                              <div style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-extrabold text-slate-950">
                                {s.title}
                              </div>
                              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{s.desc}</p>
                            </div>
                            <span className="mt-4 text-xs font-extrabold text-[#322D86] inline-flex items-center gap-1">
                              <span>Ir a sección</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                            </span>
                          </NavButton>
                        );
                      })}
                    </div>

                    <div className="col-span-4 rounded-3xl bg-[#14113B] text-white p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            NOC CARACAS · ACTIVO
                          </span>
                          <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] text-indigo-200">
                            {officeStatus.vetClock}
                          </span>
                        </div>

                        <div className="mt-3 rounded-2xl bg-[#0E0C2B] border border-white/10 p-3">
                          <svg viewBox="0 0 260 54" className="w-full h-12" fill="none">
                            <path
                              d="M0 30 H45 L58 10 L72 44 L86 20 L98 30 H155 L168 12 L182 42 L195 26 H260"
                              stroke="#F5B400"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <p className="text-xs text-indigo-200 mt-2">
                          Atención de ingeniería Caracas: <strong className="text-white">+58 (424) 271-2180</strong>
                        </p>
                      </div>

                      <NavButton
                        to="/soporte"
                        options={{ scrollToId: 'sec-continuidad' }}
                        className="mt-3 py-2.5 px-4 rounded-full bg-[#F5B400] hover:bg-[#E0A300] text-[#14113B] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        <span>Abrir Triaje NOC y SLAs</span>
                      </NavButton>
                    </div>
                  </div>
                )}

                {/* 5. MEGA-MENÚ ORGANIZACIÓN — MISMA PESTAÑA */}
                {activeMega === 'organizacion' && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-8 grid grid-cols-2 gap-3.5">
                      {[
                        {
                          to: '/organizacion',
                          opts: { scrollToId: 'sec-identidad' },
                          title: 'Propuesta de Valor, Misión y Visión',
                          desc: 'Nuestro propósito corporativo y liderazgo tecnológico en el mercado venezolano.',
                        },
                        {
                          to: '/organizacion',
                          opts: { scrollToId: 'sec-valores' },
                          title: 'Valores de Ingeniería',
                          desc: 'Rigor arquitectónico, transparencia ejecutiva y ciber-resiliencia por diseño.',
                        },
                        {
                          to: '/organizacion',
                          opts: { scrollToId: 'sec-metodologia' },
                          title: 'Metodología en 5 Fases',
                          desc: 'Desde el levantamiento inicial hasta las pruebas DRP y operación AIOps.',
                        },
                        {
                          to: '/contacto',
                          opts: {},
                          title: 'Sede Torre Chacao (Google Maps)',
                          desc: 'Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas.',
                        },
                      ].map((o) => (
                        <NavButton
                          key={o.title}
                          to={o.to}
                          options={o.opts}
                          className="group p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E4E7F2] hover:border-[#322D86]/40 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-sm font-extrabold text-slate-950 group-hover:text-[#322D86]">
                              {o.title}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                          </div>
                          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{o.desc}</p>
                        </NavButton>
                      ))}
                    </div>

                    <div className="col-span-4 rounded-3xl bg-[#14113B] text-white p-5 flex flex-col justify-between">
                      <div>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold text-[#F5B400]">
                          RIF: J-50704779-2 · CARACAS
                        </span>
                        <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-base font-black mt-1">
                          Sede Ejecutiva Torre Chacao
                        </h4>
                        <svg viewBox="0 0 240 72" className="w-full h-16 mt-2" fill="none">
                          <rect x="18" y="34" width="32" height="38" rx="3" fill="rgba(255,255,255,0.08)" />
                          <rect x="58" y="22" width="38" height="50" rx="3" fill="rgba(255,255,255,0.12)" />
                          <rect x="104" y="8" width="46" height="64" rx="4" fill="#322D86" stroke="#F5B400" strokeWidth="1.5" />
                          <circle cx="127" cy="24" r="4" fill="#F5B400" />
                          <rect x="158" y="28" width="36" height="44" rx="3" fill="rgba(255,255,255,0.1)" />
                          <line x1="6" y1="71" x2="234" y2="71" stroke="rgba(255,255,255,0.2)" />
                        </svg>
                        <p className="text-xs text-indigo-200 mt-1">
                          Av. Francisco de Miranda, Piso 7 · Lun–Vie 08:30–17:30
                        </p>
                      </div>

                      <NavButton
                        to="/contacto"
                        className="mt-3 py-2.5 px-4 rounded-full bg-[#F5B400] text-[#14113B] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <LocateFixed className="w-3.5 h-3.5" />
                        <span>Abrir Mapa Interactivo</span>
                      </NavButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* DRAWER MÓVIL — 100% EN LA MISMA PESTAÑA */}
        {mobileDrawerOpen && (
          <div className="lg:hidden bg-white border-t border-[#E4E7F2] px-4 pt-4 pb-6 space-y-2 shadow-2xl max-h-[84vh] overflow-y-auto">
            <NavButton
              to="/core"
              className="w-full px-4 py-3 rounded-2xl bg-[#14113B] text-white text-sm font-extrabold flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F5B400]" />
                <span>Asimetrix Core · Arquitectura 2026</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#F5B400]" />
            </NavButton>

            {[
              {
                key: 'sol',
                label: 'Soluciones',
                links: [
                  { to: '/soluciones', t: 'Ver Suite Completa de Soluciones' },
                  ...SOLUTIONS_CATALOG.map((s) => ({ to: `/soluciones/${s.slug}`, t: s.shortTitle })),
                ],
              },
              {
                key: 'ali',
                label: 'Aliados',
                links: [
                  { to: '/aliados', t: 'Directorio General de Aliados', opts: { partnerCategory: 'Todos' } },
                  { to: '/aliados', t: 'Nube & Productividad', opts: { partnerCategory: 'Nube & Productividad' } },
                  { to: '/aliados', t: 'Infraestructura & Redes', opts: { partnerCategory: 'Infraestructura & Redes' } },
                  { to: '/aliados', t: 'Virtualización & Linux', opts: { partnerCategory: 'Virtualización & Linux' } },
                  { to: '/aliados', t: 'Observabilidad, Respaldo & Gobernanza', opts: { partnerCategory: 'Observabilidad, Respaldo & Gobernanza' } },
                ],
              },
              {
                key: 'rec',
                label: 'Recursos',
                links: [
                  { to: '/recursos', t: 'Simulador de Diagnóstico TI', opts: { scrollToId: 'sec-diagnostico' } },
                  { to: '/recursos', t: 'Guías Ejecutivas CIO', opts: { scrollToId: 'sec-guias' } },
                  { to: '/recursos', t: 'Evaluador Modernizar vs. Mantener', opts: { scrollToId: 'sec-modernizar' } },
                  { to: '/recursos', t: 'Hub de Industrias', opts: { scrollToId: 'sec-industrias' } },
                ],
              },
              {
                key: 'sop',
                label: 'Soporte',
                links: [
                  { to: '/soporte', t: 'Centro de Continuidad & Triaje NOC', opts: { scrollToId: 'sec-continuidad' } },
                  { to: '/soporte', t: 'Modelos de SLA', opts: { scrollToId: 'sec-sla' } },
                  { to: '/soporte', t: 'Preguntas Frecuentes', opts: { scrollToId: 'sec-faqs' } },
                ],
              },
              {
                key: 'org',
                label: 'Organización',
                links: [
                  { to: '/organizacion', t: 'Misión, Visión y Propuesta de Valor', opts: { scrollToId: 'sec-identidad' } },
                  { to: '/organizacion', t: 'Valores de Ingeniería', opts: { scrollToId: 'sec-valores' } },
                  { to: '/organizacion', t: 'Metodología en 5 Fases', opts: { scrollToId: 'sec-metodologia' } },
                ],
              },
            ].map((grp) => {
              const open = mobileAccordion === grp.key;
              return (
                <div key={grp.key} className="rounded-2xl border border-[#E4E7F2] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(open ? null : grp.key)}
                    className="w-full px-4 py-3.5 bg-[#F6F7FC] flex items-center justify-between text-sm font-extrabold text-slate-900"
                  >
                    <span>{grp.label}</span>
                    <ChevronDown className={`w-4 h-4 text-[#322D86] transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <div className="p-2 bg-white space-y-1">
                      {grp.links.map((l) => (
                        <NavButton
                          key={l.t}
                          to={l.to}
                          options={l.opts}
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#F6F7FC] hover:text-[#322D86]"
                        >
                          <span>{l.t}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
                        </NavButton>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <NavButton
              to="/contacto"
              options={{ focusContactForm: true }}
              className="block w-full py-3.5 px-5 rounded-full bg-[#322D86] text-white text-sm font-bold text-center mt-3"
            >
              Hablar con un especialista · Torre Chacao
            </NavButton>
          </div>
        )}
      </header>

      {/* ====================================================================
          BARRA DE UBICACIÓN EN SUBPÁGINAS (BREADCRUMB EN LA MISMA PESTAÑA)
      ==================================================================== */}
      {currentPath !== '/' && (
        <div className="bg-[#F6F7FC] border-b border-[#E4E7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <NavButton
              to="/"
              className="inline-flex items-center gap-1.5 font-extrabold text-[#322D86] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a Inicio</span>
            </NavButton>

            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="px-3 py-1 rounded-full bg-white border border-[#E4E7F2] text-[11px] font-semibold text-slate-600"
            >
              asimetrixtech.com{currentPath}
            </span>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL COMMAND PALETTE (⌘K / CTRL+K) — 100% NAVEGACIÓN INTERNA
      ==================================================================== */}
      {cmdOpen && (
        <div
          onClick={() => setCmdOpen(false)}
          className="fixed inset-0 z-[90] bg-[#14113B]/65 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white border border-[#E4E7F2] shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[#E4E7F2] flex items-center gap-3">
              <Search className="w-4 h-4 text-[#322D86]" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Ir a cualquier página, solución o ficha de aliado (ej. Core, HPE, AWS, Mapa)..."
                className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="px-2 py-1 rounded-lg bg-[#F6F7FC] text-[10px] font-bold text-slate-500"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {commandItems.map((item) => (
                <NavButton
                  key={item.to + item.label}
                  to={item.to}
                  options={item.options}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl hover:bg-[#F6F7FC] transition-colors"
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#322D86]">{item.group}</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">{item.label}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#322D86] shrink-0" />
                </NavButton>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          CONTENIDO DINÁMICO DE LA PÁGINA ACTIVA (MISMA PESTAÑA)
      ==================================================================== */}
      <main className="flex-1">
        {activeSectionKey === 'home' && renderHomePage()}
        {activeSectionKey === 'core' && renderCorePage()}
        {activeSectionKey === 'soluciones' && renderSolutionsPage()}
        {activeSectionKey === 'aliados' && renderPartnersPage()}
        {activeSectionKey === 'recursos' && renderResourcesPage()}
        {activeSectionKey === 'soporte' && renderSupportPage()}
        {activeSectionKey === 'organizacion' && renderOrganizationPage()}
        {activeSectionKey === 'contacto' && renderContactPage()}
      </main>

      {/* ====================================================================
          FOOTER CORPORATIVO MULTIPÁGINA — ENLACES INTERNOS EN MISMA PESTAÑA
      ==================================================================== */}
      <footer className="bg-[#F6F7FC] border-t border-[#E4E7F2] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4E7F2]">
            <div className="lg:col-span-4 space-y-4">
              <NavButton to="/" className="inline-block">
                <AsimetrixLogo size="md" />
              </NavButton>
              <p className="text-sm text-slate-600 leading-relaxed">
                Soluciones tecnológicas innovadoras adaptadas a la realidad de su negocio. Arquitectura multi-cloud, transformación digital, ciberseguridad e infraestructura crítica empresarial.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]">
                Soluciones Dedicadas
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 font-medium">
                <li>
                  <NavButton to="/core" className="hover:text-[#322D86] font-bold inline-flex items-center gap-1">
                    <span>✦ Asimetrix Core</span>
                  </NavButton>
                </li>
                {SOLUTIONS_CATALOG.map((s) => (
                  <li key={s.slug}>
                    <NavButton to={`/soluciones/${s.slug}`} className="hover:text-[#322D86] inline-flex items-center gap-1">
                      <span>{s.shortTitle}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </NavButton>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]">
                Plataforma
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 font-medium">
                <li>
                  <NavButton to="/aliados" className="hover:text-[#322D86]">
                    Nuestros Aliados
                  </NavButton>
                </li>
                <li>
                  <NavButton to="/recursos" className="hover:text-[#322D86]">
                    Recursos &amp; Diagnóstico
                  </NavButton>
                </li>
                <li>
                  <NavButton to="/soporte" className="hover:text-[#322D86]">
                    Soporte &amp; SLAs
                  </NavButton>
                </li>
                <li>
                  <NavButton to="/organizacion" className="hover:text-[#322D86]">
                    Nuestra Organización
                  </NavButton>
                </li>
                <li>
                  <NavButton to="/contacto" className="hover:text-[#322D86]">
                    Mapa Torre Chacao
                  </NavButton>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]">
                Sede Corporativa Caracas
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#322D86] shrink-0 mt-0.5" />
                  <span>Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#322D86] shrink-0" />
                  <span>Lun–Vie · 08:30–17:30 VET</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#322D86] shrink-0" />
                  <a href="tel:+584242712180" className="hover:text-[#322D86] font-semibold">
                    +58 (424) 271-2180
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#322D86] shrink-0" />
                  <a href="mailto:contacto@asimetrixtech.com" className="hover:text-[#322D86] font-semibold truncate">
                    contacto@asimetrixtech.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 Asimetrix Soluciones Tecnológicas, C.A. Todos los derechos reservados.</p>
            <p style={{ fontFamily: "'JetBrains Mono', monospace" }} className="font-semibold text-slate-700">
              RIF: J-50704779-2 · Caracas, Venezuela
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
