import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#0a120e]">
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#4A90E2]/20 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#355E3B]/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-display text-2xl font-bold text-white mb-3">PropPulse</div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Pilotez vos résidences à distance : visites, incidents et clients, en un tableau de bord fluide.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#D2B48C] uppercase tracking-wider mb-4">
              Produit
            </h4>
            <ul className="space-y-2">
              {['Tableau de bord', 'Biens immobiliers', 'Visites & photos', 'Incidents'].map((item) => (
                <li key={item}>
                  <a
                    href="#vue"
                    className="group inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
                  >
                    <span className="h-px w-0 bg-[#4A90E2] transition-all group-hover:w-3" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#D2B48C] uppercase tracking-wider mb-4">
              Légal
            </h4>
            <ul className="space-y-2">
              {['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'].map((item) => (
                <li key={item}>
                  <a
                    href="#vue"
                    className="group inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
                  >
                    <span className="h-px w-0 bg-[#D2B48C] transition-all group-hover:w-3" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#D2B48C] uppercase tracking-wider mb-4">
              Réseaux
            </h4>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-white/80 bg-white/5 border border-white/10 hover:border-[#4A90E2]/50 hover:text-white hover:bg-[#4A90E2]/15 transition-colors"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-white/45">
            © 2026 PropPulse — Tous droits réservés
          </p>
          <p className="text-xs text-[#D2B48C]/70">
            Démo visuelle · Application de gestion de propriétés
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
