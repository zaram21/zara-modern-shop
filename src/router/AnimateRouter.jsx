import { AnimatePresence } from "framer-motion"
import { Route, Routes, useLocation } from "react-router-dom"
import About from "../pages/About"
import CartPage from "../pages/CartPage"
import CheckoutPage from "../pages/CheckoutPage"
import Home from "../pages/Home"
import NotFound from "../pages/NotFound"
import ProductDetail from "../pages/ProductDetail"

function AnimateRouter() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default AnimateRouter