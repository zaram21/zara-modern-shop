import { Info, ShoppingCart } from "lucide-react"
import { Link } from "react-router-dom"
import useCartStore from "../store/cartStore"

function Navbar() {
  const cart = useCartStore((s) => s.cart)
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)

  return (
    <nav className="fixed w-full top-0 left-0 nav-blur shadow-sm z-50 py-4 px-8 flex justify-between items-center">
      <Link to="/" className="font-heading text-3xl tracking-wider">
        ZARA<span className="text-accent">.</span>
      </Link>
      <div className="flex items-center space-x-6">
        <Link to="/about" className="hover:text-accent transition">
          <Info size={22} />
        </Link>
        <Link to="/cart" className="relative hover:text-accent transition">
          <ShoppingCart size="22" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-accent text-white text-xs px-1.5 py-0.5 rounded-full">{totalItems}</span>
          )}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar