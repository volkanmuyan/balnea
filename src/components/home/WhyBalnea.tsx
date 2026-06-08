'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Building2, ParkingSquare, Truck, HeadphonesIcon, Star } from 'lucide-react';

const icons = [Building2, Building2, ParkingSquare, Truck, HeadphonesIcon, Star];

export default function WhyBalnea() {
  const t = useTranslations('why');

  const reasons = [
    { icon: 0, key: 'expertise', title: t('expertise'), desc: t('expertise_desc'), highlight: false },
    { icon: 1, key: 'showroom', title: t('showroom'), desc: t('showroom_desc'), highlight: false },
    { icon: 2, key: 'parking', title: t('parking'), desc: t('parking_desc'), highlight: true },
    { icon: 3, key: 'delivery', title: t('delivery'), desc: t('delivery_desc'), highlight: false },
    { icon: 4, key: 'aftersale', title: t('aftersale'), desc: t('aftersale_desc'), highlight: false },
    { icon: 5, key: 'brands', title: t('brands'), desc: t('brands_desc'), highlight: false },
  ];

  const stats = [
    { value: '500+', label: 'Références' },
    { value: '15+', label: "Ans d'expérience" },
    { value: '500m²', label: 'Showroom' },
    { value: '100%', label: 'Satisfaction' },
  ];

  return (
    <section className="bg-balnea-light py-24 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl text-balnea-dark text-center mb-16"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {t('title')}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-4">
        {reasons.map((reason, i) => {
          const Icon = icons[reason.icon];
          return (
            <motion.div
              key={reason.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={reason.highlight
                ? 'bg-white border-2 border-balnea-blue rounded-sm p-6'
                : 'p-6'
              }
            >
              <div className="w-12 h-12 rounded-full bg-balnea-blue/10 flex items-center justify-center mb-4">
                {reason.key === 'parking'
                  ? <span className="text-balnea-blue font-bold text-xl">🅿</span>
                  : <Icon size={22} className="text-balnea-blue" />
                }
              </div>
              <h3 className="font-semibold text-balnea-dark mb-2">{reason.title}</h3>
              <p className="text-balnea-gray text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Stats bar */}
      <div className="bg-balnea-dark text-white py-12 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center rounded-sm max-w-5xl mx-auto px-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <p className="text-4xl font-bold text-balnea-blue mb-2">{stat.value}</p>
            <p className="text-sm text-white/60">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
