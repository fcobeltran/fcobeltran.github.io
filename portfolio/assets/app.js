const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
const root = document.documentElement;
const toggleBtn = document.getElementById('toggle-theme');
const langBtn = document.getElementById('toggle-lang');

function setTheme(mode) {
  if (mode === 'light') {
    root.setAttribute('data-theme', 'light');
  } else {
    root.removeAttribute('data-theme');
  }
  localStorage.setItem('theme', mode);
}

(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    setTheme(saved);
  } else if (prefersLight) {
    setTheme('light');
  }
})();

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'dark' : 'light');
  });
}

const translations = {
  en: {
    navCases: 'Cases',
    navProcess: 'Process',
    navContact: 'Contact',
    hero: {
      eyebrow: 'Enterprise Systems Engineer — Maintenance, Assets, Reliability',
      headline: 'I make industrial operations predictable and reliable in live ERP environments.',
      lead: 'I focus on maintenance and asset management, operational digitalization, and financial traceability—with safe releases and measurable risk reduction. Pricing & FX are supporting capabilities.',
      positioning: 'I help logistics and industrial ops keep systems reliable, auditable, and financially consistent.',
      trust: ['Live systems', 'QA partnership', 'Financial accountability', 'Safe rollouts', 'Traceability', 'Risk reduction'],
      ctaPrimary: 'Book a technical conversation',
      ctaSecondary: 'Discuss your operational risk',
      ctaTertiary: 'See architecture thinking',
    },
    stats: {
      areasLabel: 'Where I help',
      areasValue: 'Maintenance · Asset Management · Operational Reliability · Digital Process Control · Pricing & FX (supporting)',
      howLabel: 'How I decide',
      howValue: 'Clear risks and thresholds → QA partnership → controlled rollout → traceability',
      stackLabel: 'Stack (supporting)',
      stackValue: 'Python/Django/DRF · React/TS · SQL · Real-time · S3-compatible',
    },
  casesTitle: 'Highlighted cases',
  casesSubtitle: 'Problem → Action → Outcome in 30 seconds. Engineering details and full cases go deeper.',
  whereTitle: 'Where I help',
  whereCopy: 'Built for live ERPs, audited changes, and controlled rollouts.',
  how: {
    title: 'How I work',
    subtitle: 'Repeatable process focused on reliability, safety, and auditable releases.',
    steps: [
      { title: '1. Requirements', body: 'Align objectives, risks, and metrics; define contracts and acceptance criteria.' },
      { title: '2. Design', body: 'Architecture, flows, validations, and observability; document decisions.' },
      { title: '3. Implementation', body: 'Modular components, change control, and feature flags.' },
      { title: '4. Testing', body: 'Unit/contract tests, golden data, and simulations.' },
      { title: '5. QA & Handoff', body: 'Runbooks, alerts, safe migrations, rollback plan, and adoption support.' },
    ],
  },
    ctaBlock: {
      title: 'Ready to reduce operational risk?',
      copy: 'Let’s harden maintenance, assets, and digital operations with traceable, safe releases.',
      mail: 'Book a technical conversation',
    },
    footer: {
      name: 'Francisco Beltrán Toledo — Enterprise Systems Engineer',
      email: 'Email',
    },
    modal: {
      openMd: 'Read case',
      details: 'Engineering details',
    },
    cases: {
      '01': {
        tag: 'Pricing',
        title: 'Standard weight applied from quote to invoice',
        summary: 'Protected margin by applying the minimum billable weight across the flow.',
        problem: 'Margin dropped and disputes appeared when actual weight was low.',
        action: 'Parametric, traceable standard weight in the shared calc path for quotes and invoices.',
        outcome: 'Margin protected and fewer disputes because both modules use the same rule.',
      },
      '02': {
        tag: 'FinOps',
        title: 'Multi-currency conversion with period policy',
        summary: 'Aligned conversions by using min/max rate per scenario.',
        problem: 'Non-CLP amounts created differences across quote, ops, and invoicing.',
        action: 'Reusable conversion with per-period rate policy (min or max) and full traceability.',
        outcome: 'Consistent financial flows and fewer reconciliation reworks.',
      },
      '03': {
        tag: 'Operational risk',
        title: 'Guardrails against invalid data',
        summary: 'Blocked bad inputs before they could affect the ERP.',
        problem: 'Duplicate guides and bad formats caused reprocessing and risk.',
        action: 'Entry validations with clear user messages and support logs.',
        outcome: 'Fewer reworks and lower operational/financial risk.',
      },
      '04': {
        tag: 'Commercial',
        title: 'Route tariff master',
        summary: 'Standardized route pricing and removed manual re-entry.',
        problem: 'Quotes were slow/variable due to re-entering km/values.',
        action: 'Tariff catalog consulted by quotes; auto-fills and shows the version used.',
        outcome: 'Faster, more consistent route quotes.',
      },
      '05': {
        tag: 'Maintenance',
        title: 'Preventive and work orders with costs/parts',
        summary: 'Helped integrate maintenance into the existing ERP.',
        problem: 'Preventives were manual and costs/parts lacked unified traceability.',
        action: 'Preventive triggers, work-order flow, and cost/parts capture with pilot flags.',
        outcome: 'Better planning and traceability of orders and costs.',
      },
    },
    labels: {
      problem: 'Problem',
      action: 'Action',
      outcome: 'Outcome',
      details: 'Engineering details',
      openMd: 'Read case',
    },
    whereHelp: ['Maintenance', 'Asset Management', 'Operational Reliability', 'Digital Process Control', 'Pricing & FX (supporting)'],
    fullView: {
      back: '← All cases',
      breadcrumb: 'Case studies',
      toc: 'Table of contents',
    },
    detailSections: {
      decisions: 'Decisions & tradeoffs',
      validation: 'Validation & QA',
      rollout: 'Rollout',
      risk: 'Quality & risk management',
      collaboration: 'Collaboration',
    },
    architecture: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Architecture playbook',
      title: 'How I design safe changes in live ERP systems.',
      lead: 'Principles and delivery patterns I apply to keep data traceable, releases safe, and teams predictable.',
      cards: [
        {
          title: 'Data layer principles',
          bullets: [
            'Auditability first: created/updated/deleted traces on every record.',
            'Soft-delete as default to preserve history and enable recovery.',
            'Deterministic validations to keep consistency across flows.',
          ],
          tags: ['Audit trails', 'Soft delete', 'Traceability'],
        },
        {
          title: 'Repository pattern',
          bullets: [
            'Single access point to data; no ad-hoc Model access.',
            'Shared CRUD behaviors to stay DRY and testable.',
            'Automatic safety filters (e.g., exclude soft-deleted) baked in.',
          ],
          tags: ['Single entry', 'DRY', 'Safety'],
        },
        {
          title: 'Modular philosophy',
          bullets: [
            'Predictable structure so teams onboard fast.',
            'Separation of concerns by feature and responsibility.',
            'Composable components reused across flows.',
          ],
          tags: ['Predictable', 'Onboarding', 'Maintainable'],
        },
        {
          title: 'Risk management in releases',
          bullets: [
            'Feature flags, canaries, and rollback plans as defaults.',
            'QA gates with seeded test data and golden scenarios.',
            'Pre-flight validations and clear error messaging.',
          ],
          tags: ['QA gates', 'Flags', 'Rollback'],
        },
      ],
      enablesTitle: 'What this enables',
      enables: [
        'Predictable delivery in live ERP contexts.',
        'Fewer incidents through guardrails and traceability.',
        'Faster QA and safer rollouts with repeatable patterns.',
      ],
      ctaCases: 'See case studies',
      ctaContact: 'Book a technical conversation',
    },
  },
  es: {
    navCases: 'Casos',
    navProcess: 'Proceso',
    navContact: 'Contacto',
    hero: {
      eyebrow: 'Enterprise Systems Engineer — Mantenimiento, Activos, Confiabilidad',
      headline: 'Hago que operaciones industriales sean predecibles y confiables en ERPs en vivo.',
      lead: 'Me enfoco en mantenimiento y gestión de activos, digitalización operativa y trazabilidad financiera—con liberaciones seguras y reducción de riesgo medible. Pricing y FX son capacidades de apoyo.',
      positioning: 'Ayudo a logística e industria a tener sistemas confiables, auditables y financieramente consistentes.',
      trust: ['Sistemas en vivo', 'Trabajo con QA', 'Responsabilidad financiera', 'Rollouts seguros', 'Trazabilidad', 'Reducción de riesgo'],
      ctaPrimary: 'Agenda conversación técnica',
      ctaSecondary: 'Conversemos de tu riesgo operativo',
      ctaTertiary: 'Ver pensamiento de arquitectura',
    },
    stats: {
      areasLabel: 'Dónde ayudo',
      areasValue: 'Mantenimiento · Gestión de activos · Confiabilidad operativa · Control digital de procesos · Pricing y FX (apoyo)',
      howLabel: 'Cómo decido',
      howValue: 'Riesgos y umbrales claros → QA → rollout controlado → trazabilidad',
      stackLabel: 'Stack (apoyo)',
      stackValue: 'Python/Django/DRF · React/TS · SQL · Tiempo real · S3-compatible',
    },
  casesTitle: 'Casos destacados',
  casesSubtitle: 'Problema → Acción → Resultado en 30 segundos. Detalles de ingeniería y casos completos profundizan.',
  whereTitle: 'Dónde ayudo',
  whereCopy: 'Pensado para ERPs en vivo, cambios auditados y despliegues controlados.',
  how: {
    title: 'Cómo trabajo',
    subtitle: 'Proceso repetible orientado a confiabilidad, seguridad y entregas auditables.',
    steps: [
      { title: '1. Requerimientos', body: 'Alineo objetivos, riesgos y métricas; defino contratos y criterios de aceptación.' },
      { title: '2. Diseño', body: 'Arquitectura, flujos, validaciones y observabilidad; decisiones documentadas.' },
      { title: '3. Implementación', body: 'Componentes modulares, control de cambios y feature flags.' },
      { title: '4. Testing', body: 'Pruebas unitarias/contractuales, datos dorados y simulaciones.' },
      { title: '5. QA & Handoff', body: 'Runbooks, alertas, migraciones seguras, plan de rollback y soporte a adopción.' },
    ],
  },
    ctaBlock: {
      title: '¿Listo para reducir riesgo operativo?',
      copy: 'Endurezcamos mantenimiento, activos y operaciones digitales con liberaciones trazables y seguras.',
      mail: 'Agenda conversación técnica',
    },
    footer: {
      name: 'Francisco Beltrán Toledo — Enterprise Systems Engineer',
      email: 'Email',
    },
    modal: {
      openMd: 'Leer caso',
      details: 'Detalles de ingeniería',
    },
    cases: {
      '01': {
        tag: 'Pricing',
        title: 'Peso padrón consistente cotización → facturación',
        summary: 'Protegí margen aplicando el mínimo facturable en todo el flujo.',
        problem: 'Margen caía y había disputas cuando el peso real era bajo.',
        action: 'Peso padrón parametrizable y trazable en la misma ruta de cálculo para cotización y factura.',
        outcome: 'Margen protegido y menos disputas porque ambos módulos usan la misma regla.',
      },
      '02': {
        tag: 'FinOps',
        title: 'Conversión multi-moneda con criterio por periodo',
        summary: 'Alineé conversiones usando la tasa min/max según el escenario.',
        problem: 'Montos no-CLP generaban diferencias entre cotización, operación e invoicing.',
        action: 'Función de conversión reutilizable con política de tasa (mínima o máxima del periodo) y trazabilidad.',
        outcome: 'Flujos financieros consistentes y menos reprocesos de conciliación.',
      },
      '03': {
        tag: 'Riesgo operativo',
        title: 'Guardrails contra datos inválidos',
        summary: 'Bloqueé entradas erróneas antes de afectar el ERP.',
        problem: 'Entraban guías duplicadas y formatos incorrectos que provocaban reprocesos.',
        action: 'Validaciones en la entrada con mensajes claros y logs para soporte.',
        outcome: 'Menos reprocesos y menor riesgo operativo/financiero.',
      },
      '04': {
        tag: 'Comercial',
        title: 'Maestro de tarifas de rutas',
        summary: 'Estandaricé pricing por ruta y evité reingresos manuales.',
        problem: 'Cotizaciones lentas y variables por reingresar km/valores en cada ocasión.',
        action: 'Catálogo de tarifas consultado por cotización; autocompleta y muestra versión usada.',
        outcome: 'Cotizaciones más rápidas y consistentes por ruta.',
      },
      '05': {
        tag: 'Mantenimiento',
        title: 'Preventivos y OT con costos/partes',
        summary: 'Participé en integrar mantenimiento en el ERP existente.',
        problem: 'Preventivos manuales y costos/partes sin trazabilidad unificada.',
        action: 'Triggers de preventivos, flujo de OT y captura de costos/partes con flags por piloto.',
        outcome: 'Mejor planificación y trazabilidad de órdenes y costos.',
      },
    },
    labels: {
      problem: 'Problema',
      action: 'Acción',
      outcome: 'Resultado',
      details: 'Detalles de ingeniería',
      openMd: 'Leer caso',
    },
    whereHelp: ['Mantenimiento', 'Gestión de activos', 'Confiabilidad operativa', 'Control digital de procesos', 'Pricing y FX (apoyo)'],
    fullView: {
      back: '← Todos los casos',
      breadcrumb: 'Casos de estudio',
      toc: 'Tabla de contenidos',
    },
    detailSections: {
      decisions: 'Decisiones y tradeoffs',
      validation: 'Validación y QA',
      rollout: 'Rollout',
      risk: 'Calidad y gestión de riesgo',
      collaboration: 'Colaboración',
    },
    architecture: {
      breadcrumbHome: 'Inicio',
      breadcrumbCurrent: 'Playbook de arquitectura',
      title: 'Cómo diseño cambios seguros en ERPs en vivo.',
      lead: 'Principios y patrones que aplico para mantener datos trazables, releases seguras y equipos predecibles.',
      cards: [
        {
          title: 'Principios de la capa de datos',
          bullets: [
            'Auditoría primero: trazas de creación/actualización/borrado en cada registro.',
            'Soft-delete por defecto para preservar historial y recuperación.',
            'Validaciones deterministas para mantener consistencia entre flujos.',
          ],
          tags: ['Auditoría', 'Soft delete', 'Trazabilidad'],
        },
        {
          title: 'Patrón de repositorios',
          bullets: [
            'Un único punto de acceso a datos; nada de Model.objects directos.',
            'Comportamientos CRUD compartidos para ser DRY y testeables.',
            'Filtros de seguridad automáticos (ej. excluir soft-deleted) incorporados.',
          ],
          tags: ['Entrada única', 'DRY', 'Seguridad'],
        },
        {
          title: 'Filosofía modular',
          bullets: [
            'Estructura predecible para que los equipos se onboardeen rápido.',
            'Separación de responsabilidades por feature y rol.',
            'Componentes componibles reutilizados en varios flujos.',
          ],
          tags: ['Predecible', 'Onboarding', 'Mantenible'],
        },
        {
          title: 'Gestión de riesgo en releases',
          bullets: [
            'Feature flags, canarios y planes de rollback como estándar.',
            'Gates de QA con datos semilla y escenarios dorados.',
            'Validaciones pre-flight y mensajes de error claros.',
          ],
          tags: ['Gates QA', 'Flags', 'Rollback'],
        },
      ],
      enablesTitle: 'Qué habilita',
      enables: [
        'Entrega predecible en contextos de ERP en vivo.',
        'Menos incidentes gracias a guardrails y trazabilidad.',
        'QA más veloz y despliegues más seguros con patrones repetibles.',
      ],
      ctaCases: 'Ver casos de estudio',
      ctaContact: 'Agenda conversación técnica',
    },
  },
};

