import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';

export const LogoDesignPage: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [sector, setSector] = useState('Construction & BTP');
  const [phone, setPhone] = useState('');
  const [styleNote, setStyleNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !phone.trim()) {
      setFormError('Please enter your business name and WhatsApp or phone number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Bonjour MDocs, je souhaite commander un logo professionnel pour mon entreprise${
      businessName ? ` (${businessName})` : ''
    }.`
  );

  return (
    <PublicLayout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-[#E3DDD2]">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
                Brand Identity Service
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F1E36] mt-2">
                A clean business logo ready for every invoice and quote
              </h1>
              <p className="text-base text-[#42526B] mt-4 leading-relaxed">
                Many construction companies, plumbers, hardware stores, and SMEs do not yet have a
                high-resolution emblem for their headers. MDocs designs crisp vector logos and
                print-ready letterheads tailored to your trade.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/221770004210?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#14532D] text-white hover:bg-[#1A6B3A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </a>
              <span className="text-xs text-[#42526B]">
                Delivered in PNG, SVG & ready-to-upload MDocs format
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E3DDD2] bg-[#F1EDE5] aspect-[4/3] overflow-hidden">
              <img
                src="/src/assets/images/logo_design_studio_1797190392477.jpg"
                alt="Bespoke Senegalese business stationery and embossed letterheads"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Portfolio Examples + Request Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1E36]">
                Example identities by sector
              </h2>
              <p className="text-sm text-[#42526B] mt-1">
                Every logo is built to print cleanly in both color and black-and-white photocopy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  monogram: 'NB',
                  name: 'Ndiaye & Fils BTP',
                  sector: 'Construction',
                  palette: 'bg-[#0F1E36] text-white',
                },
                {
                  monogram: 'SP',
                  name: 'Samba Plomberie',
                  sector: 'Plomberie & Sanitaire',
                  palette: 'bg-[#14532D] text-white',
                },
                {
                  monogram: 'LP',
                  name: 'Lumière & Puissance',
                  sector: 'Électricité',
                  palette: 'bg-[#1E3A8A] text-white',
                },
                {
                  monogram: 'TD',
                  name: 'Touba Darou Salam',
                  sector: 'Quincaillerie',
                  palette: 'bg-[#F1EDE5] text-[#0F1E36] border border-[#0F1E36]/20',
                },
              ].map((item) => (
                <div key={item.name} className="border border-[#E3DDD2] bg-white p-5">
                  <div
                    className={`w-11 h-11 flex items-center justify-center font-serif text-base font-bold ${item.palette}`}
                  >
                    {item.monogram}
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#0F1E36] mt-4">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#42526B] mt-0.5">{item.sector}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#E3DDD2] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0F1E36]">
              Request a Logo Brief
            </h2>
            <p className="text-sm text-[#42526B] mt-1">
              Preview your brief request below. No payment is processed on this form.
            </p>

            {submitted ? (
              <div className="mt-6 border border-[#14532D]/30 bg-[#14532D]/5 p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#14532D] font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Logo brief prepared
                </div>
                <p className="text-sm text-[#0F1E36]">
                  Thank you, <strong>{businessName}</strong>. Click below to send this brief directly
                  to our design team on WhatsApp for confirmation.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`https://wa.me/221770004210?text=${encodeURIComponent(
                      `Bonjour MDocs, demande de logo : Entreprise "${businessName}", Secteur "${sector}", Tél "${phone}". Notes : ${styleNote}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#14532D] text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Send Brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#42526B] hover:text-[#0F1E36] underline cursor-pointer"
                  >
                    Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#42526B] mb-1">
                    Business / Enterprise Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ex. Entreprise Fall Construction"
                    className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#42526B] mb-1">
                      Trade / Sector
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm bg-white"
                    >
                      <option>Construction & BTP</option>
                      <option>Plomberie</option>
                      <option>Électricité</option>
                      <option>Quincaillerie</option>
                      <option>Commerce général</option>
                      <option>Services & Impression</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#42526B] mb-1">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+221 77 ..."
                      className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#42526B] mb-1">
                    Preferred Colors or Style Notes
                  </label>
                  <textarea
                    rows={3}
                    value={styleNote}
                    onChange={(e) => setStyleNote(e.target.value)}
                    placeholder="Navy blue & gold, minimalist emblem that prints cleanly in black and white..."
                    className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                  />
                </div>
                {formError && <p className="text-xs text-red-700">{formError}</p>}
                <button
                  type="submit"
                  className="w-full px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors cursor-pointer"
                >
                  Prepare Logo Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
