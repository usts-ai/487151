import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import PropertyCard from '../components/PropertyCard';
import { VisitsChart, StatusChart } from '../components/Charts';
import {
  stats,
  properties,
  upcomingVisits,
  incidents,
} from '../data/mock';

const priorityStyle: Record<string, string> = {
  Haute: 'bg-red-500/20 text-red-300 border-red-400/30',
  Moyenne: 'bg-[#D2B48C]/20 text-[#E8C9A0] border-[#D2B48C]/30',
  Basse: 'bg-white/10 text-white/60 border-white/15',
};

const incidentStatusStyle: Record<string, string> = {
  Ouvert: 'text-[#7EB6E8]',
  'En cours': 'text-[#E8C9A0]',
  Résolu: 'text-[#8FBC8F]',
};

const Dashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState('vue');
  const [filter, setFilter] = useState('Tous');
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const navigate = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filtered =
    filter === 'Tous' ? properties : properties.filter((p) => p.statut === filter);

  const filters = ['Tous', 'Disponible', 'Occupée', 'En visite', 'Maintenance'];

  return (
    <div className="min-h-screen bg-[#0a120e] text-white font-body overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-[70vh] bg-[radial-gradient(ellipse_at_top,_rgba(74,144,226,0.18),_transparent_55%)]" />
        <div className="absolute bottom-0 right-0 w-[60vw] h-[50vh] bg-[radial-gradient(ellipse_at_bottom_right,_rgba(53,94,59,0.25),_transparent_50%)]" />
      </div>

      <Header activeSection={activeSection} onNavigate={navigate} />

      <main className="relative z-10">
        <section
          ref={heroRef}
          id="vue"
          className="relative pt-24 sm:pt-28 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative overflow-hidden rounded-3xl border border-white/10 min-h-[340px] sm:min-h-[420px]">
            <motion.img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
              alt="Résidence moderne"
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a120e]/95 via-[#0a120e]/75 to-[#0a120e]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a120e] via-transparent to-transparent" />

            <motion.div style={{ y: titleY }} className="relative z-10 flex flex-col justify-end h-full min-h-[340px] sm:min-h-[420px] p-6 sm:p-10 lg:p-14">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-[#D2B48C] text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-3"
              >
                Tableau de bord propriétaire
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] max-w-2xl"
              >
                Vos biens,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A90E2] via-[#8FBC8F] to-[#D2B48C]">
                  sous contrôle
                </span>
                , à distance
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 sm:mt-5 max-w-lg text-sm sm:text-base text-white/65 leading-relaxed"
              >
                Suivez visites, incidents et portefeuille immobilier en temps réel — une expérience fluide conçue pour les propriétaires exigeants.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="mt-6 sm:mt-8 flex flex-wrap gap-3"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('biens')}
                  className="rounded-full bg-[#4A90E2] px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white shadow-lg shadow-[#4A90E2]/35"
                >
                  Explorer le portefeuille
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('incidents')}
                  className="rounded-full border border-white/20 bg-white/5 px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10 transition-colors"
                >
                  Voir les incidents
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
            {stats.map((s, i) => (
              <StatCard
                key={s.id}
                label={s.label}
                value={s.value}
                delta={s.delta}
                tone={s.tone}
                delay={0.1 + i * 0.08}
              />
            ))}
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            <div className="lg:col-span-3">
              <VisitsChart />
            </div>
            <div className="lg:col-span-2">
              <StatusChart />
            </div>
          </div>
        </section>

        <section id="biens" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 sm:py-12 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Portefeuille immobilier</h2>
              <p className="text-sm text-white/50 mt-1">
                Filtrez et explorez vos résidences connectées
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <motion.button
                  key={f}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors border ${
                    filter === f
                      ? 'bg-[#4A90E2] border-[#4A90E2] text-white'
                      : 'bg-white/5 border-white/10 text-white/65 hover:text-white hover:border-white/25'
                  }`}
                >
                  {f}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  <PropertyCard {...p} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div id="visites" className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold">Prochaines visites</h2>
                <p className="text-xs sm:text-sm text-white/50 mt-1">Planning & commentaires photo</p>
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-[#4A90E2] bg-[#4A90E2]/15 border border-[#4A90E2]/25 rounded-full px-3 py-1">
                {upcomingVisits.length} à venir
              </span>
            </div>
            <ul className="space-y-3">
              {upcomingVisits.map((v, i) => (
                <motion.li
                  key={v.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: 4 }}
                  className="flex gap-3 sm:gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#4A90E2]/30 hover:bg-white/[0.06] transition-colors cursor-default"
                >
                  <img
                    src={v.photo}
                    alt={v.propriete}
                    className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm sm:text-base text-white truncate">{v.propriete}</p>
                    <p className="text-xs text-white/50 mt-0.5 truncate">
                      {v.client} · Agent {v.agent}
                    </p>
                    <p className="text-xs text-[#D2B48C] mt-1.5 font-medium">{v.date}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <div id="incidents" className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold">Suivi des incidents</h2>
                <p className="text-xs sm:text-sm text-white/50 mt-1">Déclarations & notifications clients</p>
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-[#E8C9A0] bg-[#D2B48C]/15 border border-[#D2B48C]/25 rounded-full px-3 py-1">
                7 ouverts
              </span>
            </div>
            <ul className="space-y-3">
              {incidents.map((inc, i) => (
                <motion.li
                  key={inc.id}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: -4 }}
                  className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#D2B48C]/30 hover:bg-white/[0.06] transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm sm:text-base text-white">{inc.titre}</p>
                      <p className="text-xs text-white/50 mt-0.5 truncate">{inc.propriete}</p>
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border ${
                        priorityStyle[inc.priorite]
                      }`}
                    >
                      {inc.priorite}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className={`font-medium ${incidentStatusStyle[inc.statut]}`}>
                      {inc.statut}
                    </span>
                    <span className="text-white/40">{inc.date}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-12"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
              alt="Intérieur moderne"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a120e]/95 via-[#0a120e]/85 to-[#355E3B]/50" />
            <div className="relative z-10 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
                Rapports PDF & notifications en un clic
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
                Générez des bilans d&apos;activité, alertez vos clients et suivez chaque intervention — interface bilingue prête pour vos équipes.
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 rounded-full bg-[#D2B48C] px-6 py-3 text-sm font-bold text-[#0a120e] shadow-lg shadow-[#D2B48C]/30"
              >
                Générer un rapport
              </motion.button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