const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = (urlLang === 'en' || urlLang === 'es') ? urlLang : (localStorage.getItem('lang') || 'en');
document.documentElement.setAttribute('lang', currentLang);

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.setAttribute('lang', lang);
  const params = new URLSearchParams(window.location.search);
  params.set('lang', lang);
  const newUrl = `${window.location.pathname}?${params.toString()}${window.location.hash || ''}`;
  window.history.replaceState({}, '', newUrl);
  renderContent();
  handleRoute();
}

const caseLinks = {
  en: {
    '01': 'portfolio/en/01-standard-weight.md',
    '02': 'portfolio/en/02-multi-currency-fx.md',
    '03': 'portfolio/en/03-operational-guardrails.md',
    '04': 'portfolio/en/04-route-tariff-master.md',
    '05': 'portfolio/en/05-maintenance-module.md',
  },
  es: {
    '01': 'portfolio/es/01-peso-padron.md',
    '02': 'portfolio/es/02-multi-moneda-fx.md',
    '03': 'portfolio/es/03-guardrails-operativos.md',
    '04': 'portfolio/es/04-tarifario-por-tramo.md',
    '05': 'portfolio/es/05-modulo-mantenimiento.md',
  },
};

const casesMeta = {
  '01': { slug: '01-standard-weight' },
  '02': { slug: '02-multi-currency-fx' },
  '03': { slug: '03-operational-guardrails' },
  '04': { slug: '04-route-tariff-master' },
  '05': { slug: '05-maintenance-module' },
};

