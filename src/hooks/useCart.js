import { useCartContext } from '../context/CartContext';

export const useCart = () => {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    cartTotal,
    cartCount,
  } = useCartContext();

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    cartTotal,
    cartCount,
  };
};