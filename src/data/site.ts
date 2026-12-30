// One place for the contact details and links used across the site.
export const email = import.meta.env.PUBLIC_CONTACT_EMAIL ?? 'contact@sarasvi.site';
export const phone = { label: '+91 92260 02903', href: 'tel:+919226002903' };
export const whatsapp = 'https://wa.me/919226002903';
export const loginUrl = import.meta.env.PUBLIC_DASHBOARD_URL || 'https://dashboard.sarasvi.site';

const demo = '/features/#book-demo';
// Set these two when the apps are listed; until then every download button opens the free-trial form.
export const playStoreUrl = import.meta.env.PUBLIC_PLAY_STORE_URL || demo;
export const appStoreUrl = import.meta.env.PUBLIC_APP_STORE_URL || demo;
export const downloadUrl = import.meta.env.PUBLIC_PLAY_STORE_URL || demo;

// "Follow Us" icons. Only accounts with a URL are shown (icon names: src/data/icons.json).
export const socials = [
  { icon: 'youtube', label: 'YouTube', href: '' },
  { icon: 'facebook', label: 'Facebook', href: '' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/nmt_solution/' },
  { icon: 'x', label: 'X', href: '' },
  { icon: 'whatsapp', label: 'WhatsApp', href: whatsapp },
].filter((s) => s.href);
