import WhatsAppIcon from '../WhatsAppIcon'
import { buildWhatsappUrl } from '../../utils/whatsapp'

/** Sticky bottom CTA bar shown on mobile in category/product pages, on top of the general floating button. */
export default function StickyMobileCTA({ mensaje, label = 'Consultar por WhatsApp' }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] sm:hidden">
      <a href={buildWhatsappUrl(mensaje)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
        <WhatsAppIcon size={18} /> {label}
      </a>
    </div>
  )
}
