import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import categorias from '../data/categorias.json'
import productos from '../data/productos.json'

const PAGE_SIZE = 12

export default function ProductsGrid() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoriaActiva = searchParams.get('categoria') || ''
  const [busqueda, setBusqueda] = useState('')
  const [visibles, setVisibles] = useState(PAGE_SIZE)

  const filtrados = useMemo(() => {
    return productos.filter((p) => {
      const matchCategoria = categoriaActiva ? p.categoria === categoriaActiva : true
      const matchBusqueda = busqueda ? p.nombre.toLowerCase().includes(busqueda.toLowerCase()) : true
      return matchCategoria && matchBusqueda
    })
  }, [categoriaActiva, busqueda])

  const masConsultados = productos.filter((p) => p.destacado).slice(0, 5)

  function setCategoria(slug) {
    setVisibles(PAGE_SIZE)
    if (!slug) {
      searchParams.delete('categoria')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ categoria: slug })
    }
  }

  return (
    <>
      <SeoHead
        title="Catálogo completo de productos mayoristas"
        description="Catálogo completo de Distribuidora City: golosinas, bebidas saborizadas, productos nacionales, importados y consumo diario al por mayor en Temperley, Buenos Aires."
        path="/productos"
      />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Productos' }]} />

      <section className="section-padding">
        <div className="container-site">
          <h1 className="text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl">Catálogo completo</h1>
          <p className="mt-2 max-w-2xl text-[var(--color-muted)]">
            Buscá por nombre o filtrá por categoría para encontrar rápido lo que tu comercio necesita.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value)
                  setVisibles(PAGE_SIZE)
                }}
                placeholder="Buscar producto por nombre..."
                className="w-full rounded-full border border-black/10 py-2.5 pl-10 pr-4 text-sm focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setCategoria('')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                !categoriaActiva ? 'bg-[var(--color-primary)] text-white' : 'bg-black/5 text-[var(--color-muted)] hover:bg-black/10'
              }`}
            >
              Todas
            </button>
            {categorias.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setCategoria(cat.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  categoriaActiva === cat.slug ? 'bg-[var(--color-primary)] text-white' : 'bg-black/5 text-[var(--color-muted)] hover:bg-black/10'
                }`}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_260px]">
            <div>
              {filtrados.length === 0 ? (
                <div className="rounded-xl border border-dashed border-black/15 p-14 text-center">
                  <p className="text-lg font-semibold text-[var(--color-dark)]">No encontramos productos con esa búsqueda</p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">Probá con otro nombre o consultanos directamente por WhatsApp.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
                    {filtrados.slice(0, visibles).map((p) => (
                      <ProductCard key={p.id} producto={p} />
                    ))}
                  </div>
                  {visibles < filtrados.length && (
                    <div className="mt-10 text-center">
                      <button onClick={() => setVisibles((v) => v + PAGE_SIZE)} className="btn-outline">
                        Cargar más productos
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-xl border border-black/5 bg-[var(--color-surface-alt)] p-5">
                <p className="text-sm font-semibold text-[var(--color-dark)]">Categorías</p>
                <ul className="mt-3 space-y-2">
                  {categorias.map((cat) => (
                    <li key={cat.slug} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={categoriaActiva === cat.slug}
                        onChange={() => setCategoria(categoriaActiva === cat.slug ? '' : cat.slug)}
                        className="accent-[var(--color-primary)]"
                      />
                      <span className="text-sm text-[var(--color-muted)]">{cat.nombre}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm font-semibold text-[var(--color-dark)]">Más consultados</p>
                <ul className="mt-3 space-y-3">
                  {masConsultados.map((p) => (
                    <li key={p.id} className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
                      <img src={p.imagenes[0]} alt={p.nombre} loading="lazy" className="h-10 w-10 rounded-lg object-cover" />
                      <span className="line-clamp-2">{p.nombre}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
