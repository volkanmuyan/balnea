import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { MapPin, Phone, Mail, Clock, Share2, Heart, Rss } from 'lucide-react';

interface FooterProps {
  locale: string;
}

export default async function Footer({ locale }: FooterProps) {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');

  const navLinks = [
    { href: `/${locale}/carrelage`, label: tn('tiles') },
    { href: `/${locale}/salle-de-bain`, label: tn('bathroom') },
    { href: `/${locale}/services`, label: tn('services') },
    { href: `/${locale}/realisations`, label: tn('projects') },
    { href: `/${locale}/showroom`, label: tn('showroom') },
  ];

  const services = [
    t('service_full'),
    t('service_tiles'),
    t('service_design'),
    t('service_after'),
    t('service_delivery'),
  ];

  return (
    <footer className="bg-balnea-darker">
      <div className="border-t-2 border-balnea-blue" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1 */}
        <div>
          <Image src="/logobalnea.png" alt="Balnea" width={160} height={48} className="object-contain h-12 w-auto mb-4" />
          <p className="italic text-white/50 text-sm mb-3">L&apos;art du bain &amp; carrelage</p>
          <p className="text-white/60 text-sm leading-relaxed mb-6">{t('about')}</p>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="text-white/40 hover:text-white transition-colors">
              <Share2 size={20} />
            </a>
            <a href="#" aria-label="Instagram" className="text-white/40 hover:text-white transition-colors">
              <Heart size={20} />
            </a>
            <a href="#" aria-label="Pinterest" className="text-white/40 hover:text-white transition-colors">
              <Rss size={20} />
            </a>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-6">{t('spaces')}</h4>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-6">{t('our_services')}</h4>
          <ul className="space-y-3">
            {services.map((service) => (
              <li key={service} className="text-white/60 text-sm">{service}</li>
            ))}
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-balnea-blue font-semibold mb-6">{t('practical')}</h4>
          <ul className="space-y-3">
            <li className="flex gap-3 items-start">
              <MapPin size={16} className="text-balnea-blue mt-0.5 shrink-0" />
              <span className="text-white/60 text-sm">Rue de l&apos;Exemple 42,<br />1000 Bruxelles</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={16} className="text-balnea-blue shrink-0" />
              <span className="text-white/60 text-sm">+32 (0)2 000 00 00</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} className="text-balnea-blue shrink-0" />
              <span className="text-white/60 text-sm">info@balnea.be</span>
            </li>
            <li className="flex gap-3 items-start">
              <Clock size={16} className="text-balnea-blue mt-0.5 shrink-0" />
              <span className="text-white/60 text-sm">
                {t('hours_week')}<br />{t('hours_sunday')}
              </span>
            </li>
          </ul>
          <div className="mt-4 bg-balnea-blue/10 border border-balnea-blue/30 rounded-sm p-3">
            <p className="text-balnea-blue font-semibold text-sm">🅿️ {t('parking_highlight')}</p>
            <p className="text-white/50 text-xs mt-1">{t('pmr')}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">{t('copyright')}</p>
          <div className="flex gap-2">
            {['fr', 'nl', 'en'].map((loc) => (
              <Link
                key={loc}
                href={`/${loc}`}
                className="px-3 py-1 text-xs text-white/40 hover:text-white border border-white/20 hover:border-white/40 rounded-full uppercase transition-colors tracking-wider"
              >
                {loc}
              </Link>
            ))}
          </div>
          <div className="flex gap-4">
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors">{t('privacy')}</Link>
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors">{t('legal')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
