export type ScreenView = 'menu' | 'cart' | 'payment';

export type FulfillmentMode = 'Pickup' | 'Delivery' | 'Dine-in';

export type MenuCategory = 'all' | 'drinks' | 'snacks';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Exclude<MenuCategory, 'all'>;
  prepTime: string;
  description: string;
  image: string;
  badge?: {
    label: string;
    tone: 'butter' | 'blush';
  };
  featured?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  note?: string;
}

export type CartMap = Record<string, CartItem>;

export interface FulfillmentDetails {
  customerName: string;
  pickupTime: 'In 10 mins' | 'In 20 mins' | 'In 30 mins';
  deliveryAddress: string;
  mobileNumber: string;
  tableNumber: string;
  specialRequest: string;
}

export interface OrderConfirmation {
  orderId: string;
  tokenNumber: number;
  paymentMethod: PaymentMethod;
  totalPaid: number;
  mode: FulfillmentMode;
  customerName: string;
  pickupTime: string;
  tableNumber: string;
  deliveryAddress: string;
  items: CartItem[];
}
