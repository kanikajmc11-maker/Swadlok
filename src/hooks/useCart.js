import { useState } from 'react';

export function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (food, price) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === food);
      if (existing) {
        return prev.map(i => i.name === food ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { name: food, price, qty: 1 }];
    });
  };

  const removeFromCart = (name) => setCart(prev => prev.filter(i => i.name !== name));
  const clearCart = () => setCart([]);

  const total    = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return { cart, addToCart, removeFromCart, clearCart, total, itemCount };
}
