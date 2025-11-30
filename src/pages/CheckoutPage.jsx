import PageTransition from "../components/PageTransition"
import useCartStore from "../store/cartStore"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import formatPrice from "../utils/formatPrice"

function CheckoutPage() {
  const cart = useCartStore((s) => s.cart)
  const clearCart = useCartStore((s) => s.clearCart)
  const navigate = useNavigate

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const {register, handleSubmit, formState: {errors}} = useForm()

  const onSubmit = (data) => {
    toast.success("Payment Successful")
    clearCart();
    navigate("/")
  }

  return (
    <PageTransition>
      <section className="pt-24 px-8 max-w-xl mx-auto">
        <h1 className="text-3xl font-heading mb-6">Checkout</h1>
        <p className="mb-6">Total Amount: {formatPrice(total)}</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input placeholder="Full Name" className="border p-2 w-full rounded" {...register("name", {required: true})}  />
          {errors.name && <span>Name is required</span>}
          <input {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} placeholder="Email" className="border p-2 w-full rounded" />
          {errors.email && <span>Valid email required</span> }
          <input
            {...register("card", { required: true, pattern: /^[0-9]{16}$/ })}
            placeholder="Card Number"
            className="border p-2 w-full rounded"
          />
          {errors.card && <span className="text-red-500">16-digit card number required</span>}
          <button type="submit" className="bg-accent text-white py-2 px-4 rounded hover:bg-opacity-90 transition w-full">Pay Now</button>
        </form>
      </section>
    </PageTransition>
  )
}

export default CheckoutPage