import { siteConfig } from "../config/site.config";

export function whatsappUrl(message = "Hola, quisiera recibir información sobre La Salamanca.") {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function ticketWhatsappUrl() {
  return whatsappUrl(
    `Hola, quisiera información para comprar entradas para ${siteConfig.eventName}.`
  );
}

export function shareWhatsappUrl() {
  const message = `Te invito a ${siteConfig.eventName}, de ${siteConfig.institution}. ${siteConfig.dateLabel}, ${siteConfig.time} h, en ${siteConfig.venue}. Entradas: ${siteConfig.ticketPrice}. Consultas: https://wa.me/${siteConfig.whatsappNumber}`;
  return `https://wa.me/?text=${encodeURIComponent(message + " " + window.location.href)}`;
}
