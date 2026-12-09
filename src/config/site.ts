/** Site-wide facts. Change them here and nowhere else. */
export const site = {
  url: 'https://aoalhazmi.com',
  name: { en: 'Abdullah Alhazmi', ar: 'عبدالله الحازمي' },
  /** TODO(owner): contact email to publish. Left empty on purpose; nothing renders a mailto while empty. */
  email: '',
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ao-alhazmi' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Avdullahh' },
  ],
} as const;
