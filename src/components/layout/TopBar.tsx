import { MapPin, Phone, Clock } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-10 bg-balnea-darker border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-white/60 text-xs">
          <MapPin size={12} className="text-balnea-blue shrink-0" />
          <span>Rue de l&apos;Exemple 42, 1000 Bruxelles</span>
        </div>
        <div className="hidden sm:flex items-center gap-5 text-white/60 text-xs">
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-balnea-blue shrink-0" />
            Lun–Sam 9h–18h &nbsp;·&nbsp; Dim 10h–17h
          </span>
          <a href="tel:+3220000000" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone size={12} className="text-balnea-blue shrink-0" />
            +32 (0)2 000 00 00
          </a>
        </div>
        {/* Mobile: phone only */}
        <a href="tel:+3220000000" className="sm:hidden flex items-center gap-1.5 text-white/60 text-xs hover:text-white transition-colors">
          <Phone size={12} className="text-balnea-blue" />
          +32 (0)2 000 00 00
        </a>
      </div>
    </div>
  );
}
