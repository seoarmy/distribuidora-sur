import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import FaqAccordion from '../components/FaqAccordion'
import FinalCta from '../components/FinalCta'
import negocio from '../data/negocio.json'
import { whatsappMensajeGeneral } from '../utils/whatsapp'

export default function Faqs() {
  const todas = negocio.faqsGenerales.flatMap((g) => g.preguntas)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: todas.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
    })),
  }

  let contador = 0

  return (
    <>
      <SeoHead
        title="Preguntas frecuentes"
        description="Resolvé tus dudas sobre pedidos, productos, envíos y pagos con Distribuidora City, mayorista en Temperley, Buenos Aires."
        path="/faqs"
        jsonLd={jsonLd}
      />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'FAQs' }]} />

      <section className="section-padding">
        <div className="container-site max-w-3xl">
          <h1 className="text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl">Preguntas frecuentes</h1>
          <p className="mt-3 text-[var(--color-muted)]">Todo lo que necesitás saber antes de hacer tu pedido mayorista.</p>

          <div className="mt-10 space-y-10">
            {negocio.faqsGenerales.map((grupo) => {
              const start = contador
              contador += grupo.preguntas.length
              return (
                <div key={grupo.categoria}>
                  <h2 className="mb-4 text-xl font-bold text-[var(--color-dark)]">{grupo.categoria}</h2>
                  <FaqAccordion items={grupo.preguntas} startIndex={start} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCta title="¿Tu pregunta no está acá?" mensaje={whatsappMensajeGeneral()} />
    </>
  )
}
