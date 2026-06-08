import HeroSection from '@/components/home/HeroSection';
import ServicesGrid from '@/components/home/ServicesGrid';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import WhyBalnea from '@/components/home/WhyBalnea';
import InspirationSection from '@/components/home/InspirationSection';
import CTABanner from '@/components/home/CTABanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const titles: Record<string, string> = {
    fr: "Balnea — L'art du bain & carrelage | Showroom Bruxelles",
    nl: 'Balnea — De kunst van bad & tegel | Showroom Brussel',
    en: 'Balnea — The art of bath & tile | Brussels Showroom',
  };
  return {
    title: titles[locale] ?? titles.fr,
    description:
      "Showroom spécialisé en carrelage et salle de bain. 500m² d'exposition, parking gratuit, équipe experte.",
    openGraph: {
      title: titles[locale] ?? titles.fr,
      images: ['/images/og-balnea.jpg'],
    },
  };
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <CategoryShowcase />
      <WhyBalnea />
      <InspirationSection />
      <CTABanner />
    </>
  );
}
