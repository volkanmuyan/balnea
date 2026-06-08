import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const categories = [
  { key: 'meubles', title: 'Meubles Vasque', desc: 'Collections tendance & intemporelles', img: 'https://images.pexels.com/photos/1457841/pexels-photo-1457841.jpeg?auto=compress&cs=tinysrgb&w=800&q=85', href: '#' },
  { key: 'douches', title: 'Douches', desc: "Douches à l'italienne & cabines de douche", img: 'https://images.pexels.com/photos/6585439/pexels-photo-6585439.jpeg?auto=compress&cs=tinysrgb&w=800&q=85', href: '#' },
  { key: 'baignoires', title: 'Baignoires', desc: 'Baignoires îlot & encastrées', img: 'https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg?auto=compress&cs=tinysrgb&w=800&q=85', href: '#' },
  { key: 'robinetterie', title: 'Robinetterie', desc: 'Robinets design & accessoires', img: 'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=800&q=85', href: '#' },
];

const brands = ['VILLEROY & BOCH', 'HANSGROHE', 'DURAVIT', 'RIHO', 'GROHE'];

const inspirationImages = [
  { img: 'https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Salle de bain moderne' },
  { img: 'https://images.pexels.com/photos/6585439/pexels-photo-6585439.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: "Douche à l'italienne" },
  { img: 'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Baignoire îlot' },
  { img: 'https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Meuble vasque bois' },
  { img: 'https://images.pexels.com/photos/3765124/pexels-photo-3765124.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Robinetterie dorée' },
  { img: 'https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Salle de bain minimaliste' },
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
      <div className="relative h-72 flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85"
          alt="Salle de bain"
          fill
          className="object-cover opacity-40"
        />
        <div className="relative z-10 text-center">
          <p className="text-balnea-blue text-xs font-semibold tracking-widest uppercase mb-3">Collection</p>
          <h1 className="text-4xl md:text-5xl text-white font-light tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {t('bathroom_title')}
          </h1>
        </div>
      </div>

      {/* Category cards */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link key={cat.key} href={cat.href} className="group relative rounded-sm overflow-hidden block">
              <div className="relative aspect-square">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-balnea-dark/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-light text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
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
        <h2 className="text-2xl font-light text-balnea-dark text-center mb-10 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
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
          <h2 className="text-3xl font-light text-balnea-dark text-center mb-10 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Inspirations
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
            {inspirationImages.map((img, i) => (
              <div key={img.img} className="relative overflow-hidden rounded-sm group mb-4 break-inside-avoid">
                <div className="relative" style={{ paddingBottom: `${60 + (i % 3) * 15}%` }}>
                  <Image
                    src={img.img}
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
        <p className="text-white text-2xl font-light mb-6 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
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
