/** Site-wide facts. Change them here and nowhere else. */
export const site = {
  url: 'https://aoalhazmi.com',
  name: { en: 'Abdullah Alhazmi', ar: 'عبدالله الحازمي' },
  // No email address on purpose: contact is the Netlify form only (messages go to the notification address set in the Netlify UI).
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ao-alhazmi' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Avdullahh' },
  ],
} as const;
