import negocio from '../data/negocio.json'

/**
 * Builds a wa.me link with a pre-filled, URL-encoded message.
 * Centralized here so every CTA on the site sends a consistent, context-aware message.
 */
export function buildWhatsappUrl(mensaje) {
  const texto = encodeURIComponent(mensaje)
  return `https://wa.me/${negocio.whatsapp}?text=${texto}`
}

export function whatsappMensajeProducto(nombreProducto) {
  return `Hola! Quiero consultar disponibilidad y precio de: ${nombreProducto}`
}

export function whatsappMensajeCategoria(nombreCategoria) {
  return `Hola! Quiero consultar el catálogo de ${nombreCategoria}`
}

export function whatsappMensajeGeneral() {
  return 'Hola! Quiero consultar el catálogo de Distribuidora City'
}
