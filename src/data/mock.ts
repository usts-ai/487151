export const stats = [
  { id: 'props', label: 'Propriétés actives', value: 48, suffix: '', delta: '+6 ce mois', tone: 'emerald' as const },
  { id: 'visits', label: 'Visites planifiées', value: 23, suffix: '', delta: '12 cette semaine', tone: 'sky' as const },
  { id: 'incidents', label: 'Incidents ouverts', value: 7, suffix: '', delta: '-3 vs hier', tone: 'amber' as const },
  { id: 'clients', label: 'Clients suivis', value: 156, suffix: '', delta: '+18 nouveaux', tone: 'sand' as const },
];

export const visitsByMonth = [
  { mois: 'Jan', visites: 18, incidents: 5 },
  { mois: 'Fév', visites: 22, incidents: 8 },
  { mois: 'Mar', visites: 31, incidents: 4 },
  { mois: 'Avr', visites: 27, incidents: 9 },
  { mois: 'Mai', visites: 35, incidents: 6 },
  { mois: 'Juin', visites: 42, incidents: 3 },
  { mois: 'Juil', visites: 38, incidents: 7 },
];

export const statusRepartition = [
  { name: 'Disponibles', value: 18, color: '#4A90E2' },
  { name: 'Occupées', value: 22, color: '#355E3B' },
  { name: 'En visite', value: 5, color: '#D2B48C' },
  { name: 'Maintenance', value: 3, color: '#7D7D7D' },
];

export const properties = [
  {
    id: 1,
    titre: 'Villa Horizon — Cannes',
    adresse: '12 Avenue des Pins, 06400 Cannes',
    statut: 'Occupée',
    type: 'Villa',
    pieces: 6,
    surface: 280,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '28 juil. 2026',
  },
  {
    id: 2,
    titre: 'Résidence Lumière — Lyon',
    adresse: '8 Rue de la République, 69002 Lyon',
    statut: 'Disponible',
    type: 'Appartement',
    pieces: 3,
    surface: 92,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '26 juil. 2026',
  },
  {
    id: 3,
    titre: 'Loft Atelier — Paris 11e',
    adresse: '45 Boulevard Voltaire, 75011 Paris',
    statut: 'En visite',
    type: 'Loft',
    pieces: 2,
    surface: 110,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '25 juil. 2026',
  },
  {
    id: 4,
    titre: 'Maison des Vignes — Bordeaux',
    adresse: '3 Chemin des Graves, 33000 Bordeaux',
    statut: 'Maintenance',
    type: 'Maison',
    pieces: 5,
    surface: 195,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '30 juil. 2026',
  },
  {
    id: 5,
    titre: 'Penthouse Azure — Nice',
    adresse: '22 Promenade des Anglais, 06000 Nice',
    statut: 'Occupée',
    type: 'Penthouse',
    pieces: 4,
    surface: 160,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '29 juil. 2026',
  },
  {
    id: 6,
    titre: 'Studio Étoile — Marseille',
    adresse: '17 Rue Paradis, 13001 Marseille',
    statut: 'Disponible',
    type: 'Studio',
    pieces: 1,
    surface: 38,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
    prochainVisite: '27 juil. 2026',
  },
];

export const upcomingVisits = [
  {
    id: 1,
    propriete: 'Loft Atelier — Paris 11e',
    client: 'Camille Dupont',
    date: "Aujourd'hui · 14:30",
    agent: 'Marc Lefèvre',
    photo: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    propriete: 'Résidence Lumière — Lyon',
    client: 'Sophie Martin',
    date: 'Demain · 10:00',
    agent: 'Léa Rousseau',
    photo: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    propriete: 'Studio Étoile — Marseille',
    client: 'Antoine Bernard',
    date: '27 juil. · 16:45',
    agent: 'Marc Lefèvre',
    photo: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    propriete: 'Villa Horizon — Cannes',
    client: 'Nadia El Amrani',
    date: '28 juil. · 11:15',
    agent: 'Claire Moreau',
    photo: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=400&q=80',
  },
];

export const incidents = [
  {
    id: 1,
    titre: 'Fuite salle de bain',
    propriete: 'Maison des Vignes — Bordeaux',
    priorite: 'Haute',
    statut: 'En cours',
    date: '24 juil. 2026',
  },
  {
    id: 2,
    titre: 'Chauffage défaillant',
    propriete: 'Résidence Lumière — Lyon',
    priorite: 'Moyenne',
    statut: 'Ouvert',
    date: '23 juil. 2026',
  },
  {
    id: 3,
    titre: 'Volet électrique bloqué',
    propriete: 'Penthouse Azure — Nice',
    priorite: 'Basse',
    statut: 'Résolu',
    date: '21 juil. 2026',
  },
  {
    id: 4,
    titre: 'Interphone hors service',
    propriete: 'Loft Atelier — Paris 11e',
    priorite: 'Moyenne',
    statut: 'En cours',
    date: '22 juil. 2026',
  },
];

export const navLinks = [
  { id: 'vue', label: "Vue d'ensemble" },
  { id: 'biens', label: 'Biens' },
  { id: 'visites', label: 'Visites' },
  { id: 'incidents', label: 'Incidents' },
];