function getCaseUrl(caseId) {
  return caseLinks[currentLang]?.[caseId] || caseLinks.en[caseId];
}

const slugToId = Object.fromEntries(Object.entries(casesMeta).map(([id, meta]) => [meta.slug, id]));

const grid = document.getElementById('case-grid');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const archModal = document.getElementById('archModal');
const archClose = document.getElementById('arch-close');
let modalMode = 'summary';
const mainContent = document.getElementById('main-content');
const caseView = document.getElementById('case-view');
const heroEyebrow = document.getElementById('hero-eyebrow');
const heroHeadline = document.getElementById('hero-headline');
const heroLead = document.getElementById('hero-lead');
const heroPositioning = document.getElementById('hero-positioning');
const trustChips = document.getElementById('trust-chips');
const ctaPrimary = document.getElementById('cta-primary');
const ctaSecondary = document.getElementById('cta-secondary');
const ctaTertiary = document.getElementById('cta-tertiary');
const statAreasLabel = document.getElementById('stat-areas-label');
const statAreasValue = document.getElementById('stat-areas-value');
const statHowLabel = document.getElementById('stat-how-label');
const statHowValue = document.getElementById('stat-how-value');
const statStackLabel = document.getElementById('stat-stack-label');
const statStackValue = document.getElementById('stat-stack-value');
const casesTitle = document.getElementById('cases-title');
const casesSubtitle = document.getElementById('cases-subtitle');
// architecture CTA now links to dedicated page; no JS interception needed
const ctaTitle = document.getElementById('cta-title');
const ctaCopy = document.getElementById('cta-copy');
const ctaMail = document.getElementById('cta-mail');
const footerName = document.getElementById('footer-name');
const footerEmail = document.getElementById('footer-email');
const navLinks = document.querySelectorAll('.nav__links a');
const whereHelpChips = document.getElementById('where-help-chips');
const whereTitle = document.getElementById('where-title');
const whereCopy = document.getElementById('where-copy');
const howTitle = document.getElementById('how-title');
const howSubtitle = document.getElementById('how-subtitle');
const howSteps = [
  { title: document.getElementById('how-step1-title'), body: document.getElementById('how-step1-body') },
  { title: document.getElementById('how-step2-title'), body: document.getElementById('how-step2-body') },
  { title: document.getElementById('how-step3-title'), body: document.getElementById('how-step3-body') },
  { title: document.getElementById('how-step4-title'), body: document.getElementById('how-step4-body') },
  { title: document.getElementById('how-step5-title'), body: document.getElementById('how-step5-body') },
];

