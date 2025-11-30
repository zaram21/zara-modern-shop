import axios from 'axios'
import React, { useEffect, useState } from 'react'

function useFetchProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const {data} = await axios.get("https://fakestoreapi.com/products")
        const uniqueTitles = new Set();
        const filtered = data.filter((p) => {
          if (uniqueTitles.has(p.title)) return false;
          uniqueTitles.add(p.title)
          return true
        })
        setProducts(filtered)
      }catch(err) {
        console.error("Error fetching products:", err)
      }finally {
        setLoading(false)
      }
    }
    fetchProducts()
  },[])

  return {products, loading}
}

export default useFetchProducts