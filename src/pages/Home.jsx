import Loader from "../components/Loader"
import PageTransition from "../components/PageTransition"
import ProductCard from "../components/ProductCard"
import useFetchProducts from "../hooks/useFetchProducts"

function Home() {
  const {products, loading} = useFetchProducts()

  return (
    <PageTransition>
      <section className="pt-24 px-8">
        <h1 className="text-4xl font-heading mb-8">Luxury Collection</h1>
        {loading ? (
          <Loader />
        ) : (
          <div>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </PageTransition>
  )
}

export default Home