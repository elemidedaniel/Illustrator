export const profile = {
  name: 'Elemide Daniel',
  location: 'Lagos, Nigeria',
  // Set VITE_CONTACT_EMAIL in .env or in Vercel. The email row stays hidden while empty.
  email: import.meta.env.VITE_CONTACT_EMAIL ?? '',
  phone: { label: '0906 920 6248', dial: '+2349069206248' },
  // Same number in international format, digits only. Set to '' if it is not on WhatsApp.
  whatsapp: '2349069206248',
  links: [
    { label: 'Behance', href: 'https://www.behance.net/elemidedaniel' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/danielelemide' },
  ],
  bio: [
    'I’m Elemide Daniel, an illustrator in Lagos, Nigeria, with four years of freelance experience.',
    'I like making complicated things easy to read: how a machine fits together, what to do at each step, or what a product looks like from the inside. I also draw characters and portraits.',
    'I’m also a frontend developer and AI engineer.',
  ],
  // Add the software you really use, e.g. ['Adobe Illustrator']. The section stays hidden while empty.
  tools: [],
}
