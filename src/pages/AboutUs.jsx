import { MapPin, Clock, ShieldCheck } from 'lucide-react'
import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import SectionReveal from '../components/SectionReveal'
import FinalCta from '../components/FinalCta'
import negocio from '../data/negocio.json'
import { whatsappMensajeGeneral } from '../utils/whatsapp'

export default function AboutUs() {
  return (
    <>
      <SeoHead
        title="Quiénes somos"
        description="Conocé la historia de Distribuidora City, distribuidora mayorista de golosinas, bebidas y consumo diario con base en Temperley, Buenos Aires."
        path="/nosotros"
      />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Nosotros' }]} />

      <section className="section-padding">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl">Quiénes somos</h1>
            <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
              Distribuidora City nació en Temperley con un objetivo claro: ser el proveedor mayorista de confianza
              para kioscos, comercios y supermercados de la zona sur del Gran Buenos Aires. Con los años fuimos
              ampliando nuestro catálogo hasta cubrir golosinas, bebidas saborizadas, productos nacionales,
              importados y artículos de consumo diario.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
              Trabajamos día a día con dueños de kioscos, almacenes y minimercados de Temperley, Lomas de Zamora,
              Banfield y Adrogué, entendiendo que cada comercio necesita stock permanente, precios claros y una
              respuesta rápida cuando falta mercadería.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
              Lo que nos diferencia es la atención personalizada: cada pedido se coordina directamente por
              WhatsApp con nuestro equipo, sin intermediarios ni procesos complicados.
            </p>
          </div>
          <img
            src="https://placehold.co/800x900/dc2626/ffffff?text=Distribuidora+City&font=poppins"
            alt="Equipo de Distribuidora City en su depósito de Temperley"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <SectionReveal className="section-padding bg-[var(--color-surface-alt)]">
        <div className="container-site grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <MapPin className="text-[var(--color-primary)]" size={28} />
            <p className="mt-3 font-semibold text-[var(--color-dark)]">Ubicación</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              {negocio.direccion.calle}, {negocio.direccion.localidad}, {negocio.direccion.provincia}
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <Clock className="text-[var(--color-primary)]" size={28} />
            <p className="mt-3 font-semibold text-[var(--color-dark)]">Horario de atención</p>
            {negocio.horario.map((h) => (
              <p key={h.dias} className="mt-1 text-sm text-[var(--color-muted)]">
                {h.dias}: {h.horas}
              </p>
            ))}
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <ShieldCheck className="text-[var(--color-primary)]" size={28} />
            <p className="mt-3 font-semibold text-[var(--color-dark)]">Compromiso</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Stock permanente, variedad y atención personalizada en cada pedido.</p>
          </div>
        </div>
      </SectionReveal>

      <FinalCta title="Sumate a los comercios que ya trabajan con nosotros" mensaje={whatsappMensajeGeneral()} />
    </>
  )
}
