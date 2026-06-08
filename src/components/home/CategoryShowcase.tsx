'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

export default function CategoryShowcase() {
  const t = useTranslations('categories');
  const locale = useLocale();

  const tilesSubs = [t('tiles_sub1'), t('tiles_sub2'), t('tiles_sub3'), t('tiles_sub4')];
  const bathroomSubs = [t('bathroom_sub1'), t('bathroom_sub2'), t('bathroom_sub3'), t('bathroom_sub4')];

  return (
    <>
      {/* Section 1: Tiles — image left, text right */}
      <section className="flex flex-col md:flex-row bg-white">
        <motion.div
          className="relative md:w-1/2 min-h-[400px] md:min-h-[600px]"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&q=85"
            alt="Carrelage"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          className="md:w-1/2 flex items-center py-16 md:py-24 px-8 md:px-20 text-balnea-dark"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div>
            <p className="text-balnea-blue text-sm font-semibold tracking-widest uppercase mb-4">
              Carrelage & Revêtements
            </p>
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              {t('tiles_title')}
            </h2>
            <p className="text-balnea-gray leading-relaxed mb-8">{t('tiles_desc')}</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {tilesSubs.map((sub) => (
                <div key={sub} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-balnea-blue shrink-0" />
                  <span className="text-sm text-balnea-dark/80">{sub}</span>
                </div>
              ))}
            </div>
            <Link
              href={`/${locale}/carrelage`}
              className="border-b-2 border-balnea-blue text-balnea-blue hover:text-balnea-blueDark font-medium transition-colors"
            >
              {t('tiles_cta')} →
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Section 2: Bathroom — text left, image right */}
      <section className="flex flex-col md:flex-row-reverse bg-balnea-light">
        <motion.div
          className="relative md:w-1/2 min-h-[400px] md:min-h-[600px]"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=800&q=85"
            alt="Salle de bain"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          className="md:w-1/2 flex items-center py-16 md:py-24 px-8 md:px-20 text-balnea-dark"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div>
            <p className="text-balnea-blue text-sm font-semibold tracking-widest uppercase mb-4">
              Salle de Bain
            </p>
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              {t('bathroom_title')}
            </h2>
            <p className="text-balnea-gray leading-relaxed mb-8">{t('bathroom_desc')}</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {bathroomSubs.map((sub) => (
                <div key={sub} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-balnea-blue shrink-0" />
                  <span className="text-sm text-balnea-dark/80">{sub}</span>
                </div>
              ))}
            </div>
            <Link
              href={`/${locale}/salle-de-bain`}
              className="border-b-2 border-balnea-blue text-balnea-blue hover:text-balnea-blueDark font-medium transition-colors"
            >
              {t('bathroom_cta')} →
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
