import React from 'react'
import PageTransition from '../components/PageTransition'
import {useParams} from "react-router-dom"
import { useState } from 'react'
import useCartStore from '../store/cartStore'
import { useEffect } from 'react'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'

function ProductDetail() {
  const {id} = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const addToCart = useCartStore((s) => s.addToCart)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
    .then((r) => r.json())
    .then((data) => setProduct(data))
    .finally(() => setLoading(false))
  },[id]);

  if (loading) return <Loader />

  return (
    <PageTransition>
      <div className='pt-24 grid gap-8 px-8 md:grid-cols-2'>
        <img src={product.image} alt={product.title} className="w-full h-96 object-contain" />
        <div>
          <h2 className='font-heading text-3xl mb-4'>{product.title}</h2>
          <p className='text-lg mb-4'>{product.description}</p>
          <p className='text-accent font-bold text-xl mb-6'>${product.price}</p>
          <button onClick={() => {
            addToCart(product);
            toast.success(`${product.title} added to cart`)
          }} className="bg-accent text-white py-2 px-4 rounded hover:bg-opacity-90 transition">Add to Cart</button>
        </div>
      </div>
    </PageTransition>
  )
}

export default ProductDetail