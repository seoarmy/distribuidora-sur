import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon'
import { buildWhatsappUrl } from '../utils/whatsapp'

/** Standard closing CTA block reused at the end of every page — same color, padding and width everywhere. */
export default function FinalCta({ title, description, mensaje, secondaryLink }) {
  return (
    <section className="section-padding">
      <div className="container-site flex flex-col items-center gap-5 rounded-3xl bg-[var(--color-primary)] p-10 text-center text-white sm:p-16">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        {description && <p className="max-w-xl text-white/90">{description}</p>}
        <div className="flex flex-wrap justify-center gap-4">
          <a href={buildWhatsappUrl(mensaje)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon size={20} /> Consultar por WhatsApp
          </a>
          {secondaryLink && (
            <Link
              to={secondaryLink.href}
              className="rounded-full border-2 border-white px-6 py-3 font-heading font-semibold text-white hover:bg-white hover:text-[var(--color-primary)]"
            >
              {secondaryLink.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
