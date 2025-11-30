import { create } from "zustand/react"
import {persist} from "zustand/middleware"

const useCartStore = create(
   persist(
      (set, get) => ({
         cart: [],
         addToCart: (product) => {
            const cart = get().cart;
            const exists = cart.find((item) => item.id === product.id)

            if (exists) {
               const updated = cart.map((item) => item.id === product.id ? {...item, quantity: item.quantity + 1}
               : item)
               set({cart: updated})
            } else {
               set({cart: [...cart, {...product, quantity: 1}]})
            }
         },
         removeItem: (id) => {
            set({cart: get().cart.filter((item) => item.id !== id)})
         },
         clearCart: () => set({cart: []})
      }),
      {
         name: "zara-cart-storage",
         getStorage: () => localStorage,
      }
   )
)

export default useCartStore