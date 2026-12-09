import {
  Calculator,
  TrendingUp,
  ShieldCheck,
  Scale,
  GraduationCap,
  Megaphone,
  type LucideIcon,
} from 'lucide-react';
import type { Language } from '../context/LanguageContext';

export interface ServiceLocaleContent {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface ServiceItem {
  id: string;
  icon: LucideIcon;
  translations: Record<Language, ServiceLocaleContent>;
}
export const servicesData: ServiceItem[] = [
  {
    id: 'comptabilite',
    icon: Calculator,
    translations: {
      fr: {
        title: 'Comptabilité',
        subtitle: 'Tenue, suivi et états financiers',
        description: 'Gestion comptable rigoureuse et conformité totale aux normes OHADA.',
        details: [
          'Tenue et surveillance de comptabilité',
          'Établissement des états financiers annuels (DSF)',
          'Élaboration de budgets et tableaux de bord',
          'Assistance et suivi comptable régulier',
        ],
      },
      en: {
        title: 'Accounting',
        subtitle: 'Bookkeeping, monitoring & financial statements',
        description: 'Rigorous accounting management and full compliance with OHADA standards.',
        details: [
          'Bookkeeping and accounting supervision',
          'Preparation of annual financial statements (DSF)',
          'Budget planning and management dashboards',
          'Ongoing accounting support and follow-up',
        ],
      },
    },
  },
  {
    id: 'fiscalite',
    icon: TrendingUp,
    translations: {
      fr: {
        title: 'Fiscalité',
        subtitle: 'Déclarations, optimisation et conseil',
        description: 'Sécurisation de vos opérations et optimisation de votre charge fiscale.',
        details: [
          'Établissement et dépôt des déclarations fiscales',
          'Optimisation fiscale légale et planification',
          'Assistance lors de contrôles fiscaux',
          'Audit fiscal et conseil continu',
        ],
      },
      en: {
        title: 'Taxation',
        subtitle: 'Filings, optimization & advisory',
        description: 'Securing your operations and lawfully optimizing your tax burden.',
        details: [
          'Preparation and filing of tax returns',
          'Legal tax optimization and planning',
          'Support during tax audits and inspections',
          'Tax review and ongoing advisory',
        ],
      },
    },
  },
  {
    id: 'audit',
    icon: ShieldCheck,
    translations: {
      fr: {
        title: 'Audit',
        subtitle: 'Contrôle, diagnostic et sécurisation',
        description: 'Évaluation indépendante et diagnostic pour sécuriser vos processus.',
        details: [
          'Audit comptable et financier',
          'Audit opérationnel et des processus internes',
          'Diagnostic des risques d’entreprise',
          'Recommandations de contrôle interne',
        ],
      },
      en: {
        title: 'Audit',
        subtitle: 'Inspection, diagnostics & risk protection',
        description: 'Independent assessment and diagnostics to secure your business processes.',
        details: [
          'Financial and accounting audits',
          'Operational and internal process audits',
          'Enterprise risk diagnostics',
          'Internal control recommendations',
        ],
      },
    },
  },
  {
    id: 'droit',
    icon: Scale,
    translations: {
      fr: {
        title: 'Droit',
        subtitle: 'Conseil juridique et accompagnement',
        description: 'Sécurité juridique pour vos contrats, statuts et litiges d’affaires.',
        details: [
          'Conseil en droit des affaires et droit social',
          'Rédaction et révision de contrats commerciaux',
          'Création, restructuration et modification de sociétés',
          'Accompagnement juridique sur mesure',
        ],
      },
      en: {
        title: 'Legal',
        subtitle: 'Legal counsel & corporate guidance',
        description: 'Legal protection for your commercial contracts, corporate bylaws, and operations.',
        details: [
          'Business and labor law advisory',
          'Drafting and reviewing commercial contracts',
          'Company incorporation, restructuring & amendments',
          'Tailored legal support',
        ],
      },
    },
  },
  {
    id: 'formation',
    icon: GraduationCap,
    translations: {
      fr: {
        title: 'Formation',
        subtitle: 'Renforcement des capacités professionnelles',
        description: 'Développement des compétences de vos équipes financières et managériales.',
        details: [
          'Formation continue en comptabilité et fiscalité',
          'Ateliers pratiques sur les nouveautés de la Loi de Finances',
          'Renforcement des capacités de gestion des PME',
          'Programmes de formation personnalisés intra-entreprise',
        ],
      },
      en: {
        title: 'Training',
        subtitle: 'Professional capacity building',
        description: 'Upskilling your finance, management, and operational teams.',
        details: [
          'Continuing training in accounting and taxation',
          'Practical workshops on Finance Act updates',
          'SME management capacity building',
          'Custom in-house training programs',
        ],
      },
    },
  },
  {
    id: 'marketing',
    icon: Megaphone,
    translations: {
      fr: {
        title: 'Marketing',
        subtitle: 'Stratégie et développement commercial',
        description: 'Accélération de votre croissance et structuration de votre offre commerciale.',
        details: [
          'Études de marché et positionnement stratégique',
          'Élaboration de plans marketing et commerciaux',
          'Stratégie digitale et développement de marque',
          'Optimisation des forces de vente',
        ],
      },
      en: {
        title: 'Marketing',
        subtitle: 'Strategy & commercial growth',
        description: 'Accelerating business growth and structuring your commercial strategy.',
        details: [
          'Market research and strategic positioning',
          'Marketing and sales plan development',
          'Digital strategy and brand development',
          'Sales force optimization',
        ],
      },
    },
  },
];