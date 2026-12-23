/** Public address of the site. Set NEXT_PUBLIC_SITE_URL on Vercel when the site gets its own domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://soberana-v2.vercel.app').replace(/\/+$/, '');

export const PHONE_DISPLAY = '(61) 3399-6013';
export const PHONE_E164 = '+556133996013';

export const CONTACT_EMAIL = 'gruposoberanadf@gmail.com';

/** Link that opens a WhatsApp chat with the company, with the message already written. */
export const whatsappUrl = (message: string) => `https://wa.me/5561999887543?text=${encodeURIComponent(message)}`;

/** Default WhatsApp link used across the site. */
export const WHATSAPP_URL = whatsappUrl('Olá! Vim pelo site e gostaria de falar com a Soberana.');
