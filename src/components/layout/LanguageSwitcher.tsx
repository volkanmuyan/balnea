'use client';
import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';

const locales = ['fr', 'nl', 'en'] as const;

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const switchLocale = (locale: string) => {
    const segments = pathname.split('/');
    segments[1] = locale;
    router.push(segments.join('/'));
  };

  return (
    <div className="flex gap-1">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => switchLocale(locale)}
          className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-all uppercase tracking-wider cursor-pointer ${
            currentLocale === locale
              ? 'bg-balnea-blue text-white border-balnea-blue'
              : 'text-white/60 border-white/30 hover:border-white/60 hover:text-white'
          }`}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
