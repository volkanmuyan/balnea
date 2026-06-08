'use client';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

const filters = ['Tous', 'Sol', 'Mur', 'Extérieur', 'Grands formats', 'Pierre naturelle'];

const products = [
  { id: 1, name: 'Carrelage Travertin', format: '60×60 cm', finish: 'Mat', img: 'https://loremflickr.com/600/600/travertine,tile/all?lock=40' },
  { id: 2, name: 'Carrelage Marbre Blanc', format: '80×80 cm', finish: 'Poli', img: 'https://loremflickr.com/600/600/marble,tile,white/all?lock=41' },
  { id: 3, name: 'Carrelage Béton Gris', format: '60×120 cm', finish: 'Mat', img: 'https://loremflickr.com/600/600/concrete,floor,grey/all?lock=42' },
  { id: 4, name: 'Mosaïque Hexagonale', format: '5×5 cm', finish: 'Mat', img: 'https://loremflickr.com/600/600/mosaic,hexagon,tile/all?lock=43' },
  { id: 5, name: 'Grès Cérame Anthracite', format: '30×60 cm', finish: 'Structuré', img: 'https://loremflickr.com/600/600/ceramic,tile,dark/all?lock=44' },
  { id: 6, name: 'Pierre Naturelle Beige', format: '40×40 cm', finish: 'Adouci', img: 'https://loremflickr.com/600/600/stone,natural,beige/all?lock=45' },
  { id: 7, name: 'Carrelage Bois Blanchi', format: '20×120 cm', finish: 'Mat', img: 'https://loremflickr.com/600/600/wood,floor,white/all?lock=46' },
  { id: 8, name: 'Carrelage Ardoise Noire', format: '45×45 cm', finish: 'Naturel', img: 'https://loremflickr.com/600/600/slate,tile,black/all?lock=47' },
];

export default function CarrelagePage() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const locale = useLocale();

  return (
    <>
      {/* Hero */}
      <div className="relative h-72 flex items-center justify-center bg-balnea-dark overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85"
          alt="Carrelage"
          fill
          className="object-cover opacity-40"
        />
        <div className="relative z-10 text-center">
          <p className="text-balnea-blue text-xs font-semibold tracking-widest uppercase mb-3">Collection</p>
          <h1 className="text-4xl md:text-5xl text-white font-light tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Carrelage &amp; Revêtements
          </h1>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-20 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeFilter === f
                  ? 'bg-balnea-blue text-white'
                  : 'border border-gray-300 text-gray-600 hover:border-balnea-blue hover:text-balnea-blue'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="group relative overflow-hidden rounded-sm cursor-pointer">
              <div className="relative aspect-square">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-balnea-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium border border-white px-4 py-2 rounded-sm text-sm">
                    Voir en showroom
                  </span>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-balnea-dark text-sm">{p.name}</h3>
                <p className="text-balnea-gray text-xs mt-1">{p.format}</p>
                <span className="inline-block mt-2 text-xs px-2 py-0.5 bg-balnea-light rounded-full text-balnea-gray">
                  {p.finish}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-balnea-light p-12 text-center rounded-sm">
          <p className="text-balnea-dark text-lg mb-2 font-medium" style={{ fontFamily: 'var(--font-display)' }}>
            Vous ne trouvez pas ce que vous cherchez ?
          </p>
          <p className="text-balnea-gray mb-6">
            Venez en showroom — plus de 500 références vous attendent. Parking gratuit !
          </p>
          <Link
            href={`/${locale}/contact`}
            className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-3 rounded-sm font-medium transition-colors"
          >
            Visiter notre showroom
          </Link>
        </div>
      </div>
    </>
  );
}
