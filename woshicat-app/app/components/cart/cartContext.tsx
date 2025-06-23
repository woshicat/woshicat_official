'use client';

// cartContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
//import { displayCart } from '@/app/server_actions/action';
import colors from '../colors';

interface CartContextType {
  cartOpen: boolean;
  setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cartUpdated: boolean;
  setCartUpdated: React.Dispatch<React.SetStateAction<boolean>>;
  cartItems: CartItems[];
  setCart: React.Dispatch<React.SetStateAction<CartItems[]>>;
  cartItemsLoading: boolean;
  setCartItemsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  cartTotal: number;
  setCartTotal: React.Dispatch<React.SetStateAction<number>>;
  progress: number;
  setProgress: React.Dispatch<React.SetStateAction<number>>;
  colorList: Map<any, string>;
  // setAllItemsAvailable could be a count of how many unavailable items there are.
  // allItemsAvailable = count of unavailable items in cart
}

interface CartItems {
  title: string;
  cartLineID: string;
  variantID: string;
  variantTitle: any;
  quantity: any;
  price: string;
  currency: any;
  image: any;
  totalInventory: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartUpdated, setCartUpdated] = useState(false);
  const [cartItems, setCart] = useState<CartItems[]>([]);
  //const [linesAdd, setLinesAdd] = useState<CartItems[]>([]);
  const [cartItemsLoading, setCartItemsLoading] = useState(false);
  const [cartTotal, setCartTotal] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const colorList = colors;
  
  useEffect(() => {
    const fetchCartItems = async () => {
        setCartItemsLoading(true);
        //const items: CartItems[] = await displayCart();
        //setCart(items);
        setCartItemsLoading(false);
        setCartUpdated(false); // Reset cartUpdated after fetching
    };

    fetchCartItems();
  }, [cartUpdated]);

  return (
    <CartContext.Provider value={{ cartOpen, setCartOpen, cartUpdated, setCartUpdated, cartItems, setCart, cartItemsLoading, setCartItemsLoading, cartTotal, setCartTotal, progress, setProgress, colorList }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
