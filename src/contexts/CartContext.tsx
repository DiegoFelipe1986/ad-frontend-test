'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Game } from '@/services/gamesService';

interface CartItem extends Game {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (game: Game) => void;
  removeFromCart: (gameId: string) => void;
  updateQuantity: (gameId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('gamerShop-cart');
      console.log('Loading cart from localStorage:', savedCart);
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          console.log('Parsed cart:', parsedCart);
          setCartItems(parsedCart);
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
          localStorage.removeItem('gamerShop-cart');
        }
      }
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && isInitialized) {
      console.log('Saving cart to localStorage:', cartItems);
      localStorage.setItem('gamerShop-cart', JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  const addToCart = (game: Game) => {
    console.log('addToCart called with:', game);
    setCartItems(prevItems => {
      console.log('Previous cart items:', prevItems);
      const existingItem = prevItems.find(item => item.id === game.id);
      
      if (existingItem) {
        
        const newItems = prevItems.map(item =>
          item.id === game.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        console.log('Updated existing item, new items:', newItems);
        return newItems;
      } else {
      
        const newItems = [...prevItems, { ...game, quantity: 1 }];
        console.log('Added new item, new items:', newItems);
        return newItems;
      }
    });
  };

  const removeFromCart = (gameId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== gameId));
  };

  const updateQuantity = (gameId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(gameId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === gameId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
