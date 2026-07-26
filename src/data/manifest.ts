import type { CatalogManifest } from '../types/catalog';

export const catalogManifest: CatalogManifest = {
  siteTitle: 'App Hub',
  siteDescription:
    'A personal portal for launching utility apps, trackers, and bookmarks.',
  apps: [
    {
      id: 'mail-cleaner',
      title: 'Mail Cleaner',
      description:
        'Self-hosted inbox triage with Docker and Google API keys. Source is public; host it yourself.',
      iconName: 'Mail',
      pathOrUrl: 'https://github.com/apcorc/mail-cleaner',
      tags: ['productivity', 'email', 'self-hosted'],
      requiresAuth: false,
      isExternal: true,
    },
    {
      id: 'dv-train-tracker',
      title: 'Derail Valley Train Tracker',
      description:
        'Track locomotive power, consist cars, delivery jobs, and timers for Derail Valley.',
      iconName: 'TrainFront',
      pathOrUrl: '/dv-train-tracker',
      githubUrl: 'https://github.com/apcorc/dv-train-tracker',
      tags: ['gaming', 'tracking', 'utilities'],
      requiresAuth: false,
    },
    {
      id: 'pab-part-out',
      title: 'LEGO PAB Part-Out',
      description:
        'Order retired-set pieces via Pick a Brick and BrickLink. Upload a BoM and CSV pick lists to generate the remaining elements still needed.',
      iconName: 'Blocks',
      pathOrUrl: '/pab-part-out',
      githubUrl: 'https://github.com/apcorc/pab-part-out',
      tags: ['hobbies', 'lego', 'utilities'],
      requiresAuth: false,
    },
  ],
};
