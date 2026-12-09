import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const contactCopy = {
  fr: {
    heading: 'Contactez-nous',
    lead: 'Prenez rendez-vous ou posez vos questions à nos conseillers. Nous vous répondrons dans les plus brefs délais.',
    firmTitle: 'CEGA CONSULTING',
    firmDesc: "Cabinet d'accompagnement, gestion et audit à Yaoundé, Cameroun.",
    phoneLabel: 'Téléphone',
    emailLabel: 'Email',
    locationLabel: 'Localisation',
    addressLine1: "Yaoundé, Après la Brigade d'Emombo",
    addressLine2: '(En face du foyer NDE)',
    formTitle: 'Demande de consultation / Informations',
    successTitle: 'Message envoyé avec succès !',
    successBody:
      'Merci pour votre message. Un consultant de CEGA Consulting vous contactera sous 24h.',
    fullNameLabel: 'Nom Complet',
    fullNamePlaceholder: 'Ex: Jean Dupont',
    companyLabel: 'Entreprise',
    companyPlaceholder: 'Ex: Ma PME Sarl',
    phoneInputLabel: 'Téléphone',
    phoneInputPlaceholder: 'Ex: +237 6xx xx xx xx',
    emailInputLabel: 'Email',
    emailInputPlaceholder: 'Ex: contact@entreprise.cm',
    topicLabel: 'Sujet de votre demande',
    topicPlaceholder: 'Sélectionnez un domaine',
    topics: [
      { value: 'comptabilite', label: 'Comptabilité & États Financiers' },
      { value: 'fiscalite', label: 'Fiscalité & Optimisation' },
      { value: 'audit', label: 'Audit & Contrôle' },
      { value: 'droit', label: 'Conseil Juridique' },
      { value: 'formation', label: 'Formation Professionnelle' },
      { value: 'marketing', label: 'Marketing & Développement' },
    ],
    messageLabel: 'Votre message',
    messagePlaceholder: 'Décrivez brièvement vos besoins...',
    submitBtn: 'Envoyer la demande',
  },
  en: {
    heading: 'Contact Us',
    lead: 'Schedule a consultation or ask our advisors a question. We will get back to you promptly.',
    firmTitle: 'CEGA CONSULTING',
    firmDesc: 'Advisory, management, and audit firm in Yaoundé, Cameroon.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    locationLabel: 'Location',
    addressLine1: 'Yaoundé, After Emombo Brigade',
    addressLine2: '(Opposite Foyer NDE)',
    formTitle: 'Consultation / Information Request',
    successTitle: 'Message sent successfully!',
    successBody:
      'Thank you for reaching out. A CEGA Consulting advisor will contact you within 24 hours.',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'e.g. John Doe',
    companyLabel: 'Company',
    companyPlaceholder: 'e.g. My SME Ltd',
    phoneInputLabel: 'Phone',
    phoneInputPlaceholder: 'e.g. +237 6xx xx xx xx',
    emailInputLabel: 'Email',
    emailInputPlaceholder: 'e.g. contact@company.com',
    topicLabel: 'Inquiry Topic',
    topicPlaceholder: 'Select an area',
    topics: [
      { value: 'comptabilite', label: 'Accounting & Financial Statements' },
      { value: 'fiscalite', label: 'Taxation & Optimization' },
      { value: 'audit', label: 'Audit & Control' },
      { value: 'droit', label: 'Legal Advisory' },
      { value: 'formation', label: 'Professional Training' },
      { value: 'marketing', label: 'Marketing & Growth' },
    ],
    messageLabel: 'Your Message',
    messagePlaceholder: 'Briefly describe your needs...',
    submitBtn: 'Send Request',
  },
};

export default function Contact() {
  const { lang } = useLanguage();
  const t = contactCopy[lang];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block h-1 w-12 bg-[#EA580C] mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] uppercase tracking-tight">
            {t.heading}
          </h2>
          <p className="mt-4 text-lg text-gray-600">{t.lead}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">{t.firmTitle}</h3>
            <p className="text-gray-600">{t.firmDesc}</p>

            <div className="space-y-4">
              {/* Phone */}
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-orange-50 text-[#EA580C] rounded-lg">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide">
                    {t.phoneLabel}
                  </h4>
                  <p className="text-gray-700 font-semibold mt-1">
                    <a href="tel:+237691036214" className="hover:text-[#EA580C] transition-colors">
                      +237 691 03 62 14
                    </a>
                  </p>
                  <p className="text-gray-700 font-semibold">
                    <a href="tel:+237679411219" className="hover:text-[#EA580C] transition-colors">
                      +237 679 41 12 19
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-orange-50 text-[#EA580C] rounded-lg">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide">
                    {t.emailLabel}
                  </h4>
                  <p className="text-gray-700 font-semibold mt-1">
                    <a
                      href="mailto:cegaconsulting@yahoo.com"
                      className="hover:text-[#EA580C] transition-colors"
                    >
                      cegaconsulting@yahoo.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-orange-50 text-[#EA580C] rounded-lg">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide">
                    {t.locationLabel}
                  </h4>
                  <p className="text-gray-700 mt-1 leading-relaxed">
                    {t.addressLine1}
                    <br />
                    <span className="text-xs font-semibold text-[#EA580C]">
                      {t.addressLine2}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Consultation Request Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-gray-100 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6">{t.formTitle}</h3>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="text-green-600 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold">{t.successTitle}</h4>
                  <p className="text-sm mt-1 text-green-700">{t.successBody}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      {t.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                      placeholder={t.fullNamePlaceholder}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      {t.companyLabel}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                      placeholder={t.companyPlaceholder}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      {t.phoneInputLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                      placeholder={t.phoneInputPlaceholder}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      {t.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                      placeholder={t.emailInputPlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    {t.topicLabel}
                  </label>
                  <select
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C] bg-white"
                  >
                    <option value="">{t.topicPlaceholder}</option>
                    {t.topics.map((topic) => (
                      <option key={topic.value} value={topic.value}>
                        {topic.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    {t.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                    placeholder={t.messagePlaceholder}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#EA580C] hover:bg-[#D94806] text-white py-3 rounded-lg font-bold shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Send size={16} /> {t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}