// Architecture page elements (rendered only if present)
const archBreadcrumbHome = document.getElementById('arch-breadcrumb-home');
const archBreadcrumbCurrent = document.getElementById('arch-breadcrumb-current');
const archTitle = document.getElementById('arch-title');
const archLead = document.getElementById('arch-lead');
const archCards = [
  {
    title: document.getElementById('arch-card1-title'),
    list: document.getElementById('arch-card1-list'),
    tags: document.getElementById('arch-card1-tags'),
  },
  {
    title: document.getElementById('arch-card2-title'),
    list: document.getElementById('arch-card2-list'),
    tags: document.getElementById('arch-card2-tags'),
  },
  {
    title: document.getElementById('arch-card3-title'),
    list: document.getElementById('arch-card3-list'),
    tags: document.getElementById('arch-card3-tags'),
  },
  {
    title: document.getElementById('arch-card4-title'),
    list: document.getElementById('arch-card4-list'),
    tags: document.getElementById('arch-card4-tags'),
  },
];
const archEnablesTitle = document.getElementById('arch-enables-title');
const archEnablesList = document.getElementById('arch-enables-list');
const archCtaCases = document.getElementById('arch-cta-cases');
const archCtaContact = document.getElementById('arch-cta-contact');

function applyLangToNavLinks() {
  if (!navLinks?.length) return;
  navLinks.forEach((link) => {
    const key = link.getAttribute('data-i18n');
    const path = link.getAttribute('href') || '';
    if (key && translations[currentLang]?.[key]) {
      link.textContent = translations[currentLang][key];
    }
    if (path.includes('#case-studies')) {
      link.href = `index.html?lang=${currentLang}#case-studies`;
    } else if (path.includes('#how')) {
      link.href = `index.html?lang=${currentLang}#how`;
    } else if (path.includes('#contact')) {
      link.href = `index.html?lang=${currentLang}#contact`;
    }
  });
}

