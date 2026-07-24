import { useState } from 'react'
import { X, Send } from 'lucide-react'
import WhatsAppIcon from '../WhatsAppIcon'
import { buildWhatsappUrl, whatsappMensajeGeneral } from '../../utils/whatsapp'

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const [mensaje, setMensaje] = useState(whatsappMensajeGeneral())

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3 sm:right-6">
      {open && (
        <div className="w-72 rounded-xl border border-black/5 bg-white p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-[var(--color-dark)]">Distribuidora City</p>
            <button onClick={() => setOpen(false)} aria-label="Cerrar chat">
              <X size={18} className="text-[var(--color-muted)]" />
            </button>
          </div>
          <p className="mb-3 text-xs text-[var(--color-muted)]">
            Escribinos y te respondemos a la brevedad. Podés editar el mensaje antes de enviarlo.
          </p>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={3}
            className="mb-3 w-full resize-none rounded-lg border border-black/10 p-2 text-sm focus:border-[var(--color-primary)] focus:outline-none"
          />
          <a
            href={buildWhatsappUrl(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full"
          >
            <Send size={16} /> Enviar por WhatsApp
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-whatsapp)] text-white shadow-xl transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X size={26} /> : <WhatsAppIcon size={28} />}
      </button>
    </div>
  )
}
