import useCartStore from "../store/cartStore"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import toast from "react-hot-toast"

function ProductCard({product}) {
  const addToCart = useCartStore((s) => s.addToCart)
  const navigate = useNavigate()

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} whileHover={{ scale: 1.03 }} className="bg-white rounded-xl shadow-sm p-4 flex flex-col justify-between">
      <img src={product.image || "https://source.unsplash.com/400x400/?fashion"} alt={product.title} onClick={() => navigate(`/product/${product.id}`)} className="h-40 w-full object-contain mb-4 cursor-pointer" />
      <h3 className="font-heading text-lg mb-1">{product.title}</h3>
      <p className="text-accent font-semibold mb-3">${product.price}</p>
      <button onClick={() => {
        addToCart(product);
        toast.success(`${product.title} added to cart`)}} className="bg-accent text-white py-2 rounded-md hover:bg-opacity-90 transition">Add to Cart</button>
    </motion.div>
  )
}

export default ProductCard