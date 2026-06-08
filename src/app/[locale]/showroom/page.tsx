import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { MapPin, Clock } from 'lucide-react';

const gallery = [
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
  'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
  'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
  'https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
  'https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
  'https://images.pexels.com/photos/6585439/pexels-photo-6585439.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
];

export default async function ShowroomPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('showroom');
  const tf = await getTranslations('footer');

  return (
    <>
      {/* Hero */}
      <div className="relative h-[50vh] flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85"
          alt="Showroom"
          fill
          className="object-cover opacity-50"
        />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {t('title')}
          </h1>
          <p className="text-white/70 text-xl">{t('subtitle')}</p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info cards */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-balnea-light rounded-sm p-6 flex gap-4">
              <MapPin size={24} className="text-balnea-blue shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-balnea-dark mb-1">Adresse</h3>
                <p className="text-balnea-gray text-sm">Rue de l&apos;Exemple 42<br />1000 Bruxelles, Belgique</p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-balnea-light rounded-sm p-6 flex gap-4">
              <Clock size={24} className="text-balnea-blue shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-balnea-dark mb-3">{t('hours_title')}</h3>
                <table className="text-sm text-balnea-gray w-full">
                  <tbody>
                    <tr><td className="pr-6 py-0.5">Lun – Sam</td><td className="font-medium">9h00 – 18h00</td></tr>
                    <tr><td className="pr-6 py-0.5">Dimanche</td><td className="font-medium">10h00 – 17h00</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Parking — highlighted */}
            <div className="bg-balnea-blue text-white rounded-sm p-8">
              <div className="text-4xl mb-3">🅿️</div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                {t('parking_title')}
              </h3>
              <p className="text-white/80 leading-relaxed">{t('parking_desc')}</p>
              <p className="mt-3 text-white/60 text-sm">{tf('pmr')}</p>
            </div>

            {/* Appointment */}
            <div className="bg-balnea-light rounded-sm p-6">
              <h3 className="font-semibold text-balnea-dark mb-2">{t('appointment_title')}</h3>
              <p className="text-balnea-gray text-sm mb-4">{t('appointment_desc')}</p>
              <Link
                href={`/${locale}/contact`}
                className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-6 py-3 rounded-sm font-medium transition-colors inline-block text-sm"
              >
                {t('appointment_title')}
              </Link>
            </div>
          </div>

          {/* Map */}
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2519.8!2d4.3517!3d50.8503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTDCsDUxJzAxLjEiTiA0wrAyMScwNi4xIkU!5e0!3m2!1sfr!2sbe!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-sm"
              title="Balnea Showroom"
            />
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-balnea-light py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-balnea-dark text-center mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            Notre espace
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gallery.map((seed) => (
              <div key={seed} className="relative aspect-video rounded-sm overflow-hidden">
                <Image
                  src={seed}
                  alt="Showroom"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
