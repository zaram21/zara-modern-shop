import PageTransition from '../components/PageTransition'
import useCartStore from '../store/cartStore'
import formatPrice from '../utils/formatPrice'
import { Link } from "react-router-dom";

function CartPage() {
  const cart = useCartStore((s) => s.cart)
  const removeItem = useCartStore((s) => s.removeItem)
  const clearItem = useCartStore((s) => s.clearCart)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <PageTransition>
      <section className='pt-24 px-8'>
        <h1 className='text-3xl font-heading mb-6'>Your Cart</h1>
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            <table className='w-full mb-6'>
              <thead>
                <tr className='border-b text-left'>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td>{item.title}</td>
                    <td>{item.quantity}</td>
                    <td>{formatPrice(item.price * item.quantity)}</td>
                    <td>
                      <button className='text-red-500 hover:underline transition' onClick={() => removeItem(item.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className='flex justify-between items-center'>
              <span className='font-bold text-xl'>Total: {formatPrice(total)}</span>
              <div className='flex gap-4'>
                <button onClick={clearItem} className="text-red-500 hover:underline">Clear Cart</button>
                <Link to="/checkout" className='bg-accent text-white py-2 px-4 rounded hover:bg-opacity-10 transition'>Checkout</Link>
              </div>
            </div>
          </>
        )}
      </section>
    </PageTransition>
  )
}

export default CartPage