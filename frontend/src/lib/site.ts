/** Public address of the site. Set NEXT_PUBLIC_SITE_URL on Vercel when the site gets its own domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://soberana-v2.vercel.app').replace(/\/+$/, '');

export const PHONE_DISPLAY = '(61) 3399-6013';
export const PHONE_E164 = '+556133996013';

export const CONTACT_EMAIL = 'gruposoberanadf@gmail.com';

const WHATSAPP_NUMBER = '5561999887543';

/** Link that opens a WhatsApp chat with the company, with the message already written. */
export const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Same chat straight in WhatsApp Web, without the "open app" page that wa.me shows on computers. */
export const whatsappWebUrl = (message: string) =>
	`https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

/** Default WhatsApp link used across the site. */
export const WHATSAPP_URL = whatsappUrl('Olá! Vim pelo site e gostaria de falar com a Soberana.');
