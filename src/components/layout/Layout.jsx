import { Helmet } from 'react-helmet-async'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import negocio from '../../data/negocio.json'

export default function Layout({ children }) {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: negocio.nombre,
    description: negocio.descripcionCorta,
    telephone: negocio.telefono,
    email: negocio.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: negocio.direccion.calle,
      addressLocality: negocio.direccion.localidad,
      addressRegion: negocio.direccion.provincia,
      postalCode: negocio.direccion.cp,
      addressCountry: 'AR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: negocio.coordenadas.lat,
      longitude: negocio.coordenadas.lng,
    },
    openingHoursSpecification: negocio.horario.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.horas.split(' a ')[0],
      closes: h.horas.split(' a ')[1],
    })),
    sameAs: negocio.redes?.instagram ? [negocio.redes.instagram] : [],
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(localBusinessJsonLd)}</script>
      </Helmet>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
