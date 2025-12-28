
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const translations = {
  es: {
    nav: {
      methodology: "Ecosistema",
      team: "Los Arquitectos",
      cta: "Disponibilidad"
    },
    hero: {
      tag: "SOLO PARA OFERTAS HIGH-TICKET ($500+ USD)",
      title: "Deje de Perseguir Leads,",
      titleItalic: "Comande su Mercado",
      description: "No construimos embudos frágiles; instalamos infraestructuras de crecimiento. Alfha Centauri fusiona Autoridad, Tráfico de Élite e Inteligencia de Datos para escalar su facturación con precisión quirúrgica.",
      btnPrimary: "Agendar Auditoría de Crecimiento",
      trust: "STACK TECNOLÓGICO DE ÉLITE"
    },
    hiring: {
      tag: "TU PRÓXIMO ACTIVO ESTRATÉGICO",
      title: "Lo que realmente está integrando hoy",
      desc: "Usted no contrata una agencia; instala un departamento senior de adquisición que asume la responsabilidad técnica de su facturación.",
      items: [
        { t: "Célula de Ejecución Senior", d: "Expertos que han escalado marcas globales operando bajo protocolos de ingeniería real.", icon: "groups_3" },
        { t: "Infraestructura de Adquisición", d: "Sistemas optimizados para el nuevo algoritmo de IA y captación de alto patrimonio.", icon: "settings_input_component" },
        { t: "Blindaje de Rentabilidad", d: "Monitoreo constante del ROI para asegurar que cada dólar sea un soldado captando más capital.", icon: "security" }
      ]
    },
    valueStack: {
      tag: "USTED VA A RECIBIR TODO ESTO",
      title: "Su Infraestructura de",
      titleItalic: "Élite",
      desc: "Al integrar Alfha Centauri, usted adquiere una maquinaria de activos diseñada para el dominio absoluto de su mercado.",
      items: [
        { t: "Ecosistema Web de Alta Conversión", d: "Una plataforma diseñada para comunicar sus servicios con autoridad y convertir visitas en clientes de alto valor.", icon: "web" },
        { t: "Director Senior de Meta Ads", d: "Gestión experta de su administrador de anuncios para inyectar tráfico cualificado sin desperdiciar capital.", icon: "ads_click" },
        { t: "Estrategia de Marca (300k+ Expertise)", d: "Acceso a los secretos de escalado de una autoridad con más de 300,000 seguidores para elevar su estatus.", icon: "star" },
        { t: "Inteligencia & Análisis de Datos", d: "Expertos analizando cada métrica para que sus decisiones se basen en información real, no en suposiciones.", icon: "query_stats" },
        { t: "Dominio de IA para Servicios", d: "Implementación de herramientas de IA de última generación para obtener una ventaja competitiva masiva y escalable.", icon: "psychology" }
      ],
      summary: "Esto es Alfha Centauri: un grupo de profesionales comprometidos en implementar su propio departamento de marketing, trabajando codo a codo con usted para garantizar un flujo constante de personas listas para contratar sus servicios vía WhatsApp."
    },
    comparison: {
      title: "La Evolución del",
      titleItalic: "Dominio",
      oldWay: "Embudos Tradicionales (Frágiles)",
      newWay: "Ecosistema Alfha (Resiliente)",
      items: [
        { old: "Tráfico frío que no confía", new: "Autoridad que pre-vende por ti" },
        { old: "Fugas de leads en seguimientos lentos", new: "Protocolo WhatsApp de alta velocidad" },
        { old: "Decisiones basadas en la intuición", new: "Inteligencia de Datos en tiempo real" }
      ]
    },
    pillars: {
      sectionTitle: "Protocolos de Ingeniería",
      sectionDesc: "Diseñados para convertir su marca en la única opción lógica de su nicho.",
      leaderPrefix: "Líder de Protocolo:",
      f1: { phase: "01. AUTORIDAD", title: "Marca de Alto Impacto", leader: "Edith López", desc: "Creamos la narrativa y el posicionamiento que elimina la competencia por precio de forma inmediata." },
      f2: { phase: "02. CAPTACIÓN", title: "Tráfico Algorítmico", leader: "Jhalkar López", desc: "Inyectamos prospectos cualificados mediante ingeniería de anuncios en plataformas de alta intención." },
      f3: { phase: "03. INTELIGENCIA", title: "Optimización de Capital", leader: "Wendy O.", desc: "Transformamos datos en decisiones tácticas para maximizar el margen de beneficio neto." }
    },
    symbiosis: {
      title: "¿Por qué este sistema es",
      titleItalic: "inevitable",
      desc: "La simbiosis es la clave. Si falta una sola pieza, su negocio está dejando dinero sobre la mesa. Juntos, crean un bucle de crecimiento que se auto-alimenta.",
      p1: { prob: "Publicidad sin Marca", sol: "Es quemar capital. La autoridad reduce drásticamente el costo de adquisición." },
      p2: { prob: "Marca sin Tráfico", sol: "Es un museo vacío. Escalamos su autoridad ante miles de ojos con poder adquisitivo." },
      p3: { prob: "Ecosistema sin Datos", sol: "Es conducir a ciegas. Optimizamos basándonos en comportamiento real, no en suposiciones." }
    },
    team: {
      tag: "LOS ARQUITECTOS",
      title: "Liderazgo Directo",
      objLabel: "Objetivo Principal",
      impactLabel: "Impacto en el Negocio",
      members: [
        {
          name: "Edith López",
          role: "Estratega de Marca & Posicionamiento",
          category: "AUTORIDAD",
          bio: "Especialista en transformar negocios invisibles en autoridades de mercado incuestionables.",
          objective: "Dominio de Percepción",
          impact: "Eliminación de Competencia"
        },
        {
          name: "Jhalkar López",
          role: "Director de Adquisición & Tráfico",
          category: "CAPTACIÓN",
          bio: "Ingeniero de ecosistemas de ventas. Diseña la maquinaria de captación que nunca se detiene.",
          objective: "Escalabilidad Agresiva",
          impact: "Flujo de Leads Premium"
        },
        {
          name: "Wendy O.",
          role: "Analista de Inteligencia & Datos",
          category: "INTELIGENCIA",
          bio: "El cerebro analítico. Asegura que cada dólar invertido retorne con su máxima eficiencia.",
          objective: "Blindaje del ROI",
          impact: "Rentabilidad Máxima"
        }
      ]
    },
    whatsapp: {
      tag: "PROTOCOLO DE CIERRE",
      title: "Conversión de Alta",
      titleItalic: "Fricción Cero",
      desc: "Llevamos al prospecto cualificado al terreno de WhatsApp, donde la cercanía y el protocolo correcto permiten concretar acuerdos con una velocidad que los CRM tradicionales no pueden igualar.",
      status_val: "Ticket Mínimo",
      status_out: "Resultado",
      status_meth: "Canal",
      status_val_v: "$500+ USD",
      status_out_v: "High-Ticket",
      status_meth_v: "WhatsApp Direct",
      steps: [
        { t: "Impacto GEO", d: "Aparecemos donde sus clientes buscan soluciones reales.", icon: "campaign" },
        { t: "Filtro Selectivo", d: "Solo los que pueden y quieren pagar llegan al chat.", icon: "filter_alt" },
        { t: "Guion Maestro", d: "Conversaciones diseñadas para elevar el valor percibido.", icon: "forum" },
        { t: "Cierre & Onboarding", d: "Eficiencia pura desde el primer mensaje hasta el pago.", icon: "verified" }
      ],
      phone: {
        status: "En línea ahora",
        label: "Interés Cualificado",
        today: "Hoy",
        m1: "He visto su ecosistema. ¿Es aplicable a mi oferta de consultoría?",
        m2: "Hola. Basado en tu ticket, eres el perfil ideal. ¿Buscas predecibilidad en tus reuniones?",
        m3: "Exacto. Tengo la oferta pero el flujo actual es inestable.",
        m4: "Protocolo Activado. Agenda tu Auditoría Técnica aquí. ¡Vamos a escalar!",
        sent: "ENTREGADO"
      }
    },
    guarantee: {
      tag: "COMPROMISO DE RENDIMIENTO",
      title: "Sin Resultados Realistas,",
      titleItalic: "No Hay Factura",
      desc: "Confiamos tanto en nuestra ingeniería que si no logramos los hitos de cualificación pactados en 30 días, trabajamos sin costo hasta cumplirlos. Su éxito es nuestro único KPI.",
      label: "Empresas Escaladas 2024",
      risk: "RIESGO MITIGADO",
      calls: "Prospectos Garantizados"
    },
    cta: {
      title: "¿Está su infraestructura lista para un crecimiento exponencial?",
      desc: "La Auditoría es exclusiva para negocios que exigen resultados predecibles y autoridad de mercado real.",
      btn1: "Solicitar Auditoría de Crecimiento",
      limit: "Solo 2 plazas disponibles para implementación este mes."
    },
    footer: {
      desc: "Alfha Centauri: Ingeniería de crecimiento para negocios que no aceptan la mediocridad.",
      copy: "© 2024 Alfha Centauri. Todos los derechos reservados.",
      legal: {
        privacy: "Privacidad",
        terms: "Términos",
        disclaimer: "Los resultados no son garantizados y dependen de la calidad de su oferta. Independiente de Meta y Google.",
        google: "Alfha Centauri no está afiliada a Meta Inc. ni Google LLC."
      }
    }
  },
  en: {
    nav: {
      methodology: "Ecosystem",
      team: "Architects",
      cta: "Availability"
    },
    hero: {
      tag: "EXCLUSIVELY FOR HIGH-TICKET OFFERS ($500+ USD)",
      title: "Stop Chasing Leads,",
      titleItalic: "Command Your Market",
      description: "We don't build fragile funnels; we install growth infrastructures. Alfha Centauri merges Authority, Elite Traffic, and Data Intelligence to scale your revenue with surgical precision.",
      btnPrimary: "Schedule Growth Audit",
      trust: "ELITE TECH STACK"
    },
    hiring: {
      tag: "YOUR NEXT STRATEGIC ASSET",
      title: "What you are actually integrating today",
      desc: "You don't hire an agency; you install a senior acquisition department that takes technical responsibility for your revenue.",
      items: [
        { t: "Senior Execution Cell", d: "Experts who have scaled global brands operating under real engineering protocols.", icon: "groups_3" },
        { t: "Acquisition Infrastructure", d: "Systems optimized for the new AI algorithm and high-net-worth acquisition.", icon: "settings_input_component" },
        { t: "Profitability Shielding", d: "Constant ROI monitoring to ensure every dollar is a soldier capturing more capital.", icon: "security" }
      ]
    },
    valueStack: {
      tag: "YOU WILL RECEIVE ALL THIS",
      title: "Your Elite",
      titleItalic: "Infrastructure",
      desc: "By integrating Alfha Centauri, you acquire a machinery of assets designed for absolute market dominance.",
      items: [
        { t: "High-Conversion Web Ecosystem", d: "A platform designed to communicate your services with authority and turn visitors into high-value clients.", icon: "web" },
        { t: "Senior Meta Ads Director", d: "Expert management of your ad manager to inject qualified traffic without wasting capital.", icon: "ads_click" },
        { t: "Brand Strategy (300k+ Expertise)", d: "Access to scaling secrets from an authority with over 300,000 followers to elevate your status.", icon: "star" },
        { t: "Intelligence & Data Analysis", d: "Experts analyzing every metric so your decisions are based on real information, not assumptions.", icon: "query_stats" },
        { t: "AI Mastery for Services", d: "Implementation of cutting-edge AI tools to gain a massive and scalable competitive advantage.", icon: "psychology" }
      ],
      summary: "This is Alfha Centauri: a group of professionals committed to implementing your own marketing department, working side-by-side with you to ensure a constant flow of people ready to hire your services via WhatsApp."
    },
    comparison: {
      title: "The Evolution of",
      titleItalic: "Dominance",
      oldWay: "Traditional Funnels (Fragile)",
      newWay: "Alfha Ecosystem (Resilient)",
      items: [
        { old: "Cold traffic that doesn't trust you", new: "Authority that pre-sells for you" },
        { old: "Leaking leads in slow follow-ups", new: "High-velocity WhatsApp Protocol" },
        { old: "Decisions based on intuition", new: "Real-time Data Intelligence" }
      ]
    },
    pillars: {
      sectionTitle: "Engineering Protocols",
      sectionDesc: "Designed to turn your brand into the only logical choice in your niche.",
      leaderPrefix: "Protocol Leader:",
      f1: { phase: "01. AUTHORITY", title: "High-Impact Brand", leader: "Edith Lopez", desc: "We create the narrative and positioning that immediately eliminates price competition." },
      f2: { phase: "02. ACQUISITION", title: "Algorithmic Traffic", leader: "Jhalkar Lopez", desc: "We inject qualified prospects through ad engineering on high-intent platforms." },
      f3: { phase: "03. INTELLIGENCE", title: "Capital Optimization", leader: "Wendy O.", desc: "We transform data into tactical decisions to maximize net profit margins." }
    },
    symbiosis: {
      title: "Why is this system",
      titleItalic: "inevitable",
      desc: "Symbiosis is the key. If one piece is missing, your business is leaving money on the table. Together, they create a self-feeding growth loop.",
      p1: { prob: "Ads without Brand", sol: "Burning capital. Authority drastically reduces acquisition costs." },
      p2: { prob: "Brand without Traffic", sol: "An empty museum. We scale your authority before thousands of qualified eyes." },
      p3: { prob: "Ecosystem without Data", sol: "Driving blind. We optimize based on real behavior, not assumptions." }
    },
    team: {
      tag: "THE ARCHITECTS",
      title: "Direct Leadership",
      objLabel: "Main Objective",
      impactLabel: "Business Impact",
      members: [
        {
          name: "Edith Lopez",
          role: "Brand & Positioning Strategist",
          category: "AUTHORITY",
          bio: "Specialist in transforming invisible businesses into unquestionable market authorities.",
          objective: "Perception Dominance",
          impact: "Competition Elimination"
        },
        {
          name: "Jhalkar Lopez",
          role: "Acquisition & Traffic Director",
          category: "ACQUISITION",
          bio: "Sales ecosystem engineer. Designs the acquisition machinery that never stops.",
          objective: "Aggressive Scalability",
          impact: "Premium Lead Flow"
        },
        {
          name: "Wendy O.",
          role: "Intelligence & Data Analyst",
          category: "INTELIGENCIA",
          bio: "The analytical brain. Ensures every dollar invested returns with maximum efficiency.",
          objective: "ROI Shielding",
          impact: "Maximum Profitability"
        }
      ]
    },
    whatsapp: {
      tag: "CLOSING PROTOCOL",
      title: "Zero-Friction",
      titleItalic: "Conversion",
      desc: "We bring qualified prospects to the WhatsApp terrain, where rapport and the right protocol allow for deal closing at speeds traditional CRMs can't match.",
      status_val: "Min Ticket",
      status_out: "Outcome",
      status_meth: "Channel",
      status_val_v: "$500+ USD",
      status_out_v: "High-Ticket",
      status_meth_v: "WhatsApp Direct",
      steps: [
        { t: "GEO Impact", d: "We appear where your clients search for real solutions.", icon: "campaign" },
        { t: "Selective Filter", d: "Only those who can and want to pay reach the chat.", icon: "filter_alt" },
        { t: "Master Script", d: "Conversations designed to elevate perceived value.", icon: "forum" },
        { t: "Closing & Onboarding", d: "Pure efficiency from the first message to payment.", icon: "verified" }
      ],
      phone: {
        status: "Online now",
        label: "Qualified Interest",
        today: "Today",
        m1: "I've seen your ecosystem. Is it applicable to my consulting offer?",
        m2: "Hi. Based on your ticket, you are the ideal profile. Are you looking for meeting predictability?",
        m3: "Exactly. I have the offer but current flow is unstable.",
        m4: "Protocol Activated. Schedule your Technical Audit here. Let's scale!",
        sent: "DELIVERED"
      }
    },
    guarantee: {
      tag: "PERFORMANCE COMMITMENT",
      title: "No Realistic Results,",
      titleItalic: "No Invoice",
      desc: "We are so confident in our engineering that if we don't achieve the agreed qualification milestones in 30 days, we work at no cost until we do. Your success is our only KPI.",
      label: "Scaled Companies 2024",
      risk: "MITIGATED RISK",
      calls: "Guaranteed Prospects"
    },
    cta: {
      title: "Is your infrastructure ready for exponential growth?",
      desc: "The Audit is exclusive to businesses that demand predictable results and real market authority.",
      btn1: "Request Growth Audit",
      limit: "Only 2 spots available for implementation this month."
    },
    footer: {
      desc: "Alfha Centauri: Growth engineering for businesses that don't accept mediocrity.",
      copy: "© 2024 Alfha Centauri. All rights reserved.",
      legal: {
        privacy: "Privacy",
        terms: "Terms",
        disclaimer: "Results are not typical and depend on your offer quality. Independent of Meta and Google.",
        google: "Alfha Centauri is not affiliated with Meta Inc. or Google LLC."
      }
    }
  }
};

const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string) => {
    const keys = key.split('.');
    let value: any = translations[language];
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        return key;
      }
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

export { LanguageProvider };
