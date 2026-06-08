'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

const images = [
  { url: 'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Salle de bain' },
  { url: 'https://images.pexels.com/photos/3765124/pexels-photo-3765124.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Douche italienne' },
  { url: 'https://images.pexels.com/photos/6585439/pexels-photo-6585439.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Carrelage mural' },
  { url: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Sol en pierre' },
  { url: 'https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Notre showroom' },
  { url: 'https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg?auto=compress&cs=tinysrgb&w=600&q=85', label: 'Baignoire îlot' },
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
