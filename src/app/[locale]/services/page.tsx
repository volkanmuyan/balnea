import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Bath, Grid2X2, Wrench, Palette } from 'lucide-react';

const serviceDetails = [
  {
    icon: Bath,
    key: 'bathroom_full',
    desc: 'bathroom_desc',
    image: 'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
    points: ['Conception 3D gratuite', 'Devis détaillé', 'Coordination des travaux', 'Garantie 5 ans'],
  },
  {
    icon: Grid2X2,
    key: 'tiles',
    desc: 'tiles_desc',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
    points: ['+500 références en stock', 'Pose par artisans certifiés', 'Joints & finitions inclus', 'Livraison possible'],
  },
  {
    icon: Wrench,
    key: 'installation',
    desc: 'installation_desc',
    image: 'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
    points: ['Équipe certifiée RGE', 'Respect des délais', 'Nettoyage fin de chantier', 'SAV inclus 2 ans'],
  },
  {
    icon: Palette,
    key: 'design',
    desc: 'design_desc',
    image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800&q=85',
    points: ['Consultation gratuite', 'Moodboard personnalisé', 'Sélection matériaux', 'Suivi de projet'],
  },
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('services');

  return (
    <>
      <div className="relative h-64 flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85"
          alt="Services"
          fill
          className="object-cover opacity-40"
        />
        <h1 className="relative z-10 text-4xl md:text-5xl text-white text-center" style={{ fontFamily: 'var(--font-display)' }}>
          {t('title')}
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        {serviceDetails.map((s, i) => {
          const Icon = s.icon;
          const isEven = i % 2 === 0;
          return (
            <div
              key={s.key}
              className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="md:w-1/2 relative aspect-video rounded-sm overflow-hidden">
                <Image
                  src={s.image}
                  alt={t(s.key as Parameters<typeof t>[0])}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:w-1/2">
                <div className="w-14 h-14 rounded-full bg-balnea-blue/10 flex items-center justify-center mb-4">
                  <Icon size={26} className="text-balnea-blue" />
                </div>
                <h2 className="text-3xl text-balnea-dark mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  {t(s.key as Parameters<typeof t>[0])}
                </h2>
                <p className="text-balnea-gray leading-relaxed mb-6">
                  {t(s.desc as Parameters<typeof t>[0])}
                </p>
                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-balnea-dark">
                      <span className="w-1.5 h-1.5 rounded-full bg-balnea-blue shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-balnea-darker py-16 px-6 text-center">
        <p className="text-white text-xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
          Prêt à démarrer votre projet ?
        </p>
        <Link
          href={`/${locale}/contact`}
          className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-3 rounded-sm font-medium transition-colors"
        >
          Demander un devis gratuit
        </Link>
      </div>
    </>
  );
}