function lockScroll(lock) {
  document.body.classList.toggle('no-scroll', lock);
}

function renderCases() {
  if (!grid) return;
  grid.innerHTML = '';
  const t = translations[currentLang];
  Object.entries(t.cases).forEach(([id, c]) => {
    const card = document.createElement('article');
    card.className = 'case';
    card.innerHTML = `
      <div class="case__tag">${c.tag}</div>
      <h3 class="case__title">${c.title}</h3>
      <p class="case__meta">${c.summary}</p>
      <ul class="case__list">
        <li><span class="case__label">${t.labels.problem}</span>${c.problem}</li>
        <li><span class="case__label">${t.labels.action}</span>${c.action}</li>
        <li><span class="case__label">${t.labels.outcome}</span>${c.outcome}</li>
      </ul>
      <div class="case__actions">
        <button class="btn btn--secondary" data-id="${id}" data-action="details">${t.labels.details}</button>
        <button class="btn btn--ghost" data-id="${id}" data-action="markdown">${t.labels.openMd}</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

const engineeringDetails = {
  '01': {
    decisions: [
      'Applied a standard (minimum billable) weight when real weight fell below the profitability threshold in the shared calculation path.',
      'Kept quote and invoice using the same function and surfaced which weight was applied to the user.',
    ],
    validation: [
      'QA matrices around the threshold and rounding cases with seed data.',
      'Compared expected vs. resulting weights before enabling.',
    ],
    rollout: [
      'Feature-flagged release and gradual enablement with fast rollback.',
    ],
    risk: [
      'Audit logs of inputs/outputs and the applied weight to reduce disputes.',
      'User messaging clarifying the rule when it triggers.',
    ],
    collaboration: [
      'Coordinated with QA and ops/support to align messages and acceptance.',
    ],
  },
  '02': {
    decisions: [
      'Added a conversion layer that picks min or max rate per period based on scenario and keeps precision consistent.',
      'Stored original amount, currency, applied rate, and CLP result for traceability.',
    ],
    validation: [
      'Scenario tests for min/max selection and rounding edges in QA.',
      'Checked rate freshness before promoting changes.',
    ],
    rollout: [
      'Feature flag with rollback to previous conversion logic if deviations appeared.',
    ],
    risk: [
      'Messaging and logs showing which policy (min/max) was applied.',
    ],
    collaboration: [
      'Worked with QA to validate rates and with finance/ops on when to apply each policy.',
    ],
  },
  '03': {
    decisions: [
      'Inserted guardrails at data entry: duplicate guide detection, decimal limits, and format checks before persisting.',
      'Blocked invalid transactions and returned standardized error messages.',
    ],
    validation: [
      'Tested duplicated and malformed inputs plus no-regression cases in QA.',
    ],
    rollout: [
      'Monitored error noise after release and kept ability to revert to permissive mode temporarily.',
    ],
    risk: [
      'Validation logs for audit/support and reduced financial inconsistency risk.',
    ],
    collaboration: [
      'Aligned with operations/support on messages and thresholds; QA validated with anonymized samples.',
    ],
  },
  '04': {
    decisions: [
      'Created a reusable route tariff master (km, base value, adjustments) referenced by quoting.',
      'Adjusted calculation logic to pull from the master and display applied tariff/version.',
    ],
    validation: [
      'Regression tests comparing manual vs. master-driven calculations with seeded routes.',
    ],
    rollout: [
      'Feature flag by user segments with rollback to manual entry if deviations appeared.',
    ],
    risk: [
      'Kept historical tariffs intact while introducing the master.',
    ],
    collaboration: [
      'QA review with frequent routes; coordinated with quoting users to keep UX minimal.',
    ],
  },
  '05': {
    decisions: [
      'Helped define entities/flows for assets, preventive plans, work orders, parts, and costs.',
      'Enabled preventive triggers (time/usage) and a basic OT lifecycle with validations.',
    ],
    validation: [
      'QA runs of OT flows (create, assign, close) and scheduled generation without duplicates using seed data.',
    ],
    rollout: [
      'Feature-flagged pilots before broader enablement; fast rollback path.',
    ],
    risk: [
      'Fields for costs/parts to keep consistency with preventive plans and audit changes.',
    ],
    collaboration: [
      'Worked with QA and pilot groups to iterate on validations and messaging.',
    ],
  },
};

function list(items) {
  return `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
}

function openEngineeringModal(caseId) {
  const t = translations[currentLang];
  const item = t.cases[caseId];
  const detail = engineeringDetails[caseId];
  if (!item || !detail || !modal || !modalBody) return;
  modal.classList.remove('md-modal');
  modalMode = 'engineering';
  modalBody.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.summary}</p>
    <div class="md-section">
      <div class="md-section__title">${t.detailSections.decisions}</div>
      ${list(detail.decisions)}
    </div>
    <div class="md-section">
      <div class="md-section__title">${t.detailSections.validation}</div>
      ${list(detail.validation)}
    </div>
    <div class="md-section">
      <div class="md-section__title">${t.detailSections.rollout}</div>
      ${list(detail.rollout)}
    </div>
    <div class="md-section">
      <div class="md-section__title">${t.detailSections.risk}</div>
      ${list(detail.risk)}
    </div>
    <div class="md-section">
      <div class="md-section__title">${t.detailSections.collaboration}</div>
      ${list(detail.collaboration)}
    </div>
    <div style="display:flex; gap:10px; margin-top:12px; flex-wrap:wrap;">
      <button class="btn btn--primary" data-id="${caseId}" data-action="markdown">${t.modal.openMd}</button>
    </div>
  `;
  modal.classList.add('modal--open');
  modal.setAttribute('aria-hidden', 'false');
  lockScroll(true);
}

const mdIcons = {
  context: '🎯',
  problem: '⚠️',
  constraints: '🛡️',
  approach: '🧭',
  'what i delivered': '📦',
  'what i built': '📦',
  'quality & risk management': '✅',
  'quality & safety': '✅',
  outcome: '🏁',
  'skills demonstrated': '💡',
};

function sanitizeMarkdown(md) {
  const noImages = md.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
  return noImages
    .split(/\r?\n/)
    .filter((line) => !line.toLowerCase().includes('image/'))
    .join('\n');
}

function parseMarkdownSections(md) {
  const lines = sanitizeMarkdown(md).split(/\r?\n/);
  const sections = [];
  let current = null;
  const headingRegex = /^\*\*(.+?)\*\*/;
  lines.forEach((line) => {
    const headingMatch = line.match(headingRegex);
    if (headingMatch) {
      if (current) sections.push(current);
      current = { title: headingMatch[1].trim(), body: [] };
    } else if (current) {
      current.body.push(line);
    }
  });
  if (current) sections.push(current);
  return sections.filter((s) => s.title);
}

function sectionIcon(title) {
  const key = title.toLowerCase();
  const found = Object.keys(mdIcons).find((k) => key.includes(k));
  return found ? mdIcons[found] : '•';
}

function renderSectionBody(bodyLines) {
  const trimmed = bodyLines.join('\n').trim();
  if (!trimmed) return '';
  const bullets = trimmed.split(/\n-/).filter((b, idx) => idx === 0 ? b.trim() : true);
  if (trimmed.startsWith('-')) {
    const items = trimmed
      .split(/\n-/)
      .map((i) => i.trim())
      .filter(Boolean)
      .map((i) => i.replace(/^-\s*/, ''));
    return `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  }
  return `<p>${trimmed.replace(/\n\n+/g, '</p><p>')}</p>`;
}

