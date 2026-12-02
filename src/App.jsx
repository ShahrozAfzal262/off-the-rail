import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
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
        <Outlet />
      </main>
      <Footer />
      <ProductModal />
      <BagDrawer />
      <Toast />
    </div>
  )
}

// A data router: needed for the shirt-flying page transitions
const router = createBrowserRouter([
  {
    element: (
      <StoreProvider>
        <Layout />
      </StoreProvider>
    ),
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/shop', element: <ShopPage /> },
      { path: '/product/:id', element: <ProductPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
