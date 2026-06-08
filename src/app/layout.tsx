import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Balnea — L'art du bain & carrelage",
  description: "Showroom spécialisé en carrelage et salle de bain. 500m² d'exposition, parking gratuit.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
