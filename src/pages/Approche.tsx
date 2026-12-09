import { ShieldCheck, Clock, Compass, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const approcheCopy = {
  fr: {
    heading: 'Pourquoi nous choisir ?',
    subtitle: 'CEGA CONSULTING — L’exigence d’un Centre de Gestion Agréé',
    lead: 'Nous allions maîtrise réglementaire (OHADA & fiscalité camerounaise), proximité terrain à Yaoundé et accompagnement stratégique pour sécuriser vos décisions.',
    reasons: [
      {
        title: 'Conformité & Sécurité Juridique',
        desc: 'Des dossiers tenus et contrôlés selon les normes OHADA et les exigences fiscales en vigueur afin de limiter vos risques et pénalités.',
        icon: ShieldCheck,
      },
      {
        title: 'Réactivité & Suivi Continu',
        desc: 'Un interlocuteur attentif et des échéances anticipées pour que votre gestion quotidienne ne subisse jamais de retard.',
        icon: Clock,
      },
      {
        title: 'Vision Stratégique & Locale',
        desc: 'Une compréhension fine des réalités des PME, grandes entreprises et opérations multinationales au Cameroun.',
        icon: Compass,
      },
      {
        title: 'Éthique & Confidentialité',
        desc: 'Un traitement strictement confidentiel de vos données financières, stratégiques et commerciales.',
        icon: Award,
      },
    ],
    ctaBannerTitle: 'Prêt à structurer ou sécuriser votre entreprise ?',
    ctaBannerDesc:
      'Échangez avec nos consultants pour définir un accompagnement adapté à votre activité.',
    ctaButton: 'Demander un devis',
  },
  en: {
    heading: 'Why Choose Us?',
    subtitle: 'CEGA CONSULTING — The Rigor of an Approved Management Center',
    lead: 'We combine regulatory mastery (OHADA and Cameroonian taxation), local presence in Yaoundé, and strategic guidance to protect your business decisions.',
    reasons: [
      {
        title: 'Compliance & Legal Protection',
        desc: 'Records and filings maintained in line with OHADA standards and current tax rules to minimize risks and penalties.',
        icon: ShieldCheck,
      },
      {
        title: 'Responsiveness & Ongoing Follow-Up',
        desc: 'Dedicated advisors and proactive deadlines so daily management never falls behind.',
        icon: Clock,
      },
      {
        title: 'Strategic & Local Insight',
        desc: 'Deep understanding of SMEs, large enterprises, and multinational operations in Cameroon.',
        icon: Compass,
      },
      {
        title: 'Ethics & Confidentiality',
        desc: 'Strict protection of your financial, strategic, and commercial information.',
        icon: Award,
      },
    ],
    ctaBannerTitle: 'Ready to structure or safeguard your business?',
    ctaBannerDesc:
      'Speak with our advisors to set up support tailored to your operations.',
    ctaButton: 'Request a Quote',
  },
};

export default function Approche() {
  const { lang } = useLanguage();
  const t = approcheCopy[lang];

  return (
    <div className="flex flex-col bg-white">
      <section className="py-12 md:py-16 bg-linear-to-b from-[#F4F5F7] via-[#F9FAFB] to-white border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.reasons.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-gray-200/80 shadow-xs flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-orange-50 border border-orange-200 text-[#EA580C] flex items-center justify-center shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#1F2937] mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                      {item.desc}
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