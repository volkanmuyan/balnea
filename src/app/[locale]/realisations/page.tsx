import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const projects = [
  { id: 1, img: 'https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Salle de bain moderne — Uccle', type: 'Salle de bain', year: '2024' },
  { id: 2, img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Carrelage grand format — Watermael', type: 'Carrelage', year: '2024' },
  { id: 3, img: 'https://images.pexels.com/photos/6585439/pexels-photo-6585439.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Douche italienne — Woluwe', type: 'Salle de bain', year: '2024' },
  { id: 4, img: 'https://images.pexels.com/photos/3765124/pexels-photo-3765124.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Sol en pierre — Ixelles', type: 'Carrelage', year: '2023' },
  { id: 5, img: 'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Baignoire îlot — Auderghem', type: 'Salle de bain', year: '2023' },
  { id: 6, img: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Terrasse extérieure — Forest', type: 'Extérieur', year: '2023' },
  { id: 7, img: 'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Salle de bain parentale — Schaerbeek', type: 'Salle de bain', year: '2023' },
  { id: 8, img: 'https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Cuisine carrelée — Etterbeek', type: 'Carrelage', year: '2022' },
  { id: 9, img: 'https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', title: 'Douche & carrelage — Jette', type: 'Salle de bain', year: '2022' },
];

export default async function RealisationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('inspiration');

  return (
    <>
      <div className="relative h-64 flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85"
          alt="Réalisations"
          fill
          className="object-cover opacity-40"
        />
        <h1 className="relative z-10 text-4xl md:text-5xl text-white text-center" style={{ fontFamily: 'var(--font-display)' }}>
          {t('title')}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="group relative overflow-hidden rounded-sm mb-6 break-inside-avoid cursor-pointer">
              <div className="relative" style={{ paddingBottom: `${65 + (p.id % 3) * 15}%` }}>
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-balnea-dark/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-balnea-blue text-xs font-semibold uppercase tracking-widest mb-1">{p.type}</p>
                  <h3 className="text-white font-medium">{p.title}</h3>
                  <p className="text-white/50 text-sm mt-1">{p.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/contact`}
            className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-4 rounded-sm font-medium transition-colors"
          >
            Démarrer votre projet
          </Link>
        </div>
      </div>
    </>
  );
}
