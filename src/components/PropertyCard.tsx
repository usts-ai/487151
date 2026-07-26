import React from 'react';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  titre: string;
  adresse: string;
  statut: string;
  type: string;
  pieces: number;
  surface: number;
  image: string;
  prochainVisite: string;
  index: number;
}

const statusColor: Record<string, string> = {
  Occupée: 'bg-[#355E3B]/90 text-white',
  Disponible: 'bg-[#4A90E2]/90 text-white',
  'En visite': 'bg-[#D2B48C]/95 text-[#1a1a1a]',
  Maintenance: 'bg-[#7D7D7D]/90 text-white',
};

const PropertyCard: React.FC<PropertyCardProps> = ({
  titre,
  adresse,
  statut,
  type,
  pieces,
  surface,
  image,
  prochainVisite,
  index,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#121c16] shadow-xl shadow-black/20"
    >
      <div className="relative h-44 sm:h-52 overflow-hidden">
        <motion.img
          src={image}
          alt={titre}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121c16] via-[#121c16]/20 to-transparent" />
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
            statusColor[statut] || 'bg-white/20 text-white'
          }`}
        >
          {statut}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white/90 border border-white/10">
          {type}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#D2B48C] transition-colors">
          {titre}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-white/50 line-clamp-1">{adresse}</p>

        <div className="mt-4 flex flex-wrap gap-2 text-[11px] sm:text-xs text-white/70">
          <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1">
            {pieces} pièces
          </span>
          <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1">
            {surface} m²
          </span>
          <span className="rounded-lg bg-[#4A90E2]/15 border border-[#4A90E2]/25 px-2.5 py-1 text-[#7EB6E8]">
            Visite {prochainVisite}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default PropertyCard;
