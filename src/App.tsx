import { useEffect, useState } from 'react';
import { CartView } from './components/CartView';
import { Header } from './components/Header';
import { MenuView } from './components/MenuView';
import { PaymentView } from './components/PaymentView';
import { INITIAL_CART, MENU_BY_ID } from './data/menu';
import {
  CartMap,
  FulfillmentDetails,
  FulfillmentMode,
  OrderConfirmation,
  PaymentMethod,
  ScreenView,
} from './types';

const STORAGE_CART_KEY = 'just_brew_cart_v1';
const STORAGE_MODE_KEY = 'just_brew_mode_v1';
const STORAGE_FULFILLMENT_KEY = 'just_brew_fulfillment_v1';

const DEFAULT_FULFILLMENT: FulfillmentDetails = {
  customerName: 'Aarav Sharma',
  pickupTime: 'In 10 mins',
  deliveryAddress: 'Flat 4B, Maple Residency, Koramangala',
  mobileNumber: '+91 98765 43210',
  tableNumber: 'Table 4 (Patio)',
  specialRequest: '',
};

function readInitialCart(): CartMap {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartMap;
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_CART;
}

function readInitialMode(): FulfillmentMode {
  try {
    const raw = localStorage.getItem(STORAGE_MODE_KEY);
    if (raw === 'Pickup' || raw === 'Delivery' || raw === 'Dine-in') return raw;
  } catch {
    // ignore
  }
  return 'Pickup';
}

function readInitialFulfillment(): FulfillmentDetails {
  try {
    const raw = localStorage.getItem(STORAGE_FULFILLMENT_KEY);
    if (raw) {
      return { ...DEFAULT_FULFILLMENT, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_FULFILLMENT;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenView>('menu');
  const [cart, setCart] = useState<CartMap>(readInitialCart);
  const [mode, setMode] = useState<FulfillmentMode>(readInitialMode);
  const [fulfillment, setFulfillment] = useState<FulfillmentDetails>(readInitialFulfillment);
  const [couponInput, setCouponInput] = useState<string>('BREW15');
  const [appliedCoupon, setAppliedCoupon] = useState<string>('BREW15');
  const [orderId] = useState<string>('JB-4092');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MODE_KEY, mode);
    } catch {
      // ignore
    }
  }, [mode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FULFILLMENT_KEY, JSON.stringify(fulfillment));
    } catch {
      // ignore
    }
  }, [fulfillment]);

  const handleNavigate = (next: ScreenView) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddItem = (id: string) => {
    const item = MENU_BY_ID[id];
    if (!item) return;
    setConfirmation(null);
    setCart((prev) => {
      const existing = prev[id];
      if (existing) {
        return { ...prev, [id]: { ...existing, qty: existing.qty + 1 } };
      }
      return {
        ...prev,
        [id]: { id: item.id, name: item.name, price: item.price, qty: 1 },
      };
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setConfirmation(null);
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: { ...existing, qty: nextQty } };
    });
  };

  const handleUpdateNote = (id: string, note: string) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return { ...prev, [id]: { ...existing, note } };
    });
  };

  const handleFulfillmentChange = (patch: Partial<FulfillmentDetails>) => {
    setFulfillment((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectPromo = () => {
    setCouponInput('BREW15');
    setAppliedCoupon('BREW15');
    handleNavigate('cart');
  };

  const handleConfirmOrder = (paymentMethod: PaymentMethod, totalPaid: number) => {
    const items = Object.values(cart).filter((item) => item.qty > 0);
    setConfirmation({
      orderId,
      tokenNumber: 42,
      paymentMethod,
      totalPaid,
      mode,
      customerName: fulfillment.customerName || 'Guest',
      pickupTime: fulfillment.pickupTime,
      tableNumber: fulfillment.tableNumber,
      deliveryAddress: fulfillment.deliveryAddress,
      items,
    });
  };

  const handleStartNewOrder = () => {
    setConfirmation(null);
    setCart(INITIAL_CART);
    handleNavigate('menu');
  };

  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        screen={screen}
        onNavigate={handleNavigate}
        mode={mode}
        onModeChange={setMode}
        cartCount={cartCount}
        orderId={orderId}
      />

      {screen === 'menu' ? (
        <MenuView
          cart={cart}
          mode={mode}
          onModeChange={setMode}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
          onNavigate={handleNavigate}
          onSelectPromo={handleSelectPromo}
        />
      ) : null}

      {screen === 'cart' ? (
        <CartView
          cart={cart}
          mode={mode}
          onModeChange={setMode}
          fulfillment={fulfillment}
          onFulfillmentChange={handleFulfillmentChange}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
          onUpdateNote={handleUpdateNote}
          couponInput={couponInput}
          onCouponInputChange={setCouponInput}
          appliedCoupon={appliedCoupon}
          onApplyCoupon={setAppliedCoupon}
          orderId={orderId}
          onNavigate={handleNavigate}
        />
      ) : null}

      {screen === 'payment' ? (
        <PaymentView
          cart={cart}
          mode={mode}
          fulfillment={fulfillment}
          appliedCoupon={appliedCoupon}
          orderId={orderId}
          confirmation={confirmation}
          onConfirmOrder={handleConfirmOrder}
          onStartNewOrder={handleStartNewOrder}
          onNavigate={handleNavigate}
        />
      ) : null}
    </div>
  );
}
