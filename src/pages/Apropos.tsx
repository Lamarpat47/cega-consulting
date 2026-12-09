import { Check, Target, Eye, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import aproposTeamImg from '../assets/cega1.jpeg';

const aproposCopy = {
  fr: {
    heading: 'Qui sommes-nous ?',
    subtitle: 'CEGA CONSULTING — Centre de Gestion Agréé',
    lead: 'Partenaire de confiance à Yaoundé, Cameroun, pour la performance et la conformité. Nous accompagnons les entreprises, PME et organisations dans leur gestion comptable, fiscale et administrative, avec rigueur et transparence.',
    commitmentTitle: 'Notre engagement',
    commitmentBody:
      'Depuis notre implantation à Yaoundé, CEGA Consulting s’est imposé comme un acteur référent pour les dirigeants souhaitant sécuriser leur conformité et optimiser leur performance. Notre équipe accompagne chaque client avec une approche personnalisée, pragmatique et locale, pour transformer les obligations réglementaires en leviers de croissance.',
    commitments: [
      'Conseil adapté aux réalités des PME camerounaises',
      'Accompagnement continu et réactif',
      'Respect strict des normes OHADA et fiscales',
    ],
    imageAlt: 'Équipe CEGA Consulting en réunion de travail à Yaoundé',
    mvvTitle: 'Mission • Vision • Valeurs',
    missionTitle: 'Mission',
    missionBody:
      'Accompagner les entreprises dans leur gestion administrative, comptable et fiscale pour assurer leur conformité, leur fiabilité financière et leur développement durable.',
    visionTitle: 'Vision',
    visionBody:
      'Être le centre de gestion agréé de référence au Cameroun, reconnu pour son expertise, son éthique et son impact sur la performance des PME.',
    valuesTitle: 'Valeurs',
    values: [
      {
        name: 'Confiance',
        detail: 'Relation transparente et confidentielle',
      },
      {
        name: 'Rigueur',
        detail: 'Méthode et qualité dans chaque dossier',
      },
      {
        name: 'Excellence',
        detail: 'Engagement pour des résultats concrets',
      },
    ],
  },
  en: {
    heading: 'Who Are We?',
    subtitle: 'CEGA CONSULTING — Approved Management Center',
    lead: 'A trusted partner in Yaoundé, Cameroon, for performance and compliance. We support businesses, SMEs, and organizations in their accounting, tax, and administrative management with rigor and transparency.',
    commitmentTitle: 'Our Commitment',
    commitmentBody:
      'Since establishing in Yaoundé, CEGA Consulting has become a reference partner for leaders seeking to secure compliance and optimize performance. Our team supports every client with a personalized, pragmatic, and local approach that turns regulatory obligations into growth drivers.',
    commitments: [
      'Advice tailored to the realities of Cameroonian SMEs',
      'Continuous and responsive support',
      'Strict adherence to OHADA and tax standards',
    ],
    imageAlt: 'CEGA Consulting team working together in Yaoundé',
    mvvTitle: 'Mission • Vision • Values',
    missionTitle: 'Mission',
    missionBody:
      'Support businesses in their administrative, accounting, and tax management to ensure compliance, financial reliability, and sustainable growth.',
    visionTitle: 'Vision',
    visionBody:
      'Be the leading Approved Management Center in Cameroon, recognized for expertise, ethics, and impact on SME performance.',
    valuesTitle: 'Values',
    values: [
      {
        name: 'Trust',
        detail: 'Transparent and confidential relationships',
      },
      {
        name: 'Rigor',
        detail: 'Structured method and quality in every file',
      },
      {
        name: 'Excellence',
        detail: 'Commitment to tangible results',
      },
    ],
  },
};

export default function Apropos() {
  const { lang } = useLanguage();
  const t = aproposCopy[lang];

  return (
    <div className="flex flex-col bg-white">
      {/* Top Section: Qui sommes-nous + Notre engagement */}
      <section className="py-12 md:py-16 bg-linear-to-b from-[#F4F5F7] via-[#F9FAFB] to-white border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Header */}
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#1F2937] tracking-tight">
              {t.heading}
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-extrabold text-[#EA580C]">
              {t.subtitle}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#374151] leading-relaxed">
              {t.lead}
            </p>
          </div>

          {/* Two-Column Split: Commitment Text + Team Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2937]">
                {t.commitmentTitle}
              </h2>
              <p className="text-sm text-[#374151] leading-relaxed">
                {t.commitmentBody}
              </p>

              <ul className="space-y-2.5 pt-1">
                {t.commitments.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1F2937]">
                    <Check size={18} strokeWidth={2.5} className="text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-md border border-gray-200/80 bg-white">
                <img
                  src={aproposTeamImg}
                  alt={t.imageAlt}
                  className="w-full h-64 sm:h-72 object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Mission • Vision • Valeurs */}
      <section className="py-12 md:py-14 bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#1F2937] tracking-tight mb-10">
            {t.mvvTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Target size={18} />
                </div>
                <h3 className="text-lg font-extrabold text-[#1F2937]">
                  {t.missionTitle}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                {t.missionBody}
              </p>
            </div>

            {/* Vision */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Eye size={18} />
                </div>
                <h3 className="text-lg font-extrabold text-[#1F2937]">
                  {t.visionTitle}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                {t.visionBody}
              </p>
            </div>

            {/* Valeurs */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Award size={18} />
                </div>
                <h3 className="text-lg font-extrabold text-[#1F2937]">
                  {t.valuesTitle}
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#374151]">
                {t.values.map((val) => (
                  <li key={val.name} className="leading-snug">
                    <span className="font-bold text-[#1F2937]">• {val.name}</span>
                    <br />
                    <span className="text-gray-600">{val.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}