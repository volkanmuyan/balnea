'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

const images = [
  { url: 'https://loremflickr.com/600/700/bathroom,luxury/all?lock=30', label: 'Salle de bain' },
  { url: 'https://loremflickr.com/600/500/shower,modern/all?lock=31', label: 'Douche italienne' },
  { url: 'https://loremflickr.com/600/600/tile,wall,ceramic/all?lock=32', label: 'Carrelage mural' },
  { url: 'https://loremflickr.com/600/800/floor,stone,natural/all?lock=33', label: 'Sol en pierre' },
  { url: 'https://loremflickr.com/600/500/interior,showroom,design/all?lock=34', label: 'Notre showroom' },
  { url: 'https://loremflickr.com/600/650/bathtub,freestanding/all?lock=35', label: 'Baignoire îlot' },
];

export default function InspirationSection() {
  const t = useTranslations('inspiration');
  const locale = useLocale();

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-light text-balnea-dark tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t('title')}
          </motion.h2>
          <Link href={`/${locale}/realisations`} className="text-balnea-blue hover:text-balnea-blueDark font-medium text-sm transition-colors">
            {t('see_all')} →
          </Link>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="relative overflow-hidden rounded-sm group mb-4 break-inside-avoid"
            >
              <div className="relative w-full aspect-[4/5]">
                <Image
                  src={img.url}
                  alt={img.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-balnea-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium">{img.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
