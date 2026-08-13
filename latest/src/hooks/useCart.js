import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

export function useCart() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}

export default useCart;