async function openMarkdownStyled(caseId) {
  const url = getCaseUrl(caseId);
  const t = translations[currentLang];
  if (!url || !modal || !modalBody) {
    window.open(url, '_blank');
    return;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('fetch failed');
    const md = await res.text();
    const sections = parseMarkdownSections(md);
    modalMode = 'markdown';
    modalBody.innerHTML = `
      <div class="md-body">
        <div>
          <h2 class="md-hero-title">${t.cases[caseId]?.title || ''}</h2>
          <p class="md-hero-sub">${t.cases[caseId]?.summary || ''}</p>
        </div>
        ${sections
          .map(
            (s) => `
            <div class="md-section">
              <div class="md-section__title"><span class="md-section__icon">${sectionIcon(s.title)}</span>${s.title}</div>
              ${renderSectionBody(s.body)}
            </div>
          `
          )
          .join('\n')}
      </div>
    `;
    modal.classList.add('md-modal');
    modal.classList.add('modal--open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll(true);
  } catch (e) {
    window.open(url, '_blank');
  }
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('modal--open');
  modal.setAttribute('aria-hidden', 'true');
  lockScroll(false);
}

function openArchModal() {
  if (!archModal) return;
  archModal.setAttribute('aria-hidden', 'false');
  lockScroll(true);
}

function closeArchModal() {
  if (!archModal) return;
  archModal.setAttribute('aria-hidden', 'true');
  lockScroll(false);
}

function handleGridClick(e) {
  const btn = e.target.closest('button[data-id]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');
  const id = btn.getAttribute('data-id');
  if (action === 'markdown') {
    const meta = casesMeta[id];
    if (meta) {
      window.location.hash = `#/case/${meta.slug}`;
    }
    return;
  }
  openEngineeringModal(id);
}

renderCases();

grid?.addEventListener('click', handleGridClick);
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
archClose?.addEventListener('click', closeArchModal);
archModal?.addEventListener('click', (e) => {
  if (e.target.dataset.close === 'arch') closeArchModal();
});
modalBody?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
  const action = btn.getAttribute('data-action');
  if (action === 'markdown') {
    const meta = casesMeta[id];
    if (meta) {
      window.location.hash = `#/case/${meta.slug}`;
      closeModal();
    }
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeArchModal();
  }
});

