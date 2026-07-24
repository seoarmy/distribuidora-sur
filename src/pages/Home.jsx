import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, ShieldCheck, Clock3, PackageCheck, Users, Sparkles } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import SeoHead from '../components/SeoHead'
import SectionReveal from '../components/SectionReveal'
import ProductCard from '../components/ProductCard'
import FaqAccordion from '../components/FaqAccordion'
import FinalCta from '../components/FinalCta'
import categorias from '../data/categorias.json'
import productos from '../data/productos.json'
import negocio from '../data/negocio.json'
import { buildWhatsappUrl, whatsappMensajeGeneral } from '../utils/whatsapp'

const destacados = productos.filter((p) => p.destacado).slice(0, 8)
const faqsHome = negocio.faqsGenerales.flatMap((g) => g.preguntas).slice(0, 4)

const porQueElegirnos = [
  { icon: PackageCheck, titulo: 'Stock permanente', texto: 'Reposición constante para que tu comercio nunca se quede sin lo que más vende.' },
  { icon: Sparkles, titulo: 'Nacionales e importados', texto: 'Mix completo de marcas locales y productos importados para diferenciarte.' },
  { icon: Truck, titulo: 'Envíos a la zona sur', texto: 'Cobertura en Temperley, Lomas de Zamora, Banfield, Adrogué y alrededores.' },
  { icon: Clock3, titulo: 'Respuesta rápida', texto: 'Consultás por WhatsApp y coordinamos tu pedido sin vueltas.' },
  { icon: ShieldCheck, titulo: 'Precios mayoristas claros', texto: 'Condiciones comerciales transparentes, sin sorpresas al momento de pagar.' },
  { icon: Users, titulo: 'Atención personalizada', texto: 'Un equipo que conoce tu comercio y te asesora en cada pedido.' },
]

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Distribuidora City',
    url: 'https://www.distribuidoracity.com.ar/',
  }

  return (
    <>
      <SeoHead
        title="Distribuidora City | Mayorista de golosinas y bebidas en Temperley"
        description="Distribuidora mayorista de golosinas, bebidas saborizadas, productos nacionales, importados y consumo diario en Temperley, Buenos Aires. Consultá por WhatsApp."
        path="/"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-surface-alt)] via-white to-white">
        <div className="container-site grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-full bg-[var(--color-secondary)]/10 px-4 py-1 text-sm font-semibold text-[var(--color-secondary)]"
            >
              Distribuidora mayorista en Temperley, Buenos Aires
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-4xl font-extrabold leading-tight text-[var(--color-dark)] sm:text-5xl lg:text-6xl"
            >
              Golosinas, bebidas y consumo diario <span className="text-[var(--color-primary)]">al por mayor</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-xl text-lg text-[var(--color-muted)]"
            >
              Abastecemos kioscos, comercios y supermercados de Temperley y la zona sur del Gran Buenos Aires con
              stock permanente y atención directa. Consultá tu pedido por WhatsApp y te respondemos al toque.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a href={buildWhatsappUrl(whatsappMensajeGeneral())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={20} /> Consultar por WhatsApp
              </a>
              <Link to="/productos" className="btn-outline">
                Ver catálogo completo
              </Link>
            </motion.div>
            <div className="mt-8 flex flex-wrap gap-3">
              {negocio.badges.map((badge) => (
                <span key={badge} className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[var(--color-muted)] shadow-sm ring-1 ring-black/5">
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <img
              src="https://placehold.co/900x900/ffedd5/111827?text=Distribuidora+City&font=poppins"
              alt="Góndola de golosinas y bebidas de Distribuidora City en Temperley"
              className="aspect-square w-full rounded-3xl object-cover shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Quiénes somos resumen */}
      <SectionReveal className="section-padding">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            {['f9fafb', 'ffedd5', 'dbeafe', 'fee2e2'].map((bg) => (
              <img
                key={bg}
                src={`https://placehold.co/500x500/${bg}/111827?text=Distribuidora+City&font=poppins`}
                alt="Depósito y equipo de Distribuidora City en Temperley"
                loading="lazy"
                className="aspect-square w-full rounded-xl object-cover shadow-md"
              />
            ))}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">Quiénes somos</h2>
            <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
              Distribuidora City es una distribuidora mayorista con base en Temperley, dedicada a abastecer a
              kioscos, comercios y supermercados de la zona sur del Gran Buenos Aires con golosinas, bebidas
              saborizadas, productos nacionales, importados y de consumo diario.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[var(--color-surface-alt)] p-4">
                <p className="text-2xl font-extrabold text-[var(--color-primary)]">+25</p>
                <p className="text-sm text-[var(--color-muted)]">categorías de productos activos</p>
              </div>
              <div className="rounded-xl bg-[var(--color-surface-alt)] p-4">
                <p className="text-2xl font-extrabold text-[var(--color-primary)]">Alta rotación</p>
                <p className="text-sm text-[var(--color-muted)]">nacionales e importados con stock renovado</p>
              </div>
            </div>
            <Link to="/nosotros" className="btn-outline mt-6 inline-flex">
              Conocer más sobre nosotros
            </Link>
          </div>
        </div>
      </SectionReveal>

      {/* Categorías */}
      <SectionReveal className="section-padding bg-[var(--color-surface-alt)]">
        <div className="container-site">
          <h2 className="text-center text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">Nuestras categorías</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[var(--color-muted)]">
            Explorá el catálogo completo por categoría y encontrá lo que tu comercio necesita.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((cat, i) => (
              <Link
                key={cat.slug}
                to={`/productos/${cat.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={`https://placehold.co/700x500/2563eb/ffffff?text=${encodeURIComponent(cat.nombre)}&font=poppins`}
                  alt={`${cat.nombre} al por mayor en Temperley`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-lg font-bold text-white">{cat.nombre}</p>
                  <span className="text-sm font-medium text-white/80">Ver productos →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Destacados */}
      <SectionReveal className="section-padding">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">Productos destacados</h2>
            <Link to="/productos" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
              Ver todo el catálogo →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {destacados.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Por qué elegirnos */}
      <SectionReveal className="section-padding bg-[var(--color-dark)] text-white">
        <div className="container-site">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">¿Por qué elegirnos?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {porQueElegirnos.map(({ icon: Icon, titulo, texto }) => (
              <div key={titulo} className="rounded-xl bg-white/5 p-6">
                <Icon size={28} className="text-[var(--color-primary-light)]" />
                <p className="mt-4 font-semibold">{titulo}</p>
                <p className="mt-1 text-sm text-white/60">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Testimonios */}
      <SectionReveal className="section-padding">
        <div className="container-site">
          <h2 className="text-center text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">Comercios que confían en nosotros</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {negocio.testimonios.map((t) => (
              <div key={t.nombre} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
                <p className="text-sm italic text-[var(--color-muted)]">&ldquo;{t.texto}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-[var(--color-dark)]">{t.nombre}</p>
                <p className="text-xs text-[var(--color-muted)]">{t.comercio}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* FAQs resumidas */}
      <SectionReveal className="section-padding bg-[var(--color-surface-alt)]">
        <div className="container-site max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">Preguntas frecuentes</h2>
          <div className="mt-8">
            <FaqAccordion items={faqsHome} />
          </div>
          <div className="mt-6 text-center">
            <Link to="/faqs" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
              Ver todas las preguntas →
            </Link>
          </div>
        </div>
      </SectionReveal>

      {/* Contacto resumido */}
      <FinalCta
        title="¿Listo para hacer tu pedido?"
        description="Escribinos por WhatsApp y armamos tu pedido de golosinas, bebidas y consumo diario en minutos."
        mensaje={whatsappMensajeGeneral()}
        secondaryLink={{ href: '/contacto', label: 'Ver datos de contacto' }}
      />
    </>
  )
}
