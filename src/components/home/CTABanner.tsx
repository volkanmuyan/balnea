'use client';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

export default function CTABanner() {
  const t = useTranslations('cta');
  const locale = useLocale();

  return (
    <section className="bg-balnea-darker py-24 px-6 relative overflow-hidden">
      <svg
        viewBox="0 0 100 130"
        fill="currentColor"
        className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 w-96 h-96 text-balnea-blue"
      >
        <path d="M50 0 C50 0 5 60 5 85 C5 110 25 125 50 125 C75 125 95 110 95 85 C95 60 50 0 50 0Z" />
      </svg>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            {t('title')}
          </h2>
          <p className="text-white/60 text-lg">{t('subtitle')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 shrink-0"
        >
          <Link
            href={`/${locale}/contact`}
            className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-4 rounded-sm font-medium transition-colors text-center"
          >
            {t('appointment')}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="border border-white/40 hover:border-white text-white px-8 py-4 rounded-sm font-medium transition-colors text-center"
          >
            {t('contact')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