function renderHero() {
  const t = translations[currentLang];
  if (heroEyebrow) heroEyebrow.textContent = t.hero.eyebrow;
  if (heroHeadline) heroHeadline.textContent = t.hero.headline;
  if (heroLead) heroLead.textContent = t.hero.lead;
  if (heroPositioning) heroPositioning.textContent = t.hero.positioning;
  if (trustChips) {
    trustChips.innerHTML = t.hero.trust.map((chip) => `<span class="trust__chip">${chip}</span>`).join('');
  }
  if (ctaPrimary) ctaPrimary.textContent = t.hero.ctaPrimary;
  if (ctaSecondary) ctaSecondary.textContent = t.hero.ctaSecondary;
  if (ctaTertiary) {
    ctaTertiary.textContent = t.hero.ctaTertiary;
    ctaTertiary.href = `architecture.html?lang=${currentLang}`;
  }
  if (statAreasLabel) statAreasLabel.textContent = t.stats.areasLabel;
  if (statAreasValue) statAreasValue.textContent = t.stats.areasValue;
  if (statHowLabel) statHowLabel.textContent = t.stats.howLabel;
  if (statHowValue) statHowValue.textContent = t.stats.howValue;
  if (statStackLabel) statStackLabel.textContent = t.stats.stackLabel;
  if (statStackValue) statStackValue.textContent = t.stats.stackValue;
  if (casesTitle) casesTitle.textContent = t.casesTitle;
  if (casesSubtitle) casesSubtitle.textContent = t.casesSubtitle;
  if (ctaTitle) ctaTitle.textContent = t.ctaBlock.title;
  if (ctaCopy) ctaCopy.textContent = t.ctaBlock.copy;
  if (ctaMail) ctaMail.textContent = t.ctaBlock.mail;
  if (footerName) footerName.textContent = t.footer?.name || 'Francisco Beltrán Toledo — Enterprise Systems Engineer';
  if (footerEmail) footerEmail.textContent = t.footer?.email || 'Email';
  if (langBtn) {
    langBtn.textContent = currentLang === 'en' ? 'EN' : 'ES';
    langBtn.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
  }
  applyLangToNavLinks();
  if (whereHelpChips) {
    whereHelpChips.innerHTML = t.whereHelp.map((chip) => `<span class="chip">${chip}</span>`).join('');
  }
  if (whereTitle) whereTitle.textContent = t.whereTitle;
  if (whereCopy) whereCopy.textContent = t.whereCopy;
}

function renderContent() {
  renderHero();
  renderCases();
  renderHow();
  renderArchitecturePage();
}

if (langBtn) {
  langBtn.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'es' : 'en';
    setLang(next);
  });
}

function localizeSectionTitle(title) {
  const map = {
    context: { en: 'Context', es: 'Contexto' },
    problem: { en: 'Problem', es: 'Problema' },
    constraints: { en: 'Constraints', es: 'Restricciones' },
    approach: { en: 'Approach', es: 'Enfoque' },
    'what i delivered': { en: 'What I delivered', es: 'Lo entregado' },
    'what i built': { en: 'What I built', es: 'Lo construido' },
    'quality & risk management': { en: 'Quality & Risk Management', es: 'Calidad y gestión de riesgo' },
    'quality & safety': { en: 'Quality & Safety', es: 'Calidad y seguridad' },
    outcome: { en: 'Outcome', es: 'Resultado' },
    'skills demonstrated': { en: 'Skills demonstrated', es: 'Habilidades demostradas' },
  };
  const key = title.toLowerCase();
  const found = Object.keys(map).find((k) => key.includes(k));
  if (found) return map[found][currentLang] || title;
  return title;
}

