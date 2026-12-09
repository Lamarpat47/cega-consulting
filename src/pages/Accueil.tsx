import {
  ArrowRight,
  Mail,
  Calculator,
  FileSpreadsheet,
  SearchCheck,
  Scale,
  Megaphone,
  Handshake,
  Building2,
  Globe,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import heroTeamImg from '../assets/cega2.jpeg';

interface AccueilProps {
  setCurrentPage: (page: string) => void;
}

const accueilCopy = {
  fr: {
    heroTitle1: 'CENTRE DE GESTION AGRÉÉ',
    heroTitle2: 'CONSULTING',
    heroSubtitle: 'Votre partenaire de confiance pour la performance et la conformité',
    primaryBtn: 'Nos Expertises',
    secondaryBtn: 'Nous Contacter',
    imageAlt: 'Équipe CEGA Consulting en réunion stratégique',
    servicesTitle: 'Nos Services',
    servicesSubtitle: 'Des solutions complètes pour accompagner votre entreprise au quotidien',
    services: [
      {
        title: 'Comptabilité',
        desc: 'Tenue de comptabilité, états financiers et reporting conforme aux normes OHADA',
        icon: Calculator,
      },
      {
        title: 'Fiscalité',
        desc: 'Conseil fiscal, déclarations et optimisation pour rester en conformité',
        icon: FileSpreadsheet,
      },
      {
        title: 'Audit',
        desc: 'Audit financier et contrôle interne pour sécuriser vos activités',
        icon: SearchCheck,
      },
      {
        title: 'Droit',
        desc: 'Conseil juridique et accompagnement en droit des affaires et droit du travail',
        icon: Scale,
      },
      {
        title: 'Marketing',
        desc: 'Stratégie marketing et communication pour accroître votre visibilité',
        icon: Megaphone,
      },
    ],
    supportTitle: 'Accompagnement personnalisé',
    pillars: [
      {
        title: 'Conseil aux PME',
        desc: 'Solutions adaptées aux petites et moyennes entreprises pour structurer et développer votre activité',
        icon: Handshake,
      },
      {
        title: 'Grandes entreprises',
        desc: 'Accompagnement stratégique pour optimiser performance et gouvernance',
        icon: Building2,
      },
      {
        title: 'Négociation multinationale',
        desc: 'Expertise en négociation et partenariats internationaux pour vos projets',
        icon: Globe,
      },
    ],
  },
  en: {
    heroTitle1: 'APPROVED MANAGEMENT CENTER',
    heroTitle2: 'CONSULTING',
    heroSubtitle: 'Your trusted partner for performance and compliance',
    primaryBtn: 'Our Expertise',
    secondaryBtn: 'Contact Us',
    imageAlt: 'CEGA Consulting executive team in a strategy meeting',
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Comprehensive solutions to support your business every day',
    services: [
      {
        title: 'Accounting',
        desc: 'Bookkeeping, financial statements, and reporting compliant with OHADA standards',
        icon: Calculator,
      },
      {
        title: 'Taxation',
        desc: 'Tax advisory, filings, and optimization to keep your business compliant',
        icon: FileSpreadsheet,
      },
      {
        title: 'Audit',
        desc: 'Financial audit and internal control to secure your operations',
        icon: SearchCheck,
      },
      {
        title: 'Legal',
        desc: 'Legal counsel and support in business law and labor law',
        icon: Scale,
      },
      {
        title: 'Marketing',
        desc: 'Marketing and communication strategy to boost your market visibility',
        icon: Megaphone,
      },
    ],
    supportTitle: 'Personalized Support',
    pillars: [
      {
        title: 'SME Advisory',
        desc: 'Tailored solutions for small and medium enterprises to structure and grow your business',
        icon: Handshake,
      },
      {
        title: 'Large Enterprises',
        desc: 'Strategic support to optimize corporate performance and governance',
        icon: Building2,
      },
      {
        title: 'Multinational Negotiation',
        desc: 'Expertise in international negotiation and partnerships for your projects',
        icon: Globe,
      },
    ],
  },
};

export default function Accueil({ setCurrentPage }: AccueilProps) {
  const { lang } = useLanguage();
  const t = accueilCopy[lang];

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#F4F5F7] via-[#F9FAFB] to-[#EEF0F4] border-b border-gray-200/70">
        {/* Subtle Decorative Geometric Accents */}
        <div className="pointer-events-none absolute -bottom-10 -left-10 w-64 h-40 bg-orange-200/25 rotate-12 rounded-2xl"></div>
        <div className="pointer-events-none absolute -bottom-12 right-12 w-72 h-44 bg-orange-300/20 -rotate-12 rounded-2xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 z-10">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#1F2937] tracking-tight leading-[1.12] uppercase">
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>

              <p className="text-base sm:text-lg text-[#374151] font-medium leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setCurrentPage('expertise')}
                  className="bg-[#EA580C] hover:bg-[#D94806] text-white px-6 py-3 rounded-md font-bold text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  {t.primaryBtn} <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white hover:bg-orange-50 text-[#EA580C] border border-[#EA580C] px-6 py-3 rounded-md font-bold text-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Mail size={16} /> {t.secondaryBtn}
                </button>
              </div>
            </div>

            {/* Right Executive Team Visual */}
            <div className="lg:col-span-6 relative z-10">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white/80 bg-white">
                <img
                  src={heroTeamImg}
                  alt={t.imageAlt}
                  className="w-full h-72 sm:h-80 lg:h-88 object-cover object-center"
                />
                {/* Orange Location Pin Accent */}
                <div className="absolute top-6 right-1/3 bg-[#EA580C] text-white p-2.5 rounded-full shadow-lg border-2 border-white">
                  <MapPin size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nos Services Section (5 Cards Row) */}
      <section className="py-14 md:py-16 bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] tracking-tight">
              {t.servicesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              {t.servicesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {t.services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  onClick={() => setCurrentPage('expertise')}
                  className="bg-white rounded-xl p-6 text-center shadow-xs border border-gray-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center"
                >
                  <div className="text-[#EA580C] mb-3.5">
                    <Icon size={34} strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Accompagnement Personnalisé Dark Band */}
      <section className="bg-[#1B2432] text-white py-12 md:py-14 border-b border-gray-700/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-lg sm:text-xl font-bold text-[#EA580C] mb-10">
            {t.supportTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="text-[#EA580C] shrink-0 mt-0.5">
                    <Icon size={34} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}