import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const ProductsGrid = lazy(() => import('./pages/ProductsGrid'))
const CategoryLandingPage = lazy(() => import('./pages/CategoryLandingPage'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const AboutUs = lazy(() => import('./pages/AboutUs'))
const Faqs = lazy(() => import('./pages/Faqs'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--color-primary)] border-t-transparent" />
    </div>
  )
}

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<ProductsGrid />} />
          <Route path="/productos/:categoria" element={<CategoryLandingPage />} />
          <Route path="/productos/:categoria/:slug" element={<ProductDetail />} />
          <Route path="/nosotros" element={<AboutUs />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
