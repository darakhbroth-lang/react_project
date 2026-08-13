import { Routes, Route } from 'react-router-dom'
import Mainlayout from '../components/layout/Mainlayout.jsx'
import Homepage from '../page/Homepage.jsx'
import Shoppage from '../page/Shoppage.jsx'
import ProductDetailPage from '../page/ProductDetailPage.jsx'
import Cartpage from '../page/Cartpage.jsx'
import Checkoutpage from '../page/Checkoutpage.jsx'
import NotFoundPage from '../page/NotFoundPage.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Mainlayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/shop" element={<Shoppage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<Cartpage />} />
        <Route path="/checkout" element={<Checkoutpage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
