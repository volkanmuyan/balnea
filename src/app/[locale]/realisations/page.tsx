import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const projects = [
  { id: 1, img: 'https://loremflickr.com/600/500/bathroom,modern,luxury/all?lock=110', title: 'Salle de bain moderne — Uccle', type: 'Salle de bain', year: '2024' },
  { id: 2, img: 'https://loremflickr.com/600/500/tile,large,floor/all?lock=111', title: 'Carrelage grand format — Watermael', type: 'Carrelage', year: '2024' },
  { id: 3, img: 'https://loremflickr.com/600/500/shower,glass,modern/all?lock=112', title: 'Douche italienne — Woluwe', type: 'Salle de bain', year: '2024' },
  { id: 4, img: 'https://loremflickr.com/600/500/stone,floor,natural/all?lock=113', title: 'Sol en pierre — Ixelles', type: 'Carrelage', year: '2023' },
  { id: 5, img: 'https://loremflickr.com/600/500/bathtub,freestanding,white/all?lock=114', title: 'Baignoire îlot — Auderghem', type: 'Salle de bain', year: '2023' },
  { id: 6, img: 'https://loremflickr.com/600/500/terrace,outdoor,tile/all?lock=115', title: 'Terrasse extérieure — Forest', type: 'Extérieur', year: '2023' },
  { id: 7, img: 'https://loremflickr.com/600/500/bathroom,master,design/all?lock=116', title: 'Salle de bain parentale — Schaerbeek', type: 'Salle de bain', year: '2023' },
  { id: 8, img: 'https://loremflickr.com/600/500/kitchen,tile,ceramic/all?lock=117', title: 'Cuisine carrelée — Etterbeek', type: 'Carrelage', year: '2022' },
  { id: 9, img: 'https://loremflickr.com/600/500/shower,tile,bathroom/all?lock=118', title: 'Douche & carrelage — Jette', type: 'Salle de bain', year: '2022' },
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
          src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1920&q=85"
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
