import { createContext, useContext, useMemo } from 'react'
import products from '../data/ProductData'

const ProductContext = createContext(null)

export function ProductProvider({ children }) {
  const value = useMemo(() => {
    const categories = ['All', ...new Set(products.map((p) => p.category))]
    return {
      products,
      categories,
      getProductById: (id) => products.find((p) => p.id === id),
      getByCategory: (category) =>
        category && category !== 'All' ? products.filter((p) => p.category === category) : products,
    }
  }, [])

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within a ProductProvider')
  return ctx
}
