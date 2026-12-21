import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import cegaLogo from '../assets/Gemini_Generated_Image_8e63de72c7ef95e4.jpeg'; // or .png depending on your file extension

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const navCopy = {
  fr: {
    links: [
      { id: 'accueil', label: 'Accueil' },
      { id: 'apropos', label: 'À propos' },
      { id: 'expertise', label: 'Expertises' },
      { id: 'approche', label: 'Pourquoi nous' },
      { id: 'contact', label: 'Contact' },
    ],
    cta: 'Demander un devis',
  },
  en: {
    links: [
      { id: 'accueil', label: 'Home' },
      { id: 'apropos', label: 'About' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'approche', label: 'Why Us' },
      { id: 'contact', label: 'Contact' },
    ],
    cta: 'Request a Quote',
  },
};

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = navCopy[lang];

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Logo and Brand Name */}
        <button
          type="button"
          onClick={() => setCurrentPage('accueil')}
          className="flex items-center gap-3 cursor-pointer text-left leading-none group"
        >
          <img
            src={cegaLogo}
            alt="CEGA Consulting Logo"
            className="h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
          
        </button>

        {/* Center Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {t.links.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`text-sm font-semibold transition-colors py-1.5 border-b-2 ${
                  isActive
                    ? 'text-[#EA580C] border-[#EA580C]'
                    : 'text-[#1F2937] border-transparent hover:text-[#EA580C]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions: Language Switcher + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-md p-0.5 border border-gray-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`px-2 py-1 rounded transition-colors ${
                lang === 'fr' ? 'bg-[#1F2937] text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded transition-colors ${
                lang === 'en' ? 'bg-[#1F2937] text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-[#EA580C] hover:bg-[#D94806] text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-all shadow-sm"
          >
            {t.cta}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="px-2.5 py-1.5 rounded bg-gray-100 text-xs font-bold text-[#1F2937] border border-gray-200"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-[#EA580C] p-2"
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2 shadow-md">
          {t.links.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setCurrentPage(link.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold ${
                currentPage === link.id
                  ? 'bg-orange-50 text-[#EA580C]'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setCurrentPage('contact');
                setIsOpen(false);
              }}
              className="w-full bg-[#EA580C] hover:bg-[#D94806] text-white py-3 rounded-md font-semibold text-sm text-center block"
            >
              {t.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}