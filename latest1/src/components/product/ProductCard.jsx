import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency.js'
import { useCart } from '../../hooks/useCart.js'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className="group border-gray-200 shadow-md shadow-gray-900 border-2 rounded-2xl" style={{width:'260px'}}>
      <Link to={`/product/${product.id}`} className="block">
        <div
          className=" mb-4 relative overflow-hidden  rounded-t-2xl flex items-end justify-center"
          style={{ backgroundColor: 'white' }}
        >
          <img
           src={product.img}
           className='h-60 w-full rounded-t-2xl'
           />
        </div>
       <div className='m-3'>
         <p className=" text-black mb-1">{product.category}</p>
        <h3 className="font-bold text-lg text-orange-600 mb-1">{product.name}</h3>
        <p className="font-semibold text-sm">{formatCurrency(product.price)}</p>
       </div>
      </Link>
      <button
        onClick={() => addItem(product, 1)}
        className="mt-3  bg-blue-700 m-3 rounded-2xl hover:bg-blue-900 p-2 text-white"
      >
        Add to cart
      </button>
    </div>
  )
}
