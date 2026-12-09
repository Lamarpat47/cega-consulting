import { Check } from 'lucide-react';
import { servicesData } from '../data/services';
import { useLanguage } from '../context/LanguageContext';

const expertiseCopy = {
  fr: {
    heading: "Nos Domaines d'Expertise",
    lead: 'Des services intégrés et rigoureux pour sécuriser votre croissance et garantir votre conformité réglementaire.',
    badge: 'CEGA Consulting • Pôle Spécialisé',
  },
  en: {
    heading: 'Areas of Expertise',
    lead: 'Integrated, thorough services to protect your growth and ensure regulatory compliance.',
    badge: 'CEGA Consulting • Specialized Practice',
  },
};

export default function Expertise() {
  const { lang } = useLanguage();
  const t = expertiseCopy[lang];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block h-1 w-12 bg-[#EA580C] mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] uppercase tracking-tight">
            {t.heading}
          </h2>
          <p className="mt-4 text-lg text-gray-600 font-medium">{t.lead}</p>
        </div>

        {/* 6 Core Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = service.icon;
            const content = service.translations[lang];

            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3.5 bg-orange-50 text-[#EA580C] rounded-xl border border-orange-100">
                      <IconComponent size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                        {content.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#EA580C] uppercase tracking-wider mt-0.5">
                        {content.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {content.description}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-3 mb-6">
                    {content.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <Check className="text-[#EA580C] shrink-0 mt-0.5" size={16} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-50 mt-auto">
                  <span className="text-xs font-semibold text-gray-400">{t.badge}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}