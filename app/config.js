// Configuración de la landing de Revvo.

// Número de WhatsApp con indicativo y sin "+" ni espacios (el mismo de vyntraorbit.com).
export const WHATSAPP_NUMBER = "573177686358";

export const DEMO_MESSAGE = "Hola, quiero una demo de Revvo";
export const demoUrl = (msg = DEMO_MESSAGE) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
export const DEMO_URL = demoUrl();

export const SITE_URL = "https://revvo.vyntraorbit.com";
export const ORBIX_URL = "https://orbix.vyntraorbit.com/concesionarios";

// El popup de demo envía al endpoint de correo de vyntraorbit.com (debe permitir este origen por CORS).
export const CONTACT_API = "https://vyntraorbit.com/api/contact";

export const CONTACT = {
  email: "vyntraorbit@gmail.com",
  whatsappLabel: "+57 317 768 6358",
  vyntraUrl: "https://vyntraorbit.com",
  privacyHref: "https://vyntraorbit.com/privacy",
};
