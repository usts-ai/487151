import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { motion } from 'framer-motion';
import { visitsByMonth, statusRepartition } from '../data/mock';

const tooltipStyle = {
  backgroundColor: '#0f1a14',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 12,
  color: '#fff',
  fontSize: 12,
};

export const VisitsChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-sm h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">
            Activité mensuelle
          </h3>
          <p className="text-xs sm:text-sm text-white/50 mt-1">
            Visites planifiées et incidents déclarés
          </p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-white/70">
            <span className="h-2 w-2 rounded-full bg-[#4A90E2]" /> Visites
          </span>
          <span className="flex items-center gap-1.5 text-white/70">
            <span className="h-2 w-2 rounded-full bg-[#D2B48C]" /> Incidents
          </span>
        </div>
      </div>
      <div className="h-56 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={visitsByMonth} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="gradVisites" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4A90E2" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#4A90E2" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradIncidents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D2B48C" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#D2B48C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="mois" tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="visites" stroke="#4A90E2" strokeWidth={2.5} fill="url(#gradVisites)" />
            <Area type="monotone" dataKey="incidents" stroke="#D2B48C" strokeWidth={2.5} fill="url(#gradIncidents)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export const StatusChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-sm h-full"
    >
      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
        Répartition des biens
      </h3>
      <p className="text-xs sm:text-sm text-white/50 mt-1 mb-4">
        Statut actuel du portefeuille
      </p>
      <div className="h-48 sm:h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusRepartition}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={4}
              stroke="transparent"
            >
              {statusRepartition.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {statusRepartition.map((s) => (
          <div key={s.name} className="flex items-center gap-2 text-xs text-white/70">
            <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
            <span className="truncate">{s.name}</span>
            <span className="ml-auto font-semibold text-white">{s.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
