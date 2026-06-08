'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=1920&q=90"
        alt="Luxury bathroom"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-balnea-dark/70" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0 }}>
          <Image src="/logotrans.png" alt="Balnea" width={240} height={72} className="mx-auto object-contain h-16 w-auto mb-8" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl text-balnea-white font-bold leading-tight mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t('tagline')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl text-white/70 mb-10"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href={`/${locale}/carrelage`}
            className="bg-balnea-blue hover:bg-balnea-blueDark text-white px-8 py-4 rounded-sm font-medium transition-colors"
          >
            {t('cta_products')}
          </Link>
          <Link
            href={`/${locale}/showroom`}
            className="border border-white/50 hover:border-white text-white px-8 py-4 rounded-sm font-medium transition-colors"
          >
            {t('cta_showroom')}
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
