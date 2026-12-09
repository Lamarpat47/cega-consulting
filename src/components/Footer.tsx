import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

const footerCopy = {
  fr: {
    description:
      'Centre de Gestion Agréé, partenaire de confiance pour la performance et la conformité des entreprises au Cameroun.',
    contactTitle: 'Contact',
    addressTitle: 'Adresse',
    addressText: "Yaoundé, Après la Brigade d'Emombo",
    rights: '© 2026 CEGA Consulting. Tous droits réservés.',
    privacy: 'Politique de confidentialité',
    legal: 'Mentions légales',
  },
  en: {
    description:
      'Approved Management Center, your trusted partner for business performance and compliance in Cameroon.',
    contactTitle: 'Contact',
    addressTitle: 'Address',
    addressText: 'Yaoundé, After Emombo Brigade',
    rights: '© 2026 CEGA Consulting. All rights reserved.',
    privacy: 'Privacy Policy',
    legal: 'Legal Notice',
  },
};

export default function Footer({ setCurrentPage }: FooterProps) {
  const { lang } = useLanguage();
  const t = footerCopy[lang];

  return (
    <footer className="bg-black text-gray-300 mt-auto">
      {/* Main CEGA CONSULTING Section — Solid Black */}
      <div className="border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Brand Summary */}
            <div className="space-y-2.5">
              <h4 className="text-base font-extrabold text-[#EA580C] uppercase tracking-wide">
                CEGA CONSULTING
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-sm">
                {t.description}
              </p>
            </div>

            {/* Column 2: Contact */}
            <div className="space-y-2.5">
              <h4 className="text-base font-bold text-white">{t.contactTitle}</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="text-gray-400 shrink-0" />
                  <a href="tel:+237691036214" className="hover:text-[#EA580C] transition-colors">
                    +237 691 03 62 14 / 679 41 12 19
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={15} className="text-gray-400 shrink-0" />
                  <a
                    href="mailto:cegaconsulting@yahoo.com"
                    className="hover:text-[#EA580C] transition-colors"
                  >
                    cegaconsulting@yahoo.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Address */}
            <div className="space-y-2.5">
              <h4 className="text-base font-bold text-white">{t.addressTitle}</h4>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                <MapPin size={16} className="text-gray-400 shrink-0 mt-0.5" />
                <span>{t.addressText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar — Solid Black */}
      <div className="bg-black border-t border-neutral-900 py-4 px-4 text-center text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-2">
          <span>{t.rights}</span>
          <span>|</span>
          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {t.privacy}
          </button>
          <span>|</span>
          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {t.legal}
          </button>
        </div>
      </div>
    </footer>
  );
}