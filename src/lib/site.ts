// Datos de contacto de Power Meals.
// Si cambia algún dato, se cambia aquí y se actualiza en todo el sitio.

// Dirección del sitio publicado (cambiar cuando haya dominio propio)
export const SITE_URL = "https://powermeals.netlify.app";

export const WHATSAPP_NUMBER = "526651778000"; // 52 (México) + número a 10 dígitos
export const EMAIL = "powermeals.mx@hotmail.com";
export const INSTAGRAM_URL = "https://instagram.com/_powermeals";
export const FACEBOOK_URL = "https://www.facebook.com/share/1DZpHeQdhx/";

// Enlace de la hoja de Google con el menú y precios.
// La hoja debe estar compartida como "Cualquier persona con el enlace → Lector".
// Si se deja vacío se usan los datos de src/data/fallback.ts
export const SHEET_URL: string = "https://docs.google.com/spreadsheets/d/1lMcO8uSl8vJ11G5XbBE9oF-dRuvjPK04kSCNf2Ha2so/edit?usp=sharing";

// Mensaje que aparece escrito al abrir WhatsApp
export const WHATSAPP_MESSAGE = "¡Hola! Me gustaría saber más sobre los meal preps";

// Arma el enlace de WhatsApp con el mensaje ya escrito
export function whatsappLink(message: string = WHATSAPP_MESSAGE){
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Secciones del menú de navegación (se usan en Navigation y Footer)
export const NAV_LINKS = [
    { href: "#about", label: "Nosotros" },
    { href: "#benefits", label: "Beneficios" },
    { href: "#plans", label: "Planes" },
    { href: "#menu", label: "Menú" },
    { href: "#contact", label: "Contacto" },
];
