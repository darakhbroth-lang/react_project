import { useState } from 'react'
import { useProducts } from '../context/ProductContext.jsx'
import SideBar from '../components/layout/SideBar.jsx'
import ProductCard from '../components/product/ProductCard.jsx'

export default function Shoppage() {
  const { categories, getByCategory } = useProducts()
  const [active, setActive] = useState('All')
  const filtered = getByCategory(active)

  return (
    <div className="max-w-6xl bg-white mt-20 mx-10">
      <div className="mb-20 ">
        <p className=" mb-2">Full collection</p>
        <h1 className="font-display text-4xl">Tech Shop</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-10">
        <SideBar categories={categories} active={active} onSelect={setActive} />

        <div className="flex-1">
          {filtered.length === 0 ? (
            <p className="text-ink/50 text-sm">No products in this category yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7w0 ml-20">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
