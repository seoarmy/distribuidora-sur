import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FaqAccordion({ items, startIndex = 0 }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="divide-y divide-black/5 rounded-xl border border-black/5 bg-white">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-[var(--color-dark)]">
                {startIndex + i + 1}. {item.pregunta}
              </span>
              <ChevronDown
                size={20}
                className={`shrink-0 text-[var(--color-primary)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--color-muted)]">{item.respuesta}</p>}
          </div>
        )
      })}
    </div>
  )
}
