import { Route, Routes } from 'react-router-dom'
import { StoreProvider, useStore } from './context/StoreContext'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import BagDrawer from './components/BagDrawer'
import Toast from './components/Toast'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

function Layout() {
  const { quickView } = useStore()
  return (
    <div id="top" className={quickView ? 'is-blurred' : ''}>
      <ScrollToTop />
      <Header />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ProductModal />
      <BagDrawer />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Layout />
    </StoreProvider>
  )
}
