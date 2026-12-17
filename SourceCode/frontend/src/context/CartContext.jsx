import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  //cart is saved in localStorage so it stays after page refresh
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('selora_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('selora_cart', JSON.stringify(items));
  }, [items]);

  
  // clear the cart when the user logs out
  const { user } = useAuth();
  const previousUser = useRef(user);

  useEffect(() => {
    if (previousUser.current && !user) {
      setItems([]);
    }
    previousUser.current = user;
  }, [user]);

    // returns how many items were really added (0 if stock limit is reached)
  function addToCart(product, quantity = 1) {
    const existing = items.find((item) => item.id === product.id);
    const inCart = existing ? existing.quantity : 0;

    // we can not add more than the stock
    const canAdd = Math.min(quantity, product.stock - inCart);
    if (canAdd <= 0) {
      return 0;
    }

    if (existing) {
      setItems(items.map((item) =>
        item.id === product.id ? { ...item, quantity: inCart + canAdd, stock: product.stock } : item
      ));
    } else {
      setItems([
        ...items,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          imageUrl: product.imageUrl,
          stock: product.stock,
          quantity: canAdd,
        },
      ]);
    }
    return canAdd;
  }

  function updateQuantity(id, quantity) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  const value = { items, addToCart, updateQuantity, removeFromCart, clearCart, totalCount, totalPrice };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}