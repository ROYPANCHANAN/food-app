import React, { createContext, useContext, useReducer, ReactNode, useCallback } from 'react';
import { CartItem, MenuItem, DeliveryOption, PaymentMethod, DeliveryAddress } from '../types';

interface CartState {
  items: CartItem[];
  deliveryOption: DeliveryOption;
  paymentMethod: PaymentMethod;
  deliveryAddress: DeliveryAddress | null;
  restaurantNote: string;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { item: MenuItem; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { itemId: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_DELIVERY_OPTION'; payload: DeliveryOption }
  | { type: 'SET_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'SET_DELIVERY_ADDRESS'; payload: DeliveryAddress }
  | { type: 'SET_RESTAURANT_NOTE'; payload: string };

interface CartContextType extends CartState {
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  setDeliveryOption: (option: DeliveryOption) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setDeliveryAddress: (address: DeliveryAddress) => void;
  setRestaurantNote: (note: string) => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

const initialState: CartState = {
  items: [],
  deliveryOption: 'standard',
  paymentMethod: 'card',
  deliveryAddress: null,
  restaurantNote: '',
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, quantity } = action.payload;
      const existingIndex = state.items.findIndex(
        (cartItem) => cartItem.item.id === item.id
      );
      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity,
        };
        return { ...state, items: updatedItems };
      }
      return { ...state, items: [...state.items, { item, quantity }] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((cartItem) => cartItem.item.id !== action.payload.itemId),
      };
    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((cartItem) => cartItem.item.id !== itemId),
        };
      }
      return {
        ...state,
        items: state.items.map((cartItem) =>
          cartItem.item.id === itemId ? { ...cartItem, quantity } : cartItem
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...initialState };
    case 'SET_DELIVERY_OPTION':
      return { ...state, deliveryOption: action.payload };
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload };
    case 'SET_DELIVERY_ADDRESS':
      return { ...state, deliveryAddress: action.payload };
    case 'SET_RESTAURANT_NOTE':
      return { ...state, restaurantNote: action.payload };
    default:
      return state;
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((item: MenuItem, quantity: number = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { item, quantity } });
  }, []);

  const removeItem = useCallback((itemId: number) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { itemId } });
  }, []);

  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const setDeliveryOption = useCallback((option: DeliveryOption) => {
    dispatch({ type: 'SET_DELIVERY_OPTION', payload: option });
  }, []);

  const setPaymentMethod = useCallback((method: PaymentMethod) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', payload: method });
  }, []);

  const setDeliveryAddress = useCallback((address: DeliveryAddress) => {
    dispatch({ type: 'SET_DELIVERY_ADDRESS', payload: address });
  }, []);

  const setRestaurantNote = useCallback((note: string) => {
    dispatch({ type: 'SET_RESTAURANT_NOTE', payload: note });
  }, []);

  const totalItems = state.items.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, cartItem) => sum + cartItem.item.price * cartItem.quantity,
    0
  );

  const deliveryFee = state.deliveryOption === 'express' ? 5.99 : state.deliveryOption === 'scheduled' ? 1.99 : 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        setDeliveryOption,
        setPaymentMethod,
        setDeliveryAddress,
        setRestaurantNote,
        totalItems,
        subtotal,
        deliveryFee,
        tax,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
