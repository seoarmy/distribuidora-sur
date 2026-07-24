import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import negocio from '../data/negocio.json'
import { buildWhatsappUrl, whatsappMensajeGeneral } from '../utils/whatsapp'

const tiposConsulta = ['Nuevo pedido', 'Consulta de producto', 'Reclamo', 'Otro']

export default function Contact() {
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', tipo: tiposConsulta[0], mensaje: '', honeypot: '' })

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (form.honeypot) return
    // Formulario desacoplado: en esta entrega no hay backend, se conecta en la próxima etapa.
    setEnviado(true)
  }

  return (
    <>
      <SeoHead
        title="Contacto"
        description="Contactate con Distribuidora City: dirección en Temperley, WhatsApp, mail y horario de atención. Mayorista de golosinas, bebidas y consumo diario."
        path="/contacto"
      />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Contacto' }]} />

      <section className="section-padding">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl">Contacto</h1>
            <p className="mt-3 text-[var(--color-muted)]">Escribinos por WhatsApp o completá el formulario y te respondemos a la brevedad.</p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-[var(--color-primary)]" size={22} />
                <span className="text-[var(--color-muted)]">
                  {negocio.direccion.calle}, {negocio.direccion.localidad}, {negocio.direccion.provincia}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0 text-[var(--color-primary)]" size={22} />
                <span className="text-[var(--color-muted)]">{negocio.telefono}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-[var(--color-primary)]" size={22} />
                <span className="text-[var(--color-muted)]">{negocio.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 shrink-0 text-[var(--color-primary)]" size={22} />
                <span className="text-[var(--color-muted)]">
                  {negocio.horario.map((h) => (
                    <span key={h.dias} className="block">
                      {h.dias}: {h.horas}
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            <a href={buildWhatsappUrl(whatsappMensajeGeneral())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8">
              <WhatsAppIcon size={20} /> Consultar por WhatsApp
            </a>

            <div className="mt-8 overflow-hidden rounded-xl shadow-md">
              <iframe
                title="Mapa Distribuidora City Temperley"
                src={negocio.mapsEmbedUrl}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-black/5 bg-[var(--color-surface-alt)] p-6 sm:p-8">
            {enviado ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
                <p className="text-xl font-bold text-[var(--color-dark)]">¡Gracias por escribirnos!</p>
                <p className="text-[var(--color-muted)]">Recibimos tu consulta. También podés escribirnos directo por WhatsApp para una respuesta más rápida.</p>
                <a href={buildWhatsappUrl(whatsappMensajeGeneral())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3">
                  <WhatsAppIcon size={20} /> Ir a WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot anti-spam: campo oculto para bots, invisible para usuarios reales */}
                <input
                  type="text"
                  name="honeypot"
                  value={form.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--color-muted)]">Nombre</label>
                  <input
                    required
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--color-muted)]">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--color-muted)]">Teléfono</label>
                  <input
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--color-muted)]">Tipo de consulta</label>
                  <select
                    name="tipo"
                    value={form.tipo}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                  >
                    {tiposConsulta.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--color-muted)]">Mensaje</label>
                  <textarea
                    required
                    rows={4}
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Send size={18} /> Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
