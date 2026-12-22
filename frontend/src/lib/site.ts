/** Public address of the site. Set NEXT_PUBLIC_SITE_URL on Vercel when the site gets its own domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://soberana-v2.vercel.app').replace(/\/+$/, '');

export const PHONE_DISPLAY = '(61) 3399-6013';
export const PHONE_E164 = '+556133996013';

/** Every WhatsApp link on the site uses this, with a first message already written. */
export const WHATSAPP_URL = `https://wa.me/5561999887543?text=${encodeURIComponent('Olá! Vim pelo site e gostaria de falar com a Soberana.')}`;
