import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://www.distribuidoracity.com.ar'
const DEFAULT_IMAGE = 'https://placehold.co/1200x630/f97316/ffffff?text=Distribuidora+City&font=poppins'

export default function SeoHead({ title, description, path = '/', image = DEFAULT_IMAGE, jsonLd }) {
  const url = `${SITE_URL}${path}`
  const fullTitle = title.includes('Distribuidora City') ? title : `${title} | Distribuidora City`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="es_AR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
