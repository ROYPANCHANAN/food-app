export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  prepTime: string;
  isAvailable: boolean;
  isPopular?: boolean;
  dietary?: string[];
  spiceLevel?: 'mild' | 'medium' | 'hot';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  street: string;
  city: string;
  zipCode: string;
  instructions?: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryAddress: DeliveryAddress;
  deliveryOption: 'standard' | 'express' | 'scheduled';
  paymentMethod: 'card' | 'cod';
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  createdAt: Date;
  estimatedDelivery: Date;
  restaurantNote?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  options?: string[];
}

export interface PaymentDetails {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
}

export type DeliveryOption = 'standard' | 'express' | 'scheduled';
export type PaymentMethod = 'card' | 'cod';
