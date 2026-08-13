import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import ProductDetail from '../components/product/ProductDetail.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { getProductById } = useProducts()
  const product = getProductById(id)

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center bg-gray-200">
        <h1 className="font-display text-3xl mb-4">Product not found</h1>
        <Link to="/shop" className="text-sm text-ink/60 hover:text-ink underline">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <Link to="/shop" className="text-sm text-ink/50 hover:text-ink mb-10 inline-block">
        ← Back to shop
      </Link>
      <ProductDetail product={product} />
    </div>
  )
}
