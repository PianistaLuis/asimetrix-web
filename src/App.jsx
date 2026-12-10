import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Cpu,
  Cloud,
  Server,
  Layers,
  ArrowRight,
  ArrowUpRight,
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
  Video
} from 'lucide-react';

// ============================================================================
// 1. LOGOTIPO VECTORIAL FIEL — ASIMETRIX SOLUCIONES TECNOLÓGICAS, C.A.
// "asimetri" en minúsculas geométricas #322D86 (o blanco sobre fondos oscuros) +
// isotipo "x" de 4 polígonos en #F5B400 con cuña negativa hacia la derecha +
// subtítulo "Soluciones Tecnológicas, C.A." y "RIF: J-50704779-2".
// ============================================================================
const AsimetrixLogo = ({ inverted = false, compact = false, size = 'md' }) => {
  const wordmarkColor = inverted ? '#FFFFFF' : '#322D86';
  const subTextColor = inverted ? '#CBD5E1' : '#475569';
  const amber = '#F5B400';

  const sizeMap = {
    sm: {
      text: 'text-[23px]',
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

        {/* Isotipo X oficial de 4 polígonos con flecha negativa hacia la derecha */}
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
// 2. LOGOTIPOS VECTORIALES SVG DE LOS 13 ALIADOS OFICIALES
// ============================================================================
const PartnerLogo = ({ id, inverted = false, className = 'h-8' }) => {
  const textPrimary = inverted ? '#F8FAFC' : '#0F172A';
  const textMuted = inverted ? '#94A3B8' : '#64748B';

  switch (id) {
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
          <text x="4" y="30" fill={inverted ? '#CBD5E1' : '#475569'} fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="25" letterSpacing="-1.4">
            vm
          </text>
          <text x="44" y="30" fill={inverted ? '#94A3B8' : '#64748B'} fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="25" letterSpacing="-1.2">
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
          <text x="95" y="30" fill={textMuted} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fontSize="14">
            Cloud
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
// 3. DATOS DEL ECOSISTEMA DE LOS 13 ALIADOS OFICIALES
// ============================================================================
const PARTNERS_DATA = [
  {
    id: 'hpe',
    name: 'Hewlett Packard Enterprise',
    short: 'HPE',
    category: 'Infraestructura',
    tier: 'Core Data Center',
    role: 'Servidores ProLiant Gen11, cabinas Flash Alletra/MSA y nube híbrida HPE GreenLake para misión crítica.',
  },
  {
    id: 'opsramp',
    name: 'OpsRamp',
    short: 'OpsRamp',
    category: 'Observabilidad & DevOps',
    tier: 'Autonomous AIOps',
    role: 'Observabilidad unificada full-stack, correlación de eventos con IA y auto-remediación híbrida.',
  },
  {
    id: 'hp',
    name: 'HP Inc.',
    short: 'HP',
    category: 'Infraestructura',
    tier: 'Modern Workplace',
    role: 'Estaciones corporativas ZBook y EliteBook protegidas a nivel de BIOS con HP Wolf Security.',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    short: 'Microsoft',
    category: 'Nube & Virtualización',
    tier: 'Productivity & Security',
    role: 'Microsoft 365, identidad Entra ID, seguridad Defender XDR y asistentes empresariales Copilot.',
  },
  {
    id: 'aruba',
    name: 'Aruba Networks',
    short: 'Aruba',
    category: 'Redes & Conectividad',
    tier: 'Zero-Trust Campus',
    role: 'Wi-Fi 6E/7 empresarial, switching inteligente, control de acceso ClearPass NAC y SD-Branch.',
  },
  {
    id: 'vmware',
    name: 'VMware',
    short: 'VMware',
    category: 'Nube & Virtualización',
    tier: 'Hypervisor & SDDC',
    role: 'Virtualización de centros de datos con vSphere HA, almacenamiento vSAN y continuidad operativa.',
  },
  {
    id: 'veeam',
    name: 'Veeam',
    short: 'Veeam',
    category: 'Observabilidad & DevOps',
    tier: 'Cyber-Resilience',
    role: 'Respaldo inmutable anti-ransomware 3-2-1-1-0, replicación continua y recuperación verificada.',
  },
  {
    id: 'redhat',
    name: 'Red Hat',
    short: 'Red Hat',
    category: 'Nube & Virtualización',
    tier: 'Enterprise Linux & IaC',
    role: 'Plataformas RHEL endurecidas, contenedores OpenShift y automatización empresarial con Ansible.',
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    short: 'Atlassian',
    category: 'Observabilidad & DevOps',
    tier: 'ITSM & Gobernanza',
    role: 'Mesas de servicio Jira Service Management, flujos ITIL auditables y documentación en Confluence.',
  },
  {
    id: 'google',
    name: 'Google Cloud',
    short: 'Google Cloud',
    category: 'Nube & Virtualización',
    tier: 'Analytics & AI Cloud',
    role: 'Analítica masiva en BigQuery, contenedores GKE, modelos Vertex AI y colaboración Workspace.',
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    short: 'AWS',
    category: 'Nube & Virtualización',
    tier: 'Hyperscale Cloud',
    role: 'Arquitecturas elásticas Well-Architected, migración de cargas críticas y optimización FinOps.',
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    short: 'Azure',
    category: 'Nube & Virtualización',
    tier: 'Hybrid & Enterprise AI',
    role: 'Gobierno híbrido con Azure Arc, contingencia Site Recovery y despliegues privados de Azure AI.',
  },
  {
    id: 'juniper',
    name: 'Juniper Networks',
    short: 'Juniper',
    category: 'Redes & Conectividad',
    tier: 'Core & AI-Native Net',
    role: 'Enrutamiento de núcleo para data centers, enlaces multi-sede de baja latencia y Mist AI.',
  },
];

// ============================================================================
// 4. ESCENARIOS DE LA VENTANA SAAS INTERACTIVA DEL HERO (ESTILO ATOM)
// ============================================================================
const HERO_SCENARIOS = [
  {
    id: 'hybrid',
    tab: 'Infraestructura & Nube Híbrida',
    badge: 'Cluster HA + Multi-Cloud',
    headline: 'Orquestación unificada entre su Data Center en Caracas y la Nube',
    statusPill: '99.995% SLA Activo',
    kpis: [
      { label: 'Latencia SAN NVMe', value: '0.38 ms', trend: 'HPE Alletra + VMware' },
      { label: 'Eficiencia FinOps', value: '-32% OPEX', trend: 'AWS · Azure · Google' },
      { label: 'Red Campus & Core', value: 'Zero-Trust', trend: 'Aruba + Juniper' },
    ],
    events: [
      { time: '10:24 VET', tag: 'HPE + VMware', desc: 'Balanceo DRS completado sin corte en cluster de producción ERP.', ok: true },
      { time: '10:26 VET', tag: 'Azure Arc', desc: 'Sincronización híbrida y políticas de identidad Entra ID verificadas.', ok: true },
      { time: '10:28 VET', tag: 'Aruba ClearPass', desc: 'Segmentación automática de 420 endpoints corporativos en Piso 7.', ok: true },
    ],
    allies: ['hpe', 'vmware', 'aws', 'azure', 'aruba'],
  },
  {
    id: 'automation',
    tab: 'Automatización & IA Empresarial',
    badge: 'BPM / RPA + Agentes IA Privados',
    headline: 'Procesos críticos autónomos y copilotos conectados a sus datos seguros',
    statusPill: '-68% Tiempo de Ciclo',
    kpis: [
      { label: 'Flujos Automatizados', value: '24/7', trend: 'BPM + Bots RPA' },
      { label: 'Ruido de Alertas TI', value: '-82%', trend: 'OpsRamp AIOps' },
      { label: 'Privacidad Modelos IA', value: '100% RAG', trend: 'Sin fuga a IA pública' },
    ],
    events: [
      { time: '10:21 VET', tag: 'BPM / RPA', desc: 'Conciliación financiera y órdenes SAP procesadas en 42 segundos.', ok: true },
      { time: '10:25 VET', tag: 'OpsRamp AIOps', desc: 'Anomalía de memoria predicha y remediada vía playbook Ansible.', ok: true },
      { time: '10:29 VET', tag: 'IA Corporativa', desc: 'Consulta normativa resuelta con trazabilidad sobre repositorio privado.', ok: true },
    ],
    allies: ['opsramp', 'microsoft', 'google', 'redhat', 'atlassian'],
  },
  {
    id: 'resilience',
    tab: 'Ciberseguridad & Continuidad',
    badge: 'Defensa TDR + Backup Inmutable',
    headline: 'Blindaje anti-ransomware y recuperación ante desastres verificada',
    statusPill: 'RPO < 15 min',
    kpis: [
      { label: 'Bóveda Respaldo', value: '3-2-1-1-0', trend: 'Veeam Inmutable' },
      { label: 'Monitoreo Amenazas', value: 'TDR 24/7', trend: 'Cifrado TLS 1.3 / AES-256' },
      { label: 'Pruebas Restauración', value: '100% OK', trend: 'SureBackup Validado' },
    ],
    events: [
      { time: '10:19 VET', tag: 'Veeam Vault', desc: 'Punto de recuperación inmutable sellado en repositorio endurecido RHEL.', ok: true },
      { time: '10:23 VET', tag: 'Defender TDR', desc: 'Intento de acceso anómalo bloqueado por política MFA condicional.', ok: true },
      { time: '10:27 VET', tag: 'DRP Simulacro', desc: 'Failover de base de datos crítica validado en menos de 9 minutos.', ok: true },
    ],
    allies: ['veeam', 'microsoft', 'redhat', 'juniper', 'hpe'],
  },
];

// ============================================================================
// 5. BENTO DE 5 SOLUCIONES (ESTILO ATOM CON MINI-INTERFACES + MODAL PROFUNDO)
// ============================================================================
const BENTO_SERVICES = [
  {
    id: 'estrategicas',
    badge: '01 · Gobernanza & FinOps',
    title: 'Soluciones Estratégicas',
    summary:
      'Alineamos cada inversión tecnológica con objetivos financieros medibles, arquitectura empresarial y gestión del cambio sin fricción.',
    span: 'lg:col-span-6',
    allies: ['microsoft', 'atlassian', 'hpe', 'aws'],
    challenge:
      'Inversiones reactivas en licencias o hardware aislado que incrementan el gasto operativo sin visibilidad clara de retorno para la junta directiva.',
    architecture:
      'Auditoría integral 360°, diseño de Plan Maestro TI a 12-36 meses, racionalización de contratos cloud/SaaS (FinOps) y mesas de gobierno ITSM.',
    deliverables: [
      'Roadmap Ejecutivo de Arquitectura TI priorizado (CAPEX vs. OPEX)',
      'Informe de Optimización FinOps y consolidación de licenciamiento',
      'Portal de Gobierno y Servicios ITSM sobre Atlassian Jira',
      'Programa estructurado de adopción y gestión del cambio',
    ],
  },
  {
    id: 'transformacion',
    badge: '02 · Cloud, BPM/RPA & Cyber',
    title: 'Transformación Digital',
    summary:
      'Digitalizamos operaciones combinando automatización BPM/RPA, migración multi-cloud (IaaS/PaaS/SaaS), analítica predictiva y defensa TDR.',
    span: 'lg:col-span-6',
    allies: ['aws', 'azure', 'google', 'microsoft'],
    challenge:
      'Procesos lentos dependientes de hojas de cálculo, aplicaciones rígidas difíciles de escalar y exposición creciente ante ciberamenazas.',
    architecture:
      'Orquestación de flujos automatizados conectados a su ERP/CRM, Landing Zones seguras en AWS, Azure o Google Cloud y postura Zero-Trust con cifrado extremo.',
    deliverables: [
      'Flujos BPM y robots RPA productivos con métricas de ahorro horario',
      'Arquitectura Multi-Cloud certificada y migración sin ventana traumática',
      'Esquema de ciberseguridad TDR, MFA condicional y cifrado activo',
      'Integración CRM omnicanal y tableros ejecutivos predictivos',
    ],
  },
  {
    id: 'infraestructura',
    badge: '03 · Data Center & Redes',
    title: 'Adecuación y Optimización de Infraestructura',
    summary:
      'Renovamos servidores, almacenamiento NVMe, clusters de virtualización, redes Wi-Fi 7 / SD-WAN y bóvedas de respaldo inmutable.',
    span: 'lg:col-span-4',
    allies: ['hpe', 'vmware', 'aruba', 'juniper', 'veeam'],
    challenge:
      'Equipos fuera de soporte, cuellos de botella en bases de datos, intermitencias Wi-Fi entre pisos o sedes y backups vulnerables a ransomware.',
    architecture:
      'Consolidación de alta disponibilidad con HPE ProLiant/Alletra, VMware o Red Hat, switching de núcleo Juniper/Aruba y respaldo Veeam 3-2-1-1-0.',
    deliverables: [
      'Cluster de Cómputo y Virtualización HA sin puntos únicos de falla',
      'Red corporativa segmentada Aruba / Juniper certificada',
      'Repositorio inmutable Veeam + Plan de Recuperación (DRP) probado',
    ],
  },
  {
    id: 'avanzada',
    badge: '04 · Innovación B2B 2026',
    title: 'Tecnología de Punta Empresarial',
    summary:
      'Implementamos observabilidad autónoma AIOps, agentes de IA generativa privados (RAG) e infraestructura como código auditable.',
    span: 'lg:col-span-4',
    allies: ['opsramp', 'azure', 'google', 'redhat'],
    challenge:
      'Saturación de alertas técnicas reactivas y necesidad de aprovechar la IA generativa sin exponer contratos ni datos confidenciales en plataformas públicas.',
    architecture:
      'Correlación inteligente de eventos full-stack con OpsRamp, despliegue de asistentes IA sobre tenants privados cloud y automatización Red Hat Ansible.',
    deliverables: [
      'Centro de Observabilidad AIOps con detección predictiva de causa raíz',
      'Agente de IA Corporativo privado con control estricto de permisos',
      'Playbooks de Infraestructura como Código (Ansible) estandarizados',
    ],
  },
  {
    id: 'acompanamiento',
    badge: '05 · Continuidad Operativa',
    title: 'Acompañamiento y Operación Continua',
    summary:
      'Soporte consultivo cercano desde Caracas, monitoreo preventivo de SLAs, transferencia de conocimiento y evolución trimestral.',
    span: 'lg:col-span-4',
    allies: ['opsramp', 'atlassian', 'veeam', 'hp'],
    challenge:
      'Proyectos tecnológicos que quedan desatendidos tras la instalación inicial por falta de seguimiento experto local y mantenimiento proactivo.',
    architecture:
      'Mesas técnicas con SLAs definidos, mantenimiento preventivo de firmware/parches, simulacros periódicos de contingencia y comités ejecutivos.',
    deliverables: [
      'Mesa de Soporte Especializado con tiempos de respuesta garantizados',
      'Reportes mensuales de salud, capacidad, parches y seguridad',
      'Entrenamiento continuo a equipos internos de TI y usuarios clave',
    ],
  },
];

// ============================================================================
// 6. SWITCHER DE 4 CAPACIDADES OPERATIVAS (SECCIÓN INTERACTIVA ESTILO ATOM)
// ============================================================================
const CAPABILITY_TABS = [
  {
    id: 'cloud-dc',
    label: 'Data Center & Multi-Cloud',
    kicker: 'ARQUITECTURA HÍBRIDA SIN FRICCIÓN',
    title: 'Combine la soberanía del hardware dedicado con la elasticidad de la nube pública',
    description:
      'Dimensionamos cargas críticas sobre HPE, VMware y Red Hat integradas de forma nativa con AWS, Microsoft Azure y Google Cloud, evitando sobrecostos y latencia.',
    bullets: [
      'Migración planificada en caliente sin detener la facturación ni la operación.',
      'Alta disponibilidad N+1 local combinada con sitios de contingencia en la nube.',
      'Gobierno financiero FinOps para pagar únicamente por el cómputo necesario.',
    ],
    panelTitle: 'Topología Híbrida Balanceada',
    panelRows: [
      { name: 'Cluster Primario HPE ProLiant + Alletra NVMe', state: 'Activo · 0.38ms', pct: 96 },
      { name: 'Extensión Cloud AWS / Azure Landing Zone', state: 'Túnel IPsec Activo', pct: 92 },
      { name: 'Optimización Presupuestaria FinOps', state: '-31% Gasto Mensual', pct: 88 },
    ],
  },
  {
    id: 'ai-automation',
    label: 'Automatización & Agentes IA',
    kicker: 'EFICIENCIA OPERATIVA 2026',
    title: 'Libere a su talento de tareas repetitivas con flujos BPM/RPA e IA privada',
    description:
      'Conectamos sus sistemas actuales mediante reglas de negocio automatizadas y desplegamos copilotos internos entrenados sobre su documentación corporativa.',
    bullets: [
      'Integración limpia entre ERP, bancos, CRM y portales de atención 24/7.',
      'Arquitectura RAG privada: sus datos jamás entrenan modelos públicos externos.',
      'Trazabilidad completa de cada acción ejecutada por bots o asistentes.',
    ],
    panelTitle: 'Motor de Automatización & RAG Corporativo',
    panelRows: [
      { name: 'Pipeline BPM / RPA Conciliación & Compras', state: '1,420 ejecuciones/mes', pct: 95 },
      { name: 'Copiloto Documental Privado (Azure / Vertex AI)', state: 'Tenant Aislado TLS 1.3', pct: 98 },
      { name: 'Ahorro en Tiempos de Respuesta Operativa', state: '-68% Tiempo Ciclo', pct: 90 },
    ],
  },
  {
    id: 'cyber-drp',
    label: 'Ciberseguridad & Resiliencia',
    kicker: 'CONTINUIDAD ANTE CUALQUIER ESCENARIO',
    title: 'Defensa activa TDR, acceso Zero-Trust y respaldos inmutables anti-ransomware',
    description:
      'Diseñamos anillos de protección desde la identidad del usuario y el acceso a la red hasta bóvedas de respaldo que ningún atacante puede alterar ni cifrar.',
    bullets: [
      'Microsegmentación de red corporativa con Aruba ClearPass y Juniper.',
      'Detección y respuesta ante amenazas (TDR) con cifrado en tránsito y reposo.',
      'Regla 3-2-1-1-0 con Veeam y pruebas automatizadas de recuperación.',
    ],
    panelTitle: 'Estado de Blindaje Ciber-Resiliente',
    panelRows: [
      { name: 'Repositorio Inmutable Veeam (Linux Hardened)', state: 'Bloqueo Object-Lock OK', pct: 100 },
      { name: 'Control de Identidad MFA + Zero-Trust NAC', state: '100% Endpoints Validados', pct: 97 },
      { name: 'Tiempo Objetivo de Recuperación (RTO)', state: '< 15 Minutos Verificado', pct: 95 },
    ],
  },
  {
    id: 'aiops-gov',
    label: 'Observabilidad AIOps & ITSM',
    kicker: 'VISIBILIDAD EJECUTIVA EN TIEMPO REAL',
    title: 'Anticípese a las fallas antes de que impacten a sus usuarios o clientes',
    description:
      'Centralizamos la telemetría de servidores, enlaces, contenedores y aplicaciones en un solo plano inteligente conectado a su mesa de servicio Jira ITSM.',
    bullets: [
      'Reducción drástica de falsas alarmas mediante correlación de causa raíz con OpsRamp.',
      'Apertura y escalamiento automático de tickets con contexto técnico preciso.',
      'Tableros ejecutivos claros de cumplimiento de SLA y salud tecnológica.',
    ],
    panelTitle: 'Consola Autónoma OpsRamp + Jira ITSM',
    panelRows: [
      { name: 'Correlación Predictiva de Eventos AIOps', state: '-82% Ruido Operativo', pct: 94 },
      { name: 'Cumplimiento de Acuerdos de Servicio (SLA)', state: '99.4% Trimestral', pct: 99 },
      { name: 'Playbooks de Auto-Remediación Ansible', state: 'Activos 24/7', pct: 91 },
    ],
  },
];

// ============================================================================
// 7. PUNTOS DE REFERENCIA Y ORÍGENES RÁPIDOS PARA GOOGLE MAPS INTERACTIVO
// Sede oficial: Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas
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
      'Salida directa sobre la Av. Francisco de Miranda a pocos metros de Torre Chacao, facilitando el traslado rápido de equipos técnicos.',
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
      'Ubicación estratégica conectada en minutos con las principales sedes bancarias, aseguradoras y grupos empresariales de Caracas.',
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
      'Ingreso vehicular ágil desde la Autopista Francisco Fajardo (Gran Cacique Guaicaipuro) vía Distribuidor Altamira o Chacao.',
  },
];

const CARACAS_ORIGINS = [
  { id: 'altamira', label: 'Altamira', query: 'Plaza Francia, Altamira, Caracas, Venezuela' },
  { id: 'mercedes', label: 'Las Mercedes', query: 'Las Mercedes, Caracas, Venezuela' },
  { id: 'rosal', label: 'El Rosal', query: 'El Rosal, Caracas, Venezuela' },
  { id: 'castellana', label: 'La Castellana', query: 'La Castellana, Chacao, Caracas, Venezuela' },
  { id: 'sabanagrande', label: 'Sabana Grande / Plaza Venezuela', query: 'Plaza Venezuela, Caracas, Venezuela' },
];

// ============================================================================
// 8. PREGUNTAS FRECUENTES CORPORATIVAS (FAQ 2 COLUMNAS ESTILO ATOM)
// ============================================================================
const FAQ_ITEMS = [
  {
    q: '¿Cómo inicia un proyecto o diagnóstico tecnológico con Asimetrix?',
    a: 'Comenzamos con una sesión ejecutiva —presencial en nuestra sede de Torre Chacao (Piso 7) o virtual— para levantar su arquitectura actual, prioridades operativas y riesgos. Con ello entregamos una propuesta técnica-económica clara con fases, SLAs y fabricantes recomendados.',
  },
  {
    q: '¿Trabajan con infraestructura local (On-Premise), Nube o esquemas híbridos?',
    a: 'Dominamos los tres escenarios. Integramos centros de datos físicos con HPE, VMware, Red Hat, Aruba, Juniper y Veeam, así como arquitecturas nativas o híbridas sobre AWS, Microsoft Azure y Google Cloud adaptadas a la conectividad y regulación de su empresa en Venezuela.',
  },
  {
    q: '¿Qué diferencia a Asimetrix frente a un proveedor que solo vende licencias o equipos?',
    a: 'Actuamos como arquitectos e integradores agnósticos respaldados por 13 aliados globales. No forzamos una única marca: diseñamos la solución exacta costo-beneficio, ejecutamos la migración sin interrumpir su negocio, capacitamos a su personal y monitoreamos el desempeño continuo.',
  },
  {
    q: '¿Cómo protegen la confidencialidad al implementar Inteligencia Artificial o Cloud?',
    a: 'Toda solución de IA empresarial o analítica se despliega bajo entornos privados gobernados (RAG corporativo en Azure, Google Cloud o AWS) con cifrado extremo, control de identidad Zero-Trust y políticas donde su información jamás se expone a modelos públicos.',
  },
  {
    q: '¿Ofrecen soporte local en Caracas y atención para empresas multi-sede en el país?',
    a: 'Sí. Nuestro equipo de ingeniería opera directamente desde Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas (Lun–Vie 08:30 a 17:30 VET), brindando despliegue presencial, gestión remota segura AIOps y soporte para operaciones con sucursales a nivel nacional.',
  },
];

// ============================================================================
// 9. MINI-INTERFACES EMBEBIDAS PARA CADA TARJETA DEL BENTO (ESTILO ATOM)
// ============================================================================
const BentoMiniUI = ({ id }) => {
  if (id === 'estrategicas') {
    return (
      <div className="mt-5 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-3">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>ROADMAP &amp; FINOPS SCORE</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
            ROI +36% Proyectado
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { k: 'Q1 · Auditoría', v: '100%', bar: 'w-full bg-[#322D86]' },
            { k: 'Q2 · Consolidación', v: '-28% OPEX', bar: 'w-4/5 bg-[#F5B400]' },
            { k: 'Q3 · Escala ITSM', v: 'SLA 99.4%', bar: 'w-11/12 bg-emerald-500' },
          ].map((item) => (
            <div key={item.k} className="bg-white rounded-xl p-2.5 border border-[#E4E7F2]">
              <div className="text-[10px] text-slate-500 font-medium">{item.k}</div>
              <div
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold text-slate-900 mt-0.5"
              >
                {item.v}
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${item.bar}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'transformacion') {
    return (
      <div className="mt-5 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-3">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>PIPELINE DIGITAL AUTOMATIZADO</span>
          <span className="text-[#322D86] font-bold">Multi-Cloud + TDR</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { step: '01', name: 'BPM / RPA', tag: 'Auto-Flow', col: 'border-[#322D86]/30 text-[#322D86]' },
            { step: '02', name: 'Cloud Sync', tag: 'AWS·Azure·GCP', col: 'border-sky-300 text-sky-700' },
            { step: '03', name: 'IA & CRM', tag: 'Predictivo 24/7', col: 'border-amber-300 text-amber-700' },
            { step: '04', name: 'Zero-Trust', tag: 'Cifrado TDR', col: 'border-emerald-300 text-emerald-700' },
          ].map((n) => (
            <div key={n.step} className={`bg-white rounded-xl p-2.5 border ${n.col}`}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[10px] font-bold opacity-75">
                PASO {n.step}
              </div>
              <div className="text-xs font-extrabold text-slate-900 mt-0.5">{n.name}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{n.tag}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'infraestructura') {
    return (
      <div className="mt-5 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3.5 space-y-2">
        {[
          { node: 'HPE ProLiant + VMware HA', st: '99.995% Uptime', dot: 'bg-emerald-500' },
          { node: 'Core Juniper + Aruba Wi-Fi 7', st: 'NAC Zero-Trust', dot: 'bg-[#322D86]' },
          { node: 'Bóveda Veeam 3-2-1-1-0', st: 'Inmutable OK', dot: 'bg-[#F5B400]' },
        ].map((r) => (
          <div
            key={r.node}
            className="bg-white rounded-xl px-3 py-2 border border-[#E4E7F2] flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${r.dot}`} />
              <span className="text-xs font-bold text-slate-800 truncate">{r.node}</span>
            </div>
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-[10px] font-semibold text-slate-500 shrink-0"
            >
              {r.st}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'avanzada') {
    return (
      <div className="mt-5 rounded-2xl bg-[#14113B] text-white p-4 border border-[#282368]">
        <div className="flex items-center justify-between text-[10px] text-indigo-200 mb-2">
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>AIOPS &amp; RAG PRIVADO</span>
          <span className="px-2 py-0.5 rounded-full bg-[#F5B400]/20 text-[#F5B400] font-bold">2026 READY</span>
        </div>
        <div className="text-xs font-bold">OpsRamp + Agentes IA Corporativos</div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
            <span className="text-indigo-200 block text-[10px]">Ruido Alertas</span>
            <strong style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[#F5B400]">
              -82% Causa Raíz
            </strong>
          </div>
          <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
            <span className="text-indigo-200 block text-[10px]">Datos Internos</span>
            <strong style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-emerald-300">
              100% Privados
            </strong>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] font-bold text-[#322D86]"
        >
          CENTRO OPERATIVO CARACAS
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          SLA Activo
        </span>
      </div>
      <div className="bg-white rounded-xl p-2.5 border border-[#E4E7F2] flex items-center justify-between">
        <div>
          <div className="text-xs font-extrabold text-slate-900">Soporte &amp; Evolución Trimestral</div>
          <div className="text-[11px] text-slate-500">Torre Chacao · Jira ITSM + Monitoreo</div>
        </div>
        <span
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#322D86]/10 text-[#322D86]"
        >
          99.4%
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 10. COMPONENTE PRINCIPAL DE LA APLICACIÓN — ASIMETRIX SAAS EDITION + MAPS
// ============================================================================
export default function App() {
  // Navegación & Mega-Menús estilo Atom
  const [openMenu, setOpenMenu] = useState(null); // 'soluciones' | 'organizacion' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ventana Interactiva Hero
  const [heroScenarioId, setHeroScenarioId] = useState('hybrid');

  // Modal profundo de Servicio Bento
  const [modalService, setModalService] = useState(null);

  // Switcher de 4 Capacidades
  const [activeCapId, setActiveCapId] = useState('cloud-dc');

  // Filtro de Vitrina de los 13 Aliados
  const [allyCategory, setAllyCategory] = useState('Todos');

  // FAQ Acordeón
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // ==========================================================================
  // ESTADOS DEL CENTRO INTERACTIVO DE GOOGLE MAPS (TORRE CHACAO, PISO 7)
  // ==========================================================================
  const [selectedLandmarkId, setSelectedLandmarkId] = useState('hq');
  const [mapType, setMapType] = useState('m'); // 'm' = Mapa Vial, 'h' = Satelital / Híbrido
  const [mapZoom, setMapZoom] = useState(17);
  const [mapLoading, setMapLoading] = useState(false);
  const [showFloatingCard, setShowFloatingCard] = useState(true);
  const [fullscreenMapOpen, setFullscreenMapOpen] = useState(false);

  // Planificador interactivo "Cómo llegar a Torre Chacao"
  const [travelMode, setTravelMode] = useState('driving'); // 'driving' | 'walking'
  const [selectedOriginPreset, setSelectedOriginPreset] = useState('altamira');
  const [customOrigin, setCustomOrigin] = useState('');

  // Formulario Ejecutivo B2B contiguo al Mapa + Toast
  const contactFormRef = useRef(null);
  const [toastMsg, setToastMsg] = useState('');
  const [formState, setFormState] = useState({
    meetingMode: 'Reunión presencial en Torre Chacao · Piso 7',
    fullName: '',
    company: '',
    email: '',
    phone: '',
    solutionLine: 'Transformación Digital (Cloud, BPM/RPA & Ciberseguridad)',
    details: '',
  });
  const [briefReady, setBriefReady] = useState(null);

  // Carga tipografías oficiales: Montserrat, Plus Jakarta Sans y JetBrains Mono
  useEffect(() => {
    const id = 'asimetrix-atom-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Cerrar mega-menú al hacer clic fuera
  useEffect(() => {
    const closeOnOutside = (e) => {
      if (!e.target.closest('[data-megamenu-root]')) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('click', closeOnOutside);
    return () => document.removeEventListener('click', closeOnOutside);
  }, []);

  // Estado en tiempo real de la oficina en Caracas (UTC-4 VET, Lun–Vie 08:30–17:30)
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
        badgeText: isOpen
          ? 'Abierto ahora en Torre Chacao · Piso 7'
          : 'Atención Digital Activa · Oficina Lun–Vie 08:30–17:30',
      };
    } catch {
      return {
        isOpen: true,
        vetClock: 'Caracas VET',
        badgeText: 'Sede Torre Chacao · Lun–Vie 08:30–17:30',
      };
    }
  }, []);

  const currentHero = useMemo(
    () => HERO_SCENARIOS.find((s) => s.id === heroScenarioId) || HERO_SCENARIOS[0],
    [heroScenarioId]
  );

  const currentCapability = useMemo(
    () => CAPABILITY_TABS.find((c) => c.id === activeCapId) || CAPABILITY_TABS[0],
    [activeCapId]
  );

  const currentLandmark = useMemo(
    () => CHACAO_LANDMARKS.find((l) => l.id === selectedLandmarkId) || CHACAO_LANDMARKS[0],
    [selectedLandmarkId]
  );

  const filteredAllies = useMemo(() => {
    if (allyCategory === 'Todos') return PARTNERS_DATA;
    return PARTNERS_DATA.filter((p) => p.category === allyCategory);
  }, [allyCategory]);

  // URL dinámica real de Google Maps Embed
  const googleMapsEmbedUrl = useMemo(() => {
    const encodedQ = encodeURIComponent(currentLandmark.query);
    return `https://maps.google.com/maps?q=${encodedQ}&t=${mapType}&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`;
  }, [currentLandmark, mapType, mapZoom]);

  // URL dinámica real de Google Maps Directions ("Cómo llegar a Torre Chacao")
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

  // Efecto suave de transición al cambiar foco/capa/zoom del mapa
  const updateMapView = (updater) => {
    setMapLoading(true);
    updater();
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text);
    showToast(`${label} copiada: ${text}`);
  };

  const handleScheduleFloor7Visit = () => {
    setFullscreenMapOpen(false);
    setFormState((prev) => ({
      ...prev,
      meetingMode: 'Reunión presencial en Torre Chacao · Piso 7',
      details:
        prev.details ||
        'Deseo agendar una reunión presencial de diagnóstico TI en sus oficinas de Torre Chacao, Piso 7.',
    }));
    showToast('Modalidad "Reunión presencial en Torre Chacao · Piso 7" seleccionada');
    setTimeout(() => {
      contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  const prefillServiceProposal = (serviceTitle, customNote) => {
    setModalService(null);
    setOpenMenu(null);
    setFormState((prev) => ({
      ...prev,
      solutionLine: serviceTitle,
      details: customNote || `Solicito diagnóstico ejecutivo y propuesta para ${serviceTitle}.`,
    }));
    setTimeout(() => {
      contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  const openWhatsApp = (text) => {
    const url = `https://wa.me/584242712180?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const code = `ASMX-${Math.floor(100000 + Math.random() * 900000)}`;
    setBriefReady({
      ...formState,
      code,
      createdAt: new Date().toLocaleString('es-VE'),
    });
    showToast('Brief corporativo listo para envío directo');
  };

  // Sub-componente reutilizable para los controles superiores e inferiores del Mapa
  const renderInteractiveMapCanvas = (isFullscreen = false) => (
    <div
      className={`relative rounded-3xl overflow-hidden border border-[#E4E7F2] bg-[#EEF1FA] shadow-[0_20px_50px_-20px_rgba(20,17,59,0.16)] ${
        isFullscreen ? 'h-[74vh]' : 'h-[470px] sm:h-[520px]'
      }`}
    >
      {/* Barra flotante superior: Selector de Capa (Vial vs Satelital) + Zoom + Presets */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Selector Mapa Vial / Satelital */}
        <div className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md">
          <button
            type="button"
            onClick={() => updateMapView(() => setMapType('m'))}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              mapType === 'm'
                ? 'bg-[#322D86] text-white shadow-sm'
                : 'text-slate-700 hover:text-[#322D86]'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Mapa Vial</span>
          </button>
          <button
            type="button"
            onClick={() => updateMapView(() => setMapType('h'))}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              mapType === 'h'
                ? 'bg-[#322D86] text-white shadow-sm'
                : 'text-slate-700 hover:text-[#322D86]'
            }`}
          >
            <Satellite className="w-3.5 h-3.5" />
            <span>Satelital / Híbrida</span>
          </button>
        </div>

        {/* Presets de Escala + Controles +/- + Botón Pantalla Completa */}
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
                  mapZoom === preset.z
                    ? 'bg-[#F5B400] text-[#14113B]'
                    : 'text-slate-600 hover:text-[#322D86]'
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
              title="Alejar mapa"
              className="p-2 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="px-2 text-[11px] font-bold text-[#322D86]"
            >
              {mapZoom}x
            </span>
            <button
              type="button"
              onClick={() => updateMapView(() => setMapZoom((z) => Math.min(20, z + 1)))}
              title="Acercar mapa"
              className="p-2 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Botón Mostrar/Ocultar Tarjeta Flotante */}
          <button
            type="button"
            onClick={() => setShowFloatingCard((v) => !v)}
            title={showFloatingCard ? 'Despejar tarjeta del mapa' : 'Mostrar tarjeta de sede'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#E4E7F2] shadow-md text-xs font-bold text-slate-700 hover:text-[#322D86]"
          >
            {showFloatingCard ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{showFloatingCard ? 'Despejar' : 'Ficha Sede'}</span>
          </button>

          {/* Botón Expandir / Cerrar Pantalla Completa */}
          <button
            type="button"
            onClick={() => setFullscreenMapOpen(!isFullscreen)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#14113B] text-white shadow-md text-xs font-bold hover:bg-[#322D86] transition-colors"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-[#F5B400]" />
                <span>Salir</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-[#F5B400]" />
                <span className="hidden sm:inline">Expandir Mapa</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Indicador suave de transición al recargar coordenadas/zoom */}
      {mapLoading && (
        <div className="absolute inset-0 z-10 bg-white/45 backdrop-blur-[2px] flex items-center justify-center pointer-events-none transition-opacity">
          <div className="px-4 py-2 rounded-full bg-[#14113B] text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg">
            <RefreshCw className="w-3.5 h-3.5 text-[#F5B400] animate-spin" />
            <span>Actualizando vista satelital / cartográfica...</span>
          </div>
        </div>
      )}

      {/* IFRAME REAL DE GOOGLE MAPS EMBEBIDO */}
      <iframe
        key={googleMapsEmbedUrl}
        title="Ubicación Oficial Asimetrix Soluciones Tecnológicas - Torre Chacao Piso 7"
        src={googleMapsEmbedUrl}
        onLoad={() => setMapLoading(false)}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`w-full h-full border-0 transition-opacity duration-500 ${
          mapLoading ? 'opacity-70' : 'opacity-100'
        }`}
      />

      {/* TARJETA FLOTANTE INTELIGENTE DE SEDE ASIMETRIX EN EL MAPA */}
      {showFloatingCard && (
        <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:max-w-md z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E4E7F2] p-4 shadow-[0_20px_45px_-15px_rgba(20,17,59,0.28)]">
          <div className="flex items-start justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800">
              <span
                className={`w-2 h-2 rounded-full ${
                  officeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-[#F5B400]'
                }`}
              />
              <span>{officeStatus.badgeText}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowFloatingCard(false)}
              title="Minimizar tarjeta para ver todo el mapa"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-2.5">
            <div className="flex items-center gap-2">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[10px] font-bold uppercase text-[#322D86]"
              >
                {currentLandmark.badge} · {currentLandmark.coords}
              </span>
            </div>
            <h4
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5"
            >
              {currentLandmark.title}
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{currentLandmark.detail}</p>
          </div>

          <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                copyToClipboard(
                  'Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas',
                  'Dirección oficial'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F7FC] hover:bg-slate-200/70 border border-[#E4E7F2] text-xs font-bold text-slate-800 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-[#322D86]" />
              <span>Copiar dirección</span>
            </button>

            <button
              type="button"
              onClick={handleScheduleFloor7Visit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#322D86] hover:bg-[#26226B] text-white text-xs font-bold transition-all shadow-sm"
            >
              <Building2 className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Agendar visita en Piso 7</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#F5B400] selection:text-[#14113B]"
    >
      {/* Animación CSS para la cinta infinita de los 13 aliados */}
      <style>{`
        @keyframes atomPartnerMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-atom-marquee {
          display: flex;
          width: max-content;
          animation: atomPartnerMarquee 36s linear infinite;
        }
        .animate-atom-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* NOTIFICACIÓN TOAST INSTANTÁNEA */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#14113B] text-white border border-[#F5B400]/50 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#F5B400] shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMsg}</span>
        </div>
      )}

      {/* ====================================================================
          1. BARRA SUPERIOR SUTIL DE CREDIBILIDAD & HORARIO CARACAS
      ==================================================================== */}
      <div className="bg-[#14113B] text-indigo-100 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                officeStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#F5B400]'
              }`}
            />
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="font-medium">
              {officeStatus.badgeText} · {officeStatus.vetClock}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <a
              href="#ubicacion"
              className="inline-flex items-center gap-1.5 hover:text-[#F5B400] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Torre Chacao 19-02, Piso 7 · Caracas</span>
            </a>
            <span className="opacity-30">|</span>
            <button
              type="button"
              onClick={() => copyToClipboard('contacto@asimetrixtech.com', 'Correo corporativo')}
              className="inline-flex items-center gap-1.5 hover:text-[#F5B400] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>contacto@asimetrixtech.com</span>
            </button>
            <span className="opacity-30">|</span>
            <a
              href="https://wa.me/584242712180"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F5B400] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>+58- (424) 271-2180</span>
            </a>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. NAVBAR FIJO GLASSMORPHISM CON MEGA-MENÚS FLOTANTES (ESTILO ATOM)
      ==================================================================== */}
      <header
        data-megamenu-root
        className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E4E7F2]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#inicio" className="focus:outline-none">
            <AsimetrixLogo size="sm" />
          </a>

          {/* Navegación Desktop estilo Atom */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {/* Mega-Menú 1: Soluciones */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'soluciones' ? null : 'soluciones')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  openMenu === 'soluciones'
                    ? 'bg-[#F6F7FC] text-[#322D86]'
                    : 'text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC]'
                }`}
              >
                <span>Soluciones</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === 'soluciones' ? 'rotate-180 text-[#322D86]' : ''
                  }`}
                />
              </button>
            </div>

            <a
              href="#capacidades"
              onClick={() => setOpenMenu(null)}
              className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC] transition-colors"
            >
              Plataforma Core
            </a>

            <a
              href="#aliados"
              onClick={() => setOpenMenu(null)}
              className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC] transition-colors"
            >
              Aliados (13)
            </a>

            {/* Mega-Menú 2: Organización */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'organizacion' ? null : 'organizacion')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  openMenu === 'organizacion'
                    ? 'bg-[#F6F7FC] text-[#322D86]'
                    : 'text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC]'
                }`}
              >
                <span>Organización</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === 'organizacion' ? 'rotate-180 text-[#322D86]' : ''
                  }`}
                />
              </button>
            </div>

            <a
              href="#ubicacion"
              onClick={() => setOpenMenu(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Ubicación</span>
            </a>

            <a
              href="#faq"
              onClick={() => setOpenMenu(null)}
              className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#322D86] hover:bg-[#F6F7FC] transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* CTAs Derecha estilo Atom Pill */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="#ubicacion"
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#322D86] hover:bg-[#F6F7FC] border border-[#E4E7F2] transition-colors"
            >
              Visitar Torre Chacao
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#322D86] hover:bg-[#252169] text-white text-xs sm:text-sm font-bold shadow-[0_10px_25px_-8px_rgba(50,45,134,0.55)] transition-all"
            >
              <span>Habla con un especialista</span>
              <ArrowRight className="w-4 h-4 text-[#F5B400]" />
            </a>
          </div>

          {/* Botón Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2.5 rounded-xl border border-[#E4E7F2] text-slate-800 hover:bg-[#F6F7FC]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* MEGA-MENÚ FLOTANTE 1: SOLUCIONES (3 COLUMNAS RICAS ESTILO ATOM) */}
        {openMenu === 'soluciones' && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#E4E7F2] shadow-[0_25px_60px_-20px_rgba(20,17,59,0.18)]">
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-6">
              <div className="col-span-4 space-y-2">
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#322D86]"
                >
                  Estrategia &amp; Modernización
                </div>
                {BENTO_SERVICES.slice(0, 2).map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setModalService(srv);
                    }}
                    className="w-full text-left p-3.5 rounded-2xl hover:bg-[#F6F7FC] border border-transparent hover:border-[#E4E7F2] transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900 group-hover:text-[#322D86]">
                        {srv.title}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#F5B400]" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{srv.summary}</p>
                  </button>
                ))}
              </div>

              <div className="col-span-4 space-y-2">
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#322D86]"
                >
                  Infraestructura, IA &amp; Continuidad
                </div>
                {BENTO_SERVICES.slice(2, 5).map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setModalService(srv);
                    }}
                    className="w-full text-left p-3 rounded-2xl hover:bg-[#F6F7FC] border border-transparent hover:border-[#E4E7F2] transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900 group-hover:text-[#322D86]">
                        {srv.title}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#F5B400]" />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{srv.summary}</p>
                  </button>
                ))}
              </div>

              {/* Tarjeta destacada derecha de Diagnóstico Ejecutivo */}
              <div className="col-span-4 rounded-3xl bg-[#14113B] text-white p-6 flex flex-col justify-between">
                <div>
                  <span
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400]"
                  >
                    Diagnóstico TI 2026
                  </span>
                  <h4
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg font-black mt-3 leading-snug"
                  >
                    ¿No sabe por cuál capa tecnológica empezar?
                  </h4>
                  <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
                    Evaluamos su centro de datos, licenciamiento cloud y ciberseguridad junto a nuestros 13 fabricantes aliados.
                  </p>
                </div>
                <a
                  href="#contacto"
                  onClick={() => setOpenMenu(null)}
                  className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F5B400] text-[#14113B] text-xs font-extrabold hover:bg-[#ffc119] transition-colors"
                >
                  <span>Solicitar evaluación ejecutiva</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* MEGA-MENÚ FLOTANTE 2: ORGANIZACIÓN & SEDE TORRE CHACAO (2 COLUMNAS) */}
        {openMenu === 'organizacion' && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#E4E7F2] shadow-[0_25px_60px_-20px_rgba(20,17,59,0.18)]">
            <div className="max-w-5xl mx-auto px-8 py-7 grid grid-cols-12 gap-6">
              <div className="col-span-7 grid grid-cols-2 gap-3">
                {[
                  {
                    href: '#organizacion',
                    title: 'Misión y Visión',
                    desc: 'Nuestro propósito corporativo y liderazgo tecnológico en el mercado venezolano.',
                  },
                  {
                    href: '#organizacion',
                    title: 'Valores de Ingeniería',
                    desc: 'Rigor arquitectónico, ciber-resiliencia nativa y excelencia multi-vendor.',
                  },
                  {
                    href: '#metodologia',
                    title: 'Metodología 01 · 02 · 03',
                    desc: 'Cómo llevamos cada proyecto desde el diagnóstico hasta la operación continua.',
                  },
                  {
                    href: '#aliados',
                    title: '13 Aliados Globales',
                    desc: 'HPE, OpsRamp, Microsoft, AWS, Azure, Google Cloud, VMware, Veeam y más.',
                  },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="p-3.5 rounded-2xl hover:bg-[#F6F7FC] border border-transparent hover:border-[#E4E7F2] transition-all"
                  >
                    <div className="text-sm font-extrabold text-slate-900">{item.title}</div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                  </a>
                ))}
              </div>

              <div className="col-span-5 rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#322D86]">
                    <MapPin className="w-4 h-4 text-[#F5B400]" />
                    <span>Sede Corporativa en Google Maps</span>
                  </div>
                  <div
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-base font-extrabold text-slate-900 mt-2"
                  >
                    Torre Chacao 19-02, Piso 7
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Av. Francisco de Miranda, Chacao, Caracas · Lun–Vie 08:30 – 17:30 VET
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href="#ubicacion"
                    onClick={() => setOpenMenu(null)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#322D86] text-white text-xs font-bold hover:bg-[#26226B]"
                  >
                    <LocateFixed className="w-3.5 h-3.5 text-[#F5B400]" />
                    <span>Abrir Mapa Interactivo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MENÚ MÓVIL RESPONSIVE */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E4E7F2] px-4 pt-4 pb-6 space-y-2 shadow-xl">
            {[
              { href: '#soluciones', label: 'Soluciones (Bento 2026)' },
              { href: '#capacidades', label: 'Capacidades & Asimetrix Core' },
              { href: '#aliados', label: 'Ecosistema de 13 Aliados' },
              { href: '#organizacion', label: 'Nuestra Organización' },
              { href: '#ubicacion', label: 'Ubicación Google Maps · Torre Chacao' },
              { href: '#faq', label: 'Preguntas Frecuentes' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-[#F6F7FC]"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
            <div className="pt-2 grid grid-cols-1 gap-2">
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 px-5 rounded-full bg-[#322D86] text-white text-sm font-bold text-center"
              >
                Habla con un especialista
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          3. HERO LUMINOSO ESTILO ATOM + VENTANA SAAS INTERACTIVA (3 ESCENARIOS)
      ==================================================================== */}
      <section id="inicio" className="relative pt-14 pb-20 lg:pt-20 lg:pb-24 overflow-hidden">
        {/* Halos luminosos suaves estilo SaaS moderno */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[920px] h-[420px] rounded-full blur-[130px] pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(50,45,134,0.16) 0%, rgba(245,180,0,0.12) 55%, transparent 75%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Encabezado centrado limpio y contundente estilo Atom */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-xs font-bold text-[#322D86] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>Arquitectura Empresarial, Cloud, IA &amp; Infraestructura Crítica · 2026</span>
            </div>

            <h1
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-slate-950 leading-[1.08]"
            >
              La plataforma de ingeniería TI que{' '}
              <span className="relative inline-block text-[#322D86]">
                impulsa y blinda
                <span className="absolute left-0 right-0 -bottom-1 h-2 bg-[#F5B400]/35 -z-10 rounded-full" />
              </span>{' '}
              la operación de su empresa
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Diseñamos, migramos y operamos soluciones tecnológicas adaptadas a la realidad de su negocio en Venezuela, integrando <strong className="text-slate-900">13 fabricantes líderes globales</strong> en una sola arquitectura confiable.
            </p>

            {/* Doble CTA Pill estilo Atom */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#322D86] hover:bg-[#242066] text-white text-sm sm:text-base font-bold shadow-[0_16px_35px_-10px_rgba(50,45,134,0.55)] transition-all"
              >
                <span>Solicitar diagnóstico ejecutivo</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </a>
              <a
                href="#soluciones"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#F6F7FC] text-slate-900 border border-[#E4E7F2] text-sm sm:text-base font-bold transition-all"
              >
                <span>Explorar soluciones 2026</span>
              </a>
            </div>
          </div>

          {/* VENTANA SAAS INTERACTIVA CON 3 ESCENARIOS CLICABLES */}
          <div className="mt-14 max-w-5xl mx-auto rounded-[28px] bg-white border border-[#E4E7F2] shadow-[0_30px_80px_-25px_rgba(20,17,59,0.16)] overflow-hidden">
            {/* Barra superior de la ventana de producto */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#F6F7FC] border-b border-[#E4E7F2] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-[#F5B400]" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="ml-2 text-[11px] font-semibold text-slate-500"
                >
                  asimetrix.console // arquitectura-empresarial
                </span>
              </div>

              {/* Selector de los 3 escenarios */}
              <div className="flex flex-wrap gap-1.5">
                {HERO_SCENARIOS.map((sc) => {
                  const active = sc.id === heroScenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setHeroScenarioId(sc.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#322D86] text-white shadow-sm'
                          : 'bg-white text-slate-600 border border-[#E4E7F2] hover:text-[#322D86]'
                      }`}
                    >
                      {sc.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cuerpo interactivo de la ventana */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E4E7F2]">
                <div>
                  <span
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="text-[11px] font-bold uppercase tracking-wider text-[#322D86]"
                  >
                    {currentHero.badge}
                  </span>
                  <h2
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1"
                  >
                    {currentHero.headline}
                  </h2>
                </div>
                <span className="self-start md:self-center inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{currentHero.statusPill}</span>
                </span>
              </div>

              {/* 3 KPIs limpios + Bitácora en vivo */}
              <div className="grid lg:grid-cols-12 gap-6 pt-6 items-center">
                <div className="lg:col-span-5 grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
                  {currentHero.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-4 flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                        <div className="text-[11px] text-[#322D86] font-bold mt-0.5">{kpi.trend}</div>
                      </div>
                      <div
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="text-lg sm:text-xl font-extrabold text-slate-950"
                      >
                        {kpi.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="text-[11px] font-bold uppercase text-slate-500"
                    >
                      TELEMETRÍA DE ARQUITECTURA INTEGRADA
                    </span>
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="text-[11px] font-bold text-emerald-700"
                    >
                      ● Verificado
                    </span>
                  </div>

                  {currentHero.events.map((ev) => (
                    <div
                      key={ev.tag}
                      className="bg-white rounded-xl p-3.5 border border-[#E4E7F2] flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#322D86]">{ev.tag}</span>
                          <span
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            className="text-[10px] text-slate-400"
                          >
                            {ev.time}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">{ev.desc}</p>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Fabricantes activos en este escenario:
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      {currentHero.allies.map((id) => (
                        <PartnerLogo key={id} id={id} className="h-5 w-auto" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. CINTA INFINITA (MARQUEE) DE LOS 13 ALIADOS OFICIALES
      ==================================================================== */}
      <section className="py-8 bg-[#F6F7FC] border-y border-[#E4E7F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-2">
          <p
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[11px] font-bold uppercase tracking-widest text-slate-500"
          >
            RESPALDADOS POR 13 FABRICANTES TECNOLÓGICOS DE CLASE MUNDIAL
          </p>
          <a
            href="#aliados"
            className="text-xs font-bold text-[#322D86] hover:underline inline-flex items-center gap-1"
          >
            <span>Explorar ecosistema completo</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F5B400]" />
          </a>
        </div>

        <div className="animate-atom-marquee gap-4 px-4">
          {[...PARTNERS_DATA, ...PARTNERS_DATA].map((partner, idx) => (
            <a
              key={`${partner.id}-${idx}`}
              href="#aliados"
              className="px-6 py-3.5 rounded-2xl bg-white border border-[#E4E7F2] hover:border-[#322D86]/40 flex items-center justify-center shrink-0 transition-all shadow-sm"
            >
              <PartnerLogo id={partner.id} className="h-7 w-auto" />
            </a>
          ))}
        </div>
      </section>

      {/* ====================================================================
          5. BENTO GRID DE 5 SOLUCIONES CON MINI-UIS (CERO MUROS DE TEXTO)
      ==================================================================== */}
      <section id="soluciones" className="py-20 lg:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
            >
              PORTAFOLIO DE INGENIERÍA B2B
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 mt-2 tracking-tight"
            >
              Todo lo que su infraestructura y operación digital necesitan para escalar
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Reemplazamos la teoría genérica por líneas de ejecución claras con entregables auditables. Haga clic en cualquier solución para inspeccionar su arquitectura.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {BENTO_SERVICES.map((srv) => (
              <div
                key={srv.id}
                onClick={() => setModalService(srv)}
                className={`${srv.span} cursor-pointer group rounded-[28px] bg-white border border-[#E4E7F2] hover:border-[#322D86]/45 p-6 sm:p-8 flex flex-col justify-between shadow-[0_12px_35px_-18px_rgba(20,17,59,0.1)] hover:shadow-[0_24px_55px_-20px_rgba(50,45,134,0.2)] transition-all duration-300`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#F6F7FC] border border-[#E4E7F2] text-[#322D86]"
                    >
                      {srv.badge}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F6F7FC] group-hover:bg-[#322D86] text-slate-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h3
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-4 tracking-tight"
                  >
                    {srv.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{srv.summary}</p>

                  {/* Mini-interfaz embebida estilo Atom */}
                  <BentoMiniUI id={srv.id} />
                </div>

                <div className="pt-5 mt-6 border-t border-[#E4E7F2] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {srv.allies.slice(0, 4).map((ally) => (
                      <PartnerLogo key={ally} id={ally} className="h-5 w-auto opacity-85" />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-[#322D86] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Ver arquitectura y entregables</span>
                    <ChevronRight className="w-4 h-4 text-[#F5B400]" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL INTERACTIVO DE ARQUITECTURA, ENTREGABLES Y COTIZACIÓN */}
      {modalService && (
        <div
          onClick={() => setModalService(null)}
          className="fixed inset-0 z-[80] bg-[#14113B]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-white border border-[#E4E7F2] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4E7F2]">
              <div>
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-xs font-bold text-[#322D86]"
                >
                  {modalService.badge}
                </span>
                <h3
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  className="text-2xl font-black text-slate-950 mt-1"
                >
                  {modalService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalService(null)}
                className="p-2 rounded-full bg-[#F6F7FC] hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 py-5">
              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80">
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-rose-700"
                >
                  Desafío Operativo Habitual
                </div>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">{modalService.challenge}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2]">
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-[#322D86]"
                >
                  Arquitectura e Ingeniería Asimetrix
                </div>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {modalService.architecture}
                </p>
              </div>

              <div>
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-emerald-700 mb-2.5"
                >
                  Entregables Formales del Servicio
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {modalService.deliverables.map((del) => (
                    <div
                      key={del}
                      className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-2 text-xs font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <span className="text-xs font-bold text-slate-500">Aliados integrados:</span>
                {modalService.allies.map((a) => (
                  <PartnerLogo key={a} id={a} className="h-6 w-auto" />
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E7F2] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  prefillServiceProposal(
                    modalService.title,
                    `Interesado en recibir diagnóstico y propuesta técnica para la línea: ${modalService.title}.`
                  )
                }
                className="flex-1 py-3.5 px-5 rounded-full bg-[#322D86] hover:bg-[#252169] text-white text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <span>Solicitar propuesta de esta solución</span>
                <ArrowRight className="w-4 h-4 text-[#F5B400]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    `Hola Asimetrix Soluciones Tecnológicas, deseo conversar sobre la línea "${modalService.title}".`
                  )
                }
                className="py-3.5 px-5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Directo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          6. SWITCHER INTERACTIVO DE 4 CAPACIDADES OPERATIVAS (ESTILO ATOM)
      ==================================================================== */}
      <section id="capacidades" className="py-20 lg:py-24 bg-[#F6F7FC] border-y border-[#E4E7F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
            >
              CAPACIDADES EN ACCIÓN
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
            >
              Diseñado para resolver los cuellos de botella reales de TI
            </h2>
          </div>

          {/* Barra Pill de 4 Pestañas */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CAPABILITY_TABS.map((tab) => {
              const active = tab.id === activeCapId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCapId(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#322D86] text-white shadow-md'
                      : 'bg-white text-slate-700 border border-[#E4E7F2] hover:border-[#322D86]/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Panel de 2 columnas de la capacidad activa */}
          <div className="rounded-[28px] bg-white border border-[#E4E7F2] p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase text-[#322D86]"
              >
                {currentCapability.kicker}
              </span>
              <h3
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight"
              >
                {currentCapability.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {currentCapability.description}
              </p>
              <ul className="space-y-2.5 pt-2">
                {currentCapability.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#322D86] shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() =>
                    prefillServiceProposal(
                      currentCapability.label,
                      `Me interesa evaluar la capacidad "${currentCapability.label}" para nuestra operación.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#322D86] hover:bg-[#252169] text-white text-xs sm:text-sm font-bold transition-all"
                >
                  <span>Evaluar esta capacidad con ingeniería</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  className="text-sm font-extrabold text-slate-900"
                >
                  {currentCapability.panelTitle}
                </span>
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#322D86]/10 text-[#322D86]"
                >
                  ESTÁNDAR 2026
                </span>
              </div>

              {currentCapability.panelRows.map((row) => (
                <div key={row.name} className="bg-white rounded-2xl p-4 border border-[#E4E7F2] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900">{row.name}</span>
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="font-bold text-emerald-700"
                    >
                      {row.state}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#322D86] to-[#F5B400] transition-all duration-500"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. SECCIÓN DE ALTO CONTRASTE ÍNDIGO PROFUNDO (#14113B): "ASIMETRIX CORE"
      ==================================================================== */}
      <section className="py-20 lg:py-28 bg-[#14113B] text-white relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5B400 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#F5B400]"
            >
              ASIMETRIX CORE · GARANTÍAS DE ARQUITECTURA
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl font-black mt-2 tracking-tight"
            >
              Ingeniería pensada para operaciones que no pueden detenerse
            </h2>
            <p className="mt-3 text-base text-indigo-200">
              Seis pilares técnicos que aplicamos de fábrica en cada implementación corporativa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Seguridad Zero-Trust Nativa',
                desc: 'Verificación estricta de identidad, microsegmentación NAC y cifrado extremo tanto en red local como en nube.',
              },
              {
                icon: Database,
                title: 'Inmutabilidad Anti-Ransomware',
                desc: 'Arquitecturas Veeam 3-2-1-1-0 donde sus respaldos críticos permanecen blindados ante intentos de borrado o cifrado.',
              },
              {
                icon: Activity,
                title: 'Observabilidad Predictiva AIOps',
                desc: 'Detección temprana de anomalías con OpsRamp para resolver cuellos de botella antes de sufrir caídas.',
              },
              {
                icon: Cloud,
                title: 'Libertad Multi-Cloud & Híbrida',
                desc: 'Integración limpia entre HPE/VMware/Red Hat local y AWS, Azure o Google Cloud sin bloqueo de proveedor único.',
              },
              {
                icon: BarChart3,
                title: 'Disciplina Financiera FinOps',
                desc: 'Dimensionamiento exacto de cómputo y licencias para eliminar gastos ociosos y maximizar su presupuesto TI.',
              },
              {
                icon: FileCheck2,
                title: 'Documentación y Gobierno ITSM',
                desc: 'Cada entrega incluye planos lógicos, protocolos DRP verificados y trazabilidad bajo mejores prácticas ITIL.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 p-6 sm:p-7 transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F5B400]/15 border border-[#F5B400]/30 text-[#F5B400] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg font-extrabold"
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-indigo-200 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. VITRINA FILTRABLE DE LOS 13 ALIADOS + METODOLOGÍA 01 / 02 / 03
      ==================================================================== */}
      <section id="aliados" className="py-20 lg:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                ALIANZAS TECNOLÓGICAS
              </span>
              <h2
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
              >
                13 fabricantes globales integrados por un solo equipo experto
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'Todos',
                'Infraestructura',
                'Nube & Virtualización',
                'Redes & Conectividad',
                'Observabilidad & DevOps',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setAllyCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    allyCategory === cat
                      ? 'bg-[#322D86] text-white border-[#322D86]'
                      : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredAllies.map((ally) => (
              <div
                key={ally.id}
                className="rounded-2xl bg-white border border-[#E4E7F2] hover:border-[#322D86]/45 p-5 flex flex-col justify-between transition-all shadow-sm"
              >
                <div>
                  <div className="h-10 flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E4E7F2]">
                    <PartnerLogo id={ally.id} className="h-7 w-auto" />
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F6F7FC] text-[#322D86]"
                    >
                      {ally.tier}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ally.role}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    prefillServiceProposal(
                      `Arquitectura con ${ally.name}`,
                      `Solicito asesoría e integración especializada con tecnología ${ally.name}.`
                    )
                  }
                  className="mt-4 pt-3 border-t border-[#E4E7F2] text-xs font-extrabold text-[#322D86] hover:text-[#14113B] inline-flex items-center justify-between"
                >
                  <span>Integrar {ally.short}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F5B400]" />
                </button>
              </div>
            ))}
          </div>

          {/* METODOLOGÍA EN 3 PASOS (01 / 02 / 03) */}
          <div id="metodologia" className="mt-20 pt-16 border-t border-[#E4E7F2] scroll-mt-24">
            <div className="max-w-2xl mb-10">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                CÓMO EJECUTAMOS
              </span>
              <h3
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-2xl sm:text-3xl font-black text-slate-950 mt-2"
              >
                De la evaluación inicial a resultados medibles en 3 etapas
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Diagnóstico & Arquitectura Objetivo',
                  desc: 'Auditamos cargas, costos, seguridad y riesgos actuales para diseñar el blueprint multi-vendor exacto que su operación requiere.',
                },
                {
                  num: '02',
                  title: 'Despliegue Gobernado & Sin Fricción',
                  desc: 'Implementamos, endurecemos y migramos por fases controladas con transferencia práctica de conocimiento a su equipo.',
                },
                {
                  num: '03',
                  title: 'Observabilidad & Mejora Continua',
                  desc: 'Monitoreamos SLAs en tiempo real, realizamos pruebas periódicas de recuperación y evolucionamos su plataforma cada trimestre.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-7 relative overflow-hidden"
                >
                  <span
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-4xl font-black text-[#322D86]/15"
                  >
                    {step.num}
                  </span>
                  <h4
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg font-extrabold text-slate-950 mt-2"
                  >
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. SECCIÓN "NUESTRA ORGANIZACIÓN" (PULIDA Y LIBRE DE TYPOS)
      ==================================================================== */}
      <section id="organizacion" className="py-20 lg:py-24 bg-[#F6F7FC] border-y border-[#E4E7F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
              >
                NUESTRA ORGANIZACIÓN
              </span>
              <h2
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight"
              >
                Ingeniería venezolana con estándar corporativo global
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                En <strong className="text-slate-900">Asimetrix Soluciones Tecnológicas, C.A.</strong> acompañamos a organizaciones privadas e instituciones exigentes a transformar su infraestructura tecnológica en una ventaja competitiva tangible, segura y sostenible.
              </p>

              <div className="rounded-2xl bg-white border border-[#E4E7F2] p-5 space-y-2">
                <AsimetrixLogo size="sm" compact />
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-xs text-slate-600 pt-2 border-t border-[#E4E7F2] space-y-1"
                >
                  <div>Razón Social: Asimetrix Soluciones Tecnológicas, C.A.</div>
                  <div className="font-bold text-[#322D86]">RIF: J-50704779-2</div>
                  <div>Sede: Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="rounded-3xl bg-white border border-[#E4E7F2] p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-2xl bg-[#322D86]/10 text-[#322D86] flex items-center justify-center mb-4">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg font-extrabold text-slate-950"
                  >
                    Nuestra Misión
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Acompañar a nuestros clientes en su evolución tecnológica para impulsar su competitividad y éxito sostenible, mediante arquitecturas seguras, eficientes y adaptadas a la realidad operativa de su negocio.
                  </p>
                </div>

                <div className="rounded-3xl bg-white border border-[#E4E7F2] p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-2xl bg-[#F5B400]/20 text-[#14113B] flex items-center justify-center mb-4">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    className="text-lg font-extrabold text-slate-950"
                  >
                    Nuestra Visión
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Consolidarnos como el aliado estratégico de referencia y primera elección en el mercado venezolano para liderar proyectos de transformación digital, nube e infraestructura crítica empresarial.
                  </p>
                </div>
              </div>

              {/* Valores Corporativos Reales */}
              <div className="rounded-3xl bg-white border border-[#E4E7F2] p-6 shadow-sm">
                <div
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-[#322D86] mb-3"
                >
                  VALORES CORPORATIVOS Y DE INGENIERÍA
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      t: 'Rigor Técnico y Transparencia',
                      d: 'Recomendaciones imparciales sustentadas en métricas, pruebas reales y retorno financiero.',
                    },
                    {
                      t: 'Resiliencia y Seguridad por Diseño',
                      d: 'Cada arquitectura protege la continuidad operativa y la integridad de los activos críticos.',
                    },
                    {
                      t: 'Innovación Aplicada al Negocio',
                      d: 'Adoptamos tecnologías 2026 que resuelven problemas empresariales concretos, sin modas vacías.',
                    },
                    {
                      t: 'Compromiso de Largo Plazo',
                      d: 'Acompañamiento cercano y respuesta oportuna desde nuestra sede en Caracas.',
                    },
                  ].map((v) => (
                    <div key={v.t} className="p-3.5 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2]">
                      <div className="text-xs font-extrabold text-slate-900">{v.t}</div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{v.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. GOOGLE MAPS COMMAND HUB INTERACTIVO + CONTACTO EJECUTIVO B2B
              Sede: Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas
      ==================================================================== */}
      <section id="ubicacion" className="py-20 lg:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Encabezado de Ubicación y Contacto */}
          <div className="max-w-3xl mb-12">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
            >
              UBICACIÓN INTERACTIVA &amp; CONTACTO EJECUTIVO
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight"
            >
              Visítenos en Torre Chacao o agende una sesión con ingeniería
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore nuestra ubicación exacta en el eje corporativo de la Av. Francisco de Miranda, inspeccione accesos cercanos o trace su ruta paso a paso en Google Maps.
            </p>
          </div>

          {/* CHIPS INTERACTIVOS DE PUNTOS DE REFERENCIA CERCANOS */}
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-[11px] font-bold uppercase text-slate-500 mr-1"
            >
              Explorar entorno:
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

          {/* GRILLA PRINCIPAL: COLUMNA IZQUIERDA (GOOGLE MAPS + PLANIFICADOR RUTA) / COLUMNA DERECHA (FORMULARIO B2B) */}
          <div id="contacto" className="grid lg:grid-cols-12 gap-8 items-start scroll-mt-24">
            {/* Columna Izquierda (7 cols): Mapa Interactivo Google Maps + Cómo llegar */}
            <div className="lg:col-span-7 space-y-5">
              {renderInteractiveMapCanvas(false)}

              {/* PLANIFICADOR INTERACTIVO DE RUTA ("CÓMO LLEGAR A TORRE CHACAO") */}
              <div className="rounded-3xl bg-[#F6F7FC] border border-[#E4E7F2] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-[#322D86] text-[#F5B400] flex items-center justify-center">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <h3
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                        className="text-sm sm:text-base font-extrabold text-slate-950"
                      >
                        Cómo llegar a Torre Chacao (Piso 7)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Seleccione su punto de partida en Caracas o escriba una dirección personalizada
                      </p>
                    </div>
                  </div>

                  {/* Selector Modalidad: Vehículo vs Transporte/Peatonal */}
                  <div className="inline-flex p-1 rounded-full bg-white border border-[#E4E7F2]">
                    <button
                      type="button"
                      onClick={() => setTravelMode('driving')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        travelMode === 'driving'
                          ? 'bg-[#322D86] text-white'
                          : 'text-slate-600 hover:text-[#322D86]'
                      }`}
                    >
                      <Car className="w-3.5 h-3.5" />
                      <span>Vehículo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravelMode('walking')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                        travelMode === 'walking'
                          ? 'bg-[#322D86] text-white'
                          : 'text-slate-600 hover:text-[#322D86]'
                      }`}
                    >
                      <Footprints className="w-3.5 h-3.5" />
                      <span>Transporte / Peatonal</span>
                    </button>
                  </div>
                </div>

                {/* Chips rápidos de origen en Caracas */}
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {CARACAS_ORIGINS.map((orig) => {
                    const isSelected = !customOrigin.trim() && selectedOriginPreset === orig.id;
                    return (
                      <button
                        key={orig.id}
                        type="button"
                        onClick={() => {
                          setSelectedOriginPreset(orig.id);
                          setCustomOrigin('');
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                          isSelected
                            ? 'bg-[#F5B400] text-[#14113B] border-[#F5B400]'
                            : 'bg-white text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                        }`}
                      >
                        Desde {orig.label}
                      </button>
                    );
                  })}
                </div>

                {/* Input de dirección personalizada + Botón directo a Google Maps Directions */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={customOrigin}
                    onChange={(e) => setCustomOrigin(e.target.value)}
                    placeholder="O escriba otra ubicación de origen (ej. Los Palos Grandes, Santa Fe...)"
                    className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#E4E7F2] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322D86]"
                  />
                  <a
                    href={googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#322D86] hover:bg-[#252169] text-white text-xs sm:text-sm font-bold shrink-0 transition-all shadow-sm"
                  >
                    <span>Trazar ruta en Google Maps</span>
                    <ExternalLink className="w-4 h-4 text-[#F5B400]" />
                  </a>
                </div>

                {/* Ficha rápida de canales directos debajo del planificador */}
                <div className="mt-4 pt-4 border-t border-[#E4E7F2] grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white rounded-2xl p-3 border border-[#E4E7F2] flex items-center justify-between">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Correo</span>
                      <span className="font-bold text-slate-800 truncate block">
                        contacto@asimetrixtech.com
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('contacto@asimetrixtech.com', 'Correo')}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-[#322D86]"
                      title="Copiar correo"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl p-3 border border-[#E4E7F2] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        Teléfono / WhatsApp
                      </span>
                      <span className="font-bold text-slate-800">+58- (424) 271-2180</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('+584242712180', 'Teléfono')}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-[#322D86]"
                      title="Copiar teléfono"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl p-3 border border-[#E4E7F2]">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Horario Caracas</span>
                    <span className="font-bold text-slate-800">Lun–Vie · 08:30–17:30</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna Derecha (5 cols): FORMULARIO EJECUTIVO INTEGRADO */}
            <div ref={contactFormRef} className="lg:col-span-5">
              <div className="rounded-[28px] bg-white border border-[#E4E7F2] p-6 sm:p-8 shadow-[0_24px_60px_-22px_rgba(20,17,59,0.14)]">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E4E7F2]">
                  <div>
                    <span
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      className="text-[11px] font-bold uppercase text-[#322D86]"
                    >
                      AGENDA EJECUTIVA B2B
                    </span>
                    <h3
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                      className="text-xl font-black text-slate-950 mt-0.5"
                    >
                      Solicite Diagnóstico o Visita
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                    Respuesta &lt; 24h
                  </span>
                </div>

                {briefReady ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <div
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[11px] font-bold text-emerald-800"
                        >
                          SOLICITUD PREPARADA · {briefReady.code}
                        </div>
                        <p className="text-xs text-slate-700 mt-0.5">
                          Elija cómo desea despachar su requerimiento inmediatamente a nuestro equipo en Torre Chacao:
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#E4E7F2] text-xs space-y-1.5">
                      <div>
                        <span className="text-slate-500">Modalidad:</span>{' '}
                        <strong className="text-[#322D86]">{briefReady.meetingMode}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">Contacto:</span>{' '}
                        <strong>{briefReady.fullName}</strong> ({briefReady.company})
                      </div>
                      <div>
                        <span className="text-slate-500">Correo / Tel:</span>{' '}
                        <strong>{briefReady.email}</strong> · {briefReady.phone || 'S/N'}
                      </div>
                      <div>
                        <span className="text-slate-500">Solución:</span>{' '}
                        <strong>{briefReady.solutionLine}</strong>
                      </div>
                      <div className="pt-1">
                        <span className="text-slate-500 block">Requerimiento:</span>
                        <p className="font-medium text-slate-800 mt-0.5 whitespace-pre-line">
                          {briefReady.details}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            `*Solicitud Corporativa Asimetrix (${briefReady.code})*\n• Modalidad: ${briefReady.meetingMode}\n• Nombre: ${briefReady.fullName}\n• Empresa: ${briefReady.company}\n• Correo: ${briefReady.email}\n• Solución: ${briefReady.solutionLine}\n• Detalle: ${briefReady.details}`
                          )
                        }
                        className="w-full py-3.5 px-5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Enviar ahora por WhatsApp (+58 424-271-2180)</span>
                      </button>

                      <a
                        href={`mailto:contacto@asimetrixtech.com?subject=${encodeURIComponent(
                          `[${briefReady.code}] ${briefReady.meetingMode} - ${briefReady.company}`
                        )}&body=${encodeURIComponent(
                          `Modalidad: ${briefReady.meetingMode}\nNombre: ${briefReady.fullName}\nEmpresa: ${briefReady.company}\nCorreo: ${briefReady.email}\nTeléfono: ${briefReady.phone}\nLínea de Solución: ${briefReady.solutionLine}\n\nRequerimiento:\n${briefReady.details}`
                        )}`}
                        className="w-full py-3.5 px-5 rounded-full bg-[#322D86] hover:bg-[#252169] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                      >
                        <Mail className="w-4 h-4 text-[#F5B400]" />
                        <span>Enviar a contacto@asimetrixtech.com</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setBriefReady(null)}
                        className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                      >
                        Editar información
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {/* Selector Interactivo de Modalidad (Presencial Piso 7 vs Virtual) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Modalidad de Reunión Preferida
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          {
                            val: 'Reunión presencial en Torre Chacao · Piso 7',
                            short: 'Presencial · Piso 7',
                            icon: Building2,
                          },
                          {
                            val: 'Sesión Virtual Ejecutiva',
                            short: 'Sesión Virtual',
                            icon: Video,
                          },
                        ].map((opt) => {
                          const IconM = opt.icon;
                          const active = formState.meetingMode === opt.val;
                          return (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() => setFormState({ ...formState, meetingMode: opt.val })}
                              className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2 ${
                                active
                                  ? 'bg-[#322D86] text-white border-[#322D86] shadow-sm'
                                  : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2] hover:border-[#322D86]/40'
                              }`}
                            >
                              <IconM
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-[#F5B400]' : 'text-[#322D86]'
                                }`}
                              />
                              <span className="text-xs font-bold leading-tight">{opt.short}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                          Nombre y Cargo *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                          placeholder="Ing. Carlos Méndez"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                          Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Grupo Corporativo"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                          Correo Corporativo *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="cmendez@empresa.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                          Teléfono / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+58 412 000-0000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                        Línea de Solución Principal
                      </label>
                      <select
                        value={formState.solutionLine}
                        onChange={(e) => setFormState({ ...formState, solutionLine: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      >
                        <option value="Soluciones Estratégicas (Gobernanza & FinOps)">
                          Soluciones Estratégicas (Gobernanza &amp; FinOps)
                        </option>
                        <option value="Transformación Digital (Cloud, BPM/RPA & Ciberseguridad)">
                          Transformación Digital (Cloud, BPM/RPA &amp; Ciberseguridad)
                        </option>
                        <option value="Adecuación y Optimización de Infraestructura">
                          Adecuación y Optimización de Infraestructura
                        </option>
                        <option value="Tecnología de Punta Empresarial (AIOps & IA Privada)">
                          Tecnología de Punta Empresarial (AIOps &amp; IA Privada)
                        </option>
                        <option value="Acompañamiento y Operación Continua">
                          Acompañamiento y Operación Continua
                        </option>
                        {[
                          'Soluciones Estratégicas (Gobernanza & FinOps)',
                          'Transformación Digital (Cloud, BPM/RPA & Ciberseguridad)',
                          'Adecuación y Optimización de Infraestructura',
                          'Tecnología de Punta Empresarial (AIOps & IA Privada)',
                          'Acompañamiento y Operación Continua',
                        ].indexOf(formState.solutionLine) === -1 && (
                          <option value={formState.solutionLine}>{formState.solutionLine}</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                        Requerimiento o Alcance *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formState.details}
                        onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                        placeholder="Cuéntenos brevemente su prioridad actual (infraestructura, migración cloud, respaldo inmutable, automatización...)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7FC] border border-[#E4E7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#322D86] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-[#322D86] hover:bg-[#242066] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_14px_30px_-10px_rgba(50,45,134,0.55)] transition-all"
                    >
                      <span>Agendar con un Arquitecto TI</span>
                      <ArrowRight className="w-4 h-4 text-[#F5B400]" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          `Hola Asimetrix Soluciones Tecnológicas, deseo coordinar una "${
                            formState.meetingMode
                          }" sobre ${formState.solutionLine}. ${
                            formState.fullName ? `Contacto: ${formState.fullName} (${formState.company}).` : ''
                          }`
                        )
                      }
                      className="w-full py-3 px-6 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span>Coordinar directo por WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DE GOOGLE MAPS EN PANTALLA COMPLETA */}
      {fullscreenMapOpen && (
        <div className="fixed inset-0 z-[85] bg-[#14113B]/80 backdrop-blur-md p-3 sm:p-6 flex flex-col justify-center">
          <div className="max-w-7xl w-full mx-auto bg-white rounded-[32px] p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-[11px] font-bold uppercase text-[#322D86]"
                >
                  VISTA CARTOGRÁFICA EXPANDIDA · GOOGLE MAPS EN VIVO
                </span>
                <h3
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  className="text-lg sm:text-xl font-black text-slate-950"
                >
                  Asimetrix Soluciones Tecnológicas · Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {CHACAO_LANDMARKS.map((lm) => (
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
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                      lm.id === selectedLandmarkId
                        ? 'bg-[#322D86] text-white border-[#322D86]'
                        : 'bg-[#F6F7FC] text-slate-700 border-[#E4E7F2]'
                    }`}
                  >
                    {lm.shortLabel}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setFullscreenMapOpen(false)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {renderInteractiveMapCanvas(true)}
          </div>
        </div>
      )}

      {/* ====================================================================
          11. FAQ A 2 COLUMNAS CON TARJETA LATERAL DE WHATSAPP (ESTILO ATOM)
      ==================================================================== */}
      <section id="faq" className="py-20 lg:py-24 bg-[#F6F7FC] border-t border-[#E4E7F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-xs font-bold uppercase tracking-widest text-[#322D86]"
            >
              PREGUNTAS FRECUENTES
            </span>
            <h2
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight"
            >
              Respuestas claras para decisiones tecnológicas críticas
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              ¿Tiene una consulta puntual sobre licenciamiento, equipamiento HPE/Aruba/VMware o arquitectura cloud? Nuestro equipo responde directamente.
            </p>

            {/* Tarjeta lateral WhatsApp estilo Atom */}
            <div className="rounded-3xl bg-white border border-[#E4E7F2] p-6 shadow-sm space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  className="text-lg font-extrabold text-slate-950"
                >
                  Atención directa vía WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Converse con un especialista de Asimetrix en horario corporativo (Lun–Vie · 08:30–17:30 VET).
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    'Hola Asimetrix Soluciones Tecnológicas, tengo una consulta técnica desde su sitio web.'
                  )
                }
                className="w-full py-3.5 px-5 rounded-full bg-[#322D86] hover:bg-[#252169] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all"
              >
                <span>Escribir al +58- (424) 271-2180</span>
                <ArrowUpRight className="w-4 h-4 text-[#F5B400]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#E4E7F2] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#322D86] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          12. BANNER CTA FINAL EN ÍNDIGO PROFUNDO (#14113B) ESTILO ATOM
      ==================================================================== */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] bg-gradient-to-br from-[#14113B] via-[#1E1A54] to-[#322D86] text-white p-8 sm:p-14 relative overflow-hidden">
            <div
              className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{ backgroundColor: '#F5B400' }}
            />
            <div className="relative max-w-3xl">
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-xs font-bold uppercase tracking-widest text-[#F5B400]"
              >
                LISTOS PARA CONSTRUIR SU PRÓXIMA ARQUITECTURA
              </span>
              <h2
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-3xl sm:text-4xl lg:text-[42px] font-black mt-3 leading-tight"
              >
                Lleve la tecnología de su organización al estándar empresarial 2026
              </h2>
              <p className="mt-3 text-base text-indigo-100 max-w-2xl">
                Agende hoy una sesión de diagnóstico en nuestra sede de Torre Chacao (Piso 7) o vía videoconferencia con nuestros arquitectos de soluciones.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleScheduleFloor7Visit}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#F5B400] hover:bg-[#ffc21f] text-[#14113B] text-sm sm:text-base font-extrabold transition-all shadow-lg"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Agendar reunión en Torre Chacao · Piso 7</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Hola Asimetrix Soluciones Tecnológicas, me gustaría hablar con un especialista sobre un proyecto TI.'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm sm:text-base font-bold transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#F5B400]" />
                  <span>Hablar por WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          13. FOOTER CORPORATIVO COMPLETO CON DATOS LEGALES Y SEDE OFICIAL
      ==================================================================== */}
      <footer className="bg-[#F6F7FC] border-t border-[#E4E7F2] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4E7F2]">
            <div className="lg:col-span-4 space-y-4">
              <AsimetrixLogo size="md" />
              <p className="text-sm text-slate-600 leading-relaxed">
                Soluciones tecnológicas innovadoras adaptadas a la realidad de su negocio. Arquitectura multi-cloud, transformación digital, ciberseguridad e infraestructura crítica en Venezuela.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h4
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]"
              >
                Líneas de Solución
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {BENTO_SERVICES.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => setModalService(s)}
                      className="text-left hover:text-[#322D86] font-medium transition-colors"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h4
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]"
              >
                Compañía
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 font-medium">
                <li>
                  <a href="#organizacion" className="hover:text-[#322D86]">
                    Nuestra Organización
                  </a>
                </li>
                <li>
                  <a href="#aliados" className="hover:text-[#322D86]">
                    13 Aliados Oficiales
                  </a>
                </li>
                <li>
                  <a href="#metodologia" className="hover:text-[#322D86]">
                    Metodología
                  </a>
                </li>
                <li>
                  <a href="#ubicacion" className="hover:text-[#322D86]">
                    Mapa Torre Chacao
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#322D86]">
                    Preguntas Frecuentes
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h4
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-xs font-extrabold uppercase tracking-wider text-[#322D86]"
              >
                Sede Corporativa &amp; Contacto
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#322D86] shrink-0 mt-0.5" />
                  <span>Av. Francisco de Miranda, Torre Chacao 19-02, Piso 7, Caracas</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#322D86] shrink-0" />
                  <span>Lun-Vie - 08:30-17:30</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#322D86] shrink-0" />
                  <a href="tel:+584242712180" className="hover:text-[#322D86] font-semibold">
                    +58- (424) 271-2180
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#322D86] shrink-0" />
                  <a
                    href="mailto:contacto@asimetrixtech.com"
                    className="hover:text-[#322D86] font-semibold truncate"
                  >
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