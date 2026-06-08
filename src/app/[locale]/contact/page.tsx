'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');
  const tf = useTranslations('footer');
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    'border-0 border-b-2 border-gray-200 focus:border-balnea-blue bg-transparent outline-none w-full py-3 text-balnea-dark placeholder-gray-400 transition-colors text-sm';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-balnea-white pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl text-balnea-dark mb-16 text-center" style={{ fontFamily: 'var(--font-display)' }}>
          {t('title')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="text-4xl mb-4">✓</div>
                  <p className="text-balnea-blue font-semibold text-lg">{t('success')}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <input
                    type="text"
                    placeholder={t('name')}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={t('email')}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder={t('phone')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <select className={inputClass}>
                    <option value="">{t('subject')}</option>
                    <option value="tiles">{t('subject_tiles')}</option>
                    <option value="bathroom">{t('subject_bathroom')}</option>
                    <option value="appointment">{t('subject_appointment')}</option>
                    <option value="other">{t('subject_other')}</option>
                  </select>
                </div>
                <div>
                  <textarea
                    placeholder={t('message')}
                    rows={6}
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-balnea-blue hover:bg-balnea-blueDark text-white py-4 font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  {t('send')}
                </button>
              </form>
            )}
          </div>

          {/* Info card */}
          <div className="bg-balnea-dark text-white rounded-sm p-10 space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-4">Adresse</h3>
              <div className="flex gap-3">
                <MapPin size={18} className="text-balnea-blue shrink-0 mt-0.5" />
                <p className="text-white/70 text-sm">Rue de l&apos;Exemple 42<br />1000 Bruxelles, Belgique</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-4">Contact direct</h3>
              <div className="space-y-2">
                <div className="flex gap-3 items-center">
                  <Phone size={16} className="text-balnea-blue shrink-0" />
                  <span className="text-white/70 text-sm">+32 (0)2 000 00 00</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Mail size={16} className="text-balnea-blue shrink-0" />
                  <span className="text-white/70 text-sm">info@balnea.be</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-4">
                {tf('hours_title')}
              </h3>
              <div className="flex gap-3 items-start">
                <Clock size={16} className="text-balnea-blue shrink-0 mt-0.5" />
                <div className="text-white/70 text-sm">
                  <p>{tf('hours_week')}</p>
                  <p>{tf('hours_sunday')}</p>
                </div>
              </div>
            </div>

            <div className="bg-balnea-blue/20 border border-balnea-blue/40 rounded-sm p-5">
              <p className="text-balnea-blue font-semibold mb-1">🅿️ {tf('parking_highlight')}</p>
              <p className="text-white/50 text-sm">{tf('pmr')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
