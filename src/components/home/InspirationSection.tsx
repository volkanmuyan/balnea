'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

const images = [
  { seed: 'bathroom1', label: 'Salle de bain', width: 600, height: 700 },
  { seed: 'bathroom2', label: 'Douche italienne', width: 600, height: 500 },
  { seed: 'tiles3', label: 'Carrelage mural', width: 600, height: 600 },
  { seed: 'tiles4', label: 'Sol en pierre', width: 600, height: 800 },
  { seed: 'showroom1', label: 'Notre showroom', width: 600, height: 500 },
  { seed: 'bathroom3', label: 'Baignoire îlot', width: 600, height: 650 },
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
            className="text-4xl text-balnea-dark"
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
              key={img.seed}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="relative overflow-hidden rounded-sm group mb-4 break-inside-avoid"
            >
              <div className="relative w-full" style={{ paddingBottom: `${(img.height / img.width) * 100}%` }}>
                <Image
                  src={`https://picsum.photos/seed/${img.seed}/${img.width}/${img.height}`}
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
