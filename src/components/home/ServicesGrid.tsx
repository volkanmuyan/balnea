'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Bath, Grid2X2, Wrench, Palette, ArrowRight } from 'lucide-react';

const icons = [Bath, Grid2X2, Wrench, Palette];

export default function ServicesGrid() {
  const t = useTranslations('services');

  const services = [
    { icon: 0, title: t('bathroom_full'), desc: t('bathroom_desc') },
    { icon: 1, title: t('tiles'), desc: t('tiles_desc') },
    { icon: 2, title: t('installation'), desc: t('installation_desc') },
    { icon: 3, title: t('design'), desc: t('design_desc') },
  ];

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
  };

  return (
    <section className="bg-balnea-dark py-24 px-6">
      <h2 className="text-4xl text-balnea-white text-center mb-16" style={{ fontFamily: 'var(--font-display)' }}>
        {t('title')}
      </h2>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
      >
        {services.map((service, i) => {
          const Icon = icons[service.icon];
          return (
            <motion.div
              key={i}
              variants={item}
              className="bg-balnea-darker border border-white/10 hover:border-balnea-blue p-8 rounded-sm transition-all group cursor-pointer"
            >
              <Icon size={40} className="text-balnea-blue" />
              <h3 className="text-lg font-semibold text-white mt-4 mb-2">{service.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-4">{service.desc}</p>
              <span className="text-balnea-blue opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-sm font-medium">
                En savoir plus <ArrowRight size={14} />
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
