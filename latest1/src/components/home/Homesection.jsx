import { Link } from 'react-router-dom'
import { useProducts } from '../../context/ProductContext.jsx'
import ProductCard from '../product/ProductCard.jsx'
import Button from '../ui/Button.jsx'
import Feature from './Feature.jsx'

export default function Homesection() {
  const { products } = useProducts()
  const featured = products.slice(0, 4)

  return (
    <>
      <section className="w-full h-150 text-white relative object-cover " style={{backgroundImage:'url(https://i.pinimg.com/1200x/e7/d8/6c/e7d86cdce6be51e06a0ace5be67e6478.jpg)'}}>
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow text-sage mb-4">Small-batch apothecary</p>
            <h1 className="font-display text-5xl sm:text-6xl leading-[1.05] mb-6">
              Welcome To  
              <br />
              Technology Store
            </h1>
            <p className="text-parchment-100/70 max-w-md mb-8 leading-relaxed">
              Plant-based skincare and home goods made in small batches, using ingredients we can
              trace back to the source.
            </p>
            <Link to="/shop">
              <Button className="border bg-blue-700 text-white rounded">
                Shop the collection
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <Feature/>
      <div><h1 className='text-6xl text-black'>Hello user clone</h1></div>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow mb-2">Reach for these first</p>
            <h2 className="font-display text-3xl">Bestsellers</h2>
          </div>
          <Link to="/shop" className="text-sm text-white  hidden sm:block">
            View all products →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  )
}