function renderFullCaseView(caseId) {
  const meta = casesMeta[caseId];
  const t = translations[currentLang];
  if (!meta || !caseView || !mainContent) return;
  mainContent.classList.add('hidden');
  caseView.classList.remove('hidden');
  caseView.innerHTML = '<div class="case-view__card">Loading...</div>';
  fetch(getCaseUrl(caseId))
    .then((res) => res.text())
    .then((md) => {
      const sections = parseMarkdownSections(md);
      const sectionHtml = sections
        .map((s, idx) => {
          const id = `section-${meta.slug}-${idx}`;
          const displayTitle = localizeSectionTitle(s.title);
          return `
            <div class="case-view__card" id="${id}">
              <h3><span class="md-section__icon">${sectionIcon(s.title)}</span>${displayTitle}</h3>
              ${renderSectionBody(s.body)}
            </div>
          `;
        })
        .join('');

      const toc = sections
        .map((s, idx) => {
          const id = `section-${meta.slug}-${idx}`;
          const displayTitle = localizeSectionTitle(s.title);
          return `<li><a href="#" data-target="${id}">${displayTitle}</a></li>`;
        })
        .join('');

      const heroLine = translations[currentLang].cases[caseId]?.outcome || '';

      caseView.innerHTML = `
        <div class="case-view__topbar">
          <a href="#" class="case-view__back" data-action="back">${t.fullView.back}</a>
        </div>
        <div class="case-view__breadcrumb">${t.fullView.breadcrumb} / ${translations[currentLang].cases[caseId]?.title || ''}</div>
        <h1 class="case-view__title">${translations[currentLang].cases[caseId]?.title || ''}</h1>
        <p class="case-view__hero">${heroLine}</p>
        <div class="case-view__layout">
          <div class="case-view__content">${sectionHtml}</div>
          <aside class="case-view__toc">
            <div class="case-view__toc-title">${t.fullView.toc}</div>
            <ul>${toc}</ul>
          </aside>
        </div>
      `;

      caseView.querySelector('[data-action="back"]')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '';
      });

      caseView.querySelectorAll('.case-view__toc a').forEach((a) => {
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          const targetId = a.getAttribute('data-target');
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    })
    .catch(() => {
      caseView.innerHTML = `<div class="case-view__card"><a href="${getCaseUrl(caseId)}" target="_blank" rel="noopener">Open case</a></div>`;
    });
}

function exitCaseView() {
  if (!caseView || !mainContent) return;
  caseView.classList.add('hidden');
  mainContent.classList.remove('hidden');
}

function handleRoute() {
  const hash = window.location.hash || '';
  const match = hash.match(/^#\/case\/(.+)$/);
  if (match) {
    const slug = match[1];
    const id = slugToId[slug];
    if (id) {
      renderFullCaseView(id);
      return;
    }
  }
  exitCaseView();
}

function renderHow() {
  const t = translations[currentLang].how;
  if (howTitle) howTitle.textContent = t.title;
  if (howSubtitle) howSubtitle.textContent = t.subtitle;
  t.steps.forEach((step, idx) => {
    const ref = howSteps[idx];
    if (!ref) return;
    if (ref.title) ref.title.textContent = step.title;
    if (ref.body) ref.body.textContent = step.body;
  });
}

function renderArchitecturePage() {
  const t = translations[currentLang]?.architecture;
  if (!t) return;
  if (archBreadcrumbHome) {
    archBreadcrumbHome.textContent = t.breadcrumbHome;
    archBreadcrumbHome.href = `index.html?lang=${currentLang}`;
  }
  if (archBreadcrumbCurrent) archBreadcrumbCurrent.textContent = t.breadcrumbCurrent;
  if (archTitle) archTitle.textContent = t.title;
  if (archLead) archLead.textContent = t.lead;

  if (archCards?.length && t.cards?.length) {
    archCards.forEach((cardEl, idx) => {
      const cardData = t.cards[idx];
      if (!cardData || !cardEl) return;
      if (cardEl.title) cardEl.title.textContent = cardData.title;
      if (cardEl.list) {
        cardEl.list.innerHTML = cardData.bullets.map((b) => `<li>${b}</li>`).join('');
      }
      if (cardEl.tags) {
        cardEl.tags.innerHTML = cardData.tags.map((tag) => `<span class="arch-tag">${tag}</span>`).join('');
      }
    });
  }

  if (archEnablesTitle) archEnablesTitle.textContent = t.enablesTitle;
  if (archEnablesList && t.enables) {
    archEnablesList.innerHTML = t.enables.map((item) => `<li>${item}</li>`).join('');
  }
  if (archCtaCases) {
    archCtaCases.textContent = t.ctaCases;
    archCtaCases.href = `index.html?lang=${currentLang}#case-studies`;
  }
  if (archCtaContact) archCtaContact.textContent = t.ctaContact;
}

// initial render
renderContent();
handleRoute();
window.addEventListener('hashchange', handleRoute);
