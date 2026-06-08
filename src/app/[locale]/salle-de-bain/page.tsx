import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const categories = [
  { key: 'meubles', title: 'Meubles Vasque', desc: 'Collections tendance & intemporelles', seed: 'vanity1', href: '#' },
  { key: 'douches', title: 'Douches', desc: 'Douches à l\'italienne & cabines de douche', seed: 'shower1', href: '#' },
  { key: 'baignoires', title: 'Baignoires', desc: 'Baignoires îlot & encastrées', seed: 'bathtub1', href: '#' },
  { key: 'robinetterie', title: 'Robinetterie', desc: 'Robinets design & accessoires', seed: 'faucet1', href: '#' },
];

const brands = ['VILLEROY & BOCH', 'HANSGROHE', 'DURAVIT', 'RIHO', 'GROHE'];

const inspirationImages = [
  { seed: 'bath-ins1', label: 'Salle de bain moderne' },
  { seed: 'bath-ins2', label: 'Douche à l\'italienne' },
  { seed: 'bath-ins3', label: 'Baignoire îlot' },
  { seed: 'bath-ins4', label: 'Meuble vasque bois' },
  { seed: 'bath-ins5', label: 'Robinetterie dorée' },
  { seed: 'bath-ins6', label: 'Salle de bain minimaliste' },
];

export default async function SalleDeBainPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('categories');

  return (
    <>
      {/* Hero */}
      <div className="relative h-64 flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://picsum.photos/seed/bathroomhero/1920/400"
          alt="Salle de bain"
          fill
          className="object-cover opacity-40"
        />
        <h1 className="relative z-10 text-4xl md:text-5xl text-white text-center" style={{ fontFamily: 'var(--font-display)' }}>
          {t('bathroom_title')}
        </h1>
      </div>

      {/* Category cards */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link key={cat.key} href={cat.href} className="group relative rounded-sm overflow-hidden block">
              <div className="relative aspect-square">
                <Image
                  src={`https://picsum.photos/seed/${cat.seed}/800/800`}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-balnea-dark/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                    {cat.title}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">{cat.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Brands row */}
      <div className="bg-balnea-light py-16 px-6">
        <h2 className="text-2xl text-balnea-dark text-center mb-10" style={{ fontFamily: 'var(--font-display)' }}>
          Nos marques
        </h2>
        <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
          {brands.map((brand) => (
            <span
              key={brand}
              className="border border-gray-200 px-6 py-3 text-gray-400 text-sm font-light tracking-widest rounded-sm"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Inspiration gallery */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-balnea-dark text-center mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            Inspirations
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
            {inspirationImages.map((img, i) => (
              <div key={img.seed} className="relative overflow-hidden rounded-sm group mb-4 break-inside-avoid">
                <div className="relative" style={{ paddingBottom: `${60 + (i % 3) * 15}%` }}>
                  <Image
                    src={`https://picsum.photos/seed/${img.seed}/600/500`}
                    alt={img.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-balnea-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <span className="text-white font-medium">{img.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-balnea-darker py-16 px-6 text-center">
        <p className="text-white text-xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
          Créez la salle de bain de vos rêves
        </p>
        <Link
          href={`/${locale}/contact`}
          className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-3 rounded-sm font-medium transition-colors"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </>
  );
}
