import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Printing Shop Subscription');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Please complete your name, phone/email, and message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <PublicLayout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
                Contact MDocs
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1E36] mt-2">
                Talk with our Dakar team
              </h1>
              <p className="text-sm text-[#42526B] mt-3 leading-relaxed">
                Questions about setting up MDocs at your photocopy counter, requesting a custom
                template, or ordering a business logo? Reach us directly.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#E3DDD2] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#14532D] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0F1E36]">Office</p>
                  <p className="text-[#42526B]">Dakar Plateau, Senegal</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#14532D] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0F1E36]">Phone & WhatsApp</p>
                  <p className="font-mono text-[#42526B]">+221 77 000 42 10</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#14532D] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0F1E36]">Email</p>
                  <p className="text-[#42526B]">bonjour@mdocs.sn</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/221770004210?text=Bonjour%20MDocs%2C%20je%20souhaite%20des%20informations."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#14532D] text-white hover:bg-[#1A6B3A] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7 border border-[#E3DDD2] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0F1E36]">Send an inquiry</h2>
            <p className="text-xs text-[#42526B] mt-1">
              Frontend demonstration form — no external email server is connected yet.
            </p>

            {sent ? (
              <div className="mt-6 border border-[#14532D]/30 bg-[#14532D]/5 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#14532D]">
                  <CheckCircle2 className="w-4 h-4" />
                  Inquiry formatted
                </div>
                <p className="text-sm text-[#0F1E36]">
                  Thank you, <strong>{name}</strong>. Your message regarding{' '}
                  <strong>{topic}</strong> is ready. For immediate response, send it via WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={`https://wa.me/221770004210?text=${encodeURIComponent(
                      `Bonjour MDocs (${topic}) — ${name} (${contact}) : ${message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#14532D] text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-xs text-[#42526B] underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#42526B] mb-1">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Moussa Diop"
                      className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#42526B] mb-1">
                      Phone or Email
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+221 77 ... or email"
                      className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#42526B] mb-1">Subject</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm bg-white"
                  >
                    <option>Printing Shop Subscription</option>
                    <option>Custom Trade Template</option>
                    <option>Logo & Stationery Design</option>
                    <option>General Support</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#42526B] mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your printing shop or document needs..."
                    className="w-full border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm"
                  />
                </div>
                {error && <p className="text-xs text-red-700">{error}</p>}
                <button
                  type="submit"
                  className="w-full px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
