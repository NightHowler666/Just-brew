import { useRef, useState } from 'react';
import {
  CartMap,
  FulfillmentDetails,
  FulfillmentMode,
  OrderConfirmation,
  PaymentMethod,
  ScreenView,
} from '../types';

interface PaymentViewProps {
  cart: CartMap;
  mode: FulfillmentMode;
  fulfillment: FulfillmentDetails;
  appliedCoupon: string;
  orderId: string;
  confirmation: OrderConfirmation | null;
  onConfirmOrder: (method: PaymentMethod, totalPaid: number) => void;
  onStartNewOrder: () => void;
  onNavigate: (screen: ScreenView) => void;
}

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM'];

export function PaymentView({
  cart,
  mode,
  fulfillment,
  appliedCoupon,
  confirmation,
  onConfirmOrder,
  onStartNewOrder,
  onNavigate,
}: PaymentViewProps) {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('Google Pay');
  const [upiId, setUpiId] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [cardName, setCardName] = useState<string>(
    fulfillment.customerName ? fulfillment.customerName.toUpperCase() : ''
  );
  const [formError, setFormError] = useState<string>('');
  const confirmedRef = useRef<HTMLElement | null>(null);

  const activeItems = confirmation
    ? confirmation.items
    : Object.values(cart).filter((item) => item.qty > 0);

  const subtotal = activeItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const appliedDiscount = appliedCoupon === 'BREW15' && subtotal >= 199 ? 15 : 0;
  const total = confirmation ? confirmation.totalPaid : Math.max(0, subtotal + gst - appliedDiscount);

  const summaryModeLabel =
    mode === 'Pickup'
      ? `Pickup • ${fulfillment.customerName || 'Guest'}`
      : mode === 'Delivery'
        ? `Delivery • ${fulfillment.mobileNumber || fulfillment.customerName || 'Guest'}`
        : `Dine-in • ${fulfillment.tableNumber}`;

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const grouped = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(grouped);
    setFormError('');
  };

  const handleExpiryChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
    setFormError('');
  };

  const triggerConfirm = (chosenMethod: PaymentMethod) => {
    if (activeItems.length === 0) return;

    if (chosenMethod === 'card') {
      const digits = cardNumber.replace(/\s/g, '');
      if (digits.length > 0 && digits.length < 12) {
        setFormError('Please enter a valid card number or leave blank to use saved test card.');
        return;
      }
      if (cardExpiry.length > 0 && cardExpiry.length < 5) {
        setFormError('Please enter expiry in MM/YY format.');
        return;
      }
    }

    setFormError('');
    onConfirmOrder(chosenMethod, total);
    setTimeout(() => {
      confirmedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  return (
    <div className="flex-1 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[71fr_29fr]">
      {/* Left 71% Payment Gateway Methods */}
      <main className="px-6 py-8 md:px-8 flex flex-col gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-light-outline">
        <div className="border-b-2 border-light-outline pb-4">
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Payment Gateway
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Select your preferred payment method to confirm your Just Brew order.
          </p>
        </div>

        {/* Payment Method Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => {
              setMethod('upi');
              setFormError('');
            }}
            className={`text-left p-4 rounded-md border-2 border-light-outline transition-colors duration-state-change cursor-pointer ${
              method === 'upi'
                ? 'bg-blush print-shadow-sm'
                : 'bg-light-surface-container-lowest hover:bg-blush'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="material-symbols-outlined text-[24px] text-light-on-surface"
                aria-hidden="true"
              >
                qr_code_scanner
              </span>
              <span className="px-2 py-0.5 rounded-full bg-butter text-on-butter border border-light-outline font-label text-label-sm uppercase">
                Fastest
              </span>
            </div>
            <p className="font-title text-title-md text-on-blush">UPI &amp; QR</p>
            <p className="font-body text-body-md text-on-blush">GPay, PhonePe, Paytm</p>
          </button>

          <button
            type="button"
            onClick={() => {
              setMethod('card');
              setFormError('');
            }}
            className={`text-left p-4 rounded-md border-2 border-light-outline transition-colors duration-state-change cursor-pointer ${
              method === 'card'
                ? 'bg-blush print-shadow-sm'
                : 'bg-light-surface-container-lowest hover:bg-blush'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="material-symbols-outlined text-[24px] text-light-on-surface"
                aria-hidden="true"
              >
                credit_card
              </span>
            </div>
            <p className="font-title text-title-md text-light-on-surface">Credit / Debit Card</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Visa, Mastercard, RuPay
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setMethod('cod');
              setFormError('');
            }}
            className={`text-left p-4 rounded-md border-2 border-light-outline transition-colors duration-state-change cursor-pointer ${
              method === 'cod'
                ? 'bg-blush print-shadow-sm'
                : 'bg-light-surface-container-lowest hover:bg-blush'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="material-symbols-outlined text-[24px] text-light-on-surface"
                aria-hidden="true"
              >
                payments
              </span>
            </div>
            <p className="font-title text-title-md text-light-on-surface">Cash on Delivery</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Or pay at pickup counter
            </p>
          </button>
        </div>

        {/* Panel 1: UPI & QR */}
        {method === 'upi' ? (
          <section className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-6 print-shadow flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-[0.45fr_0.55fr] gap-6 items-center">
              {/* Styled QR Block */}
              <div className="flex flex-col items-center gap-3 p-5 rounded-md bg-light-surface-container-low border-2 border-light-outline">
                <div
                  className="w-40 h-40 bg-light-surface-container-lowest border-2 border-light-outline rounded p-3 grid grid-cols-5 grid-rows-5 gap-1"
                  aria-label="Just Brew UPI QR Code"
                >
                  <span className="bg-light-primary col-span-2 row-span-2 rounded-sm" />
                  <span className="bg-light-surface-container-lowest" />
                  <span className="bg-light-primary col-span-2 row-span-2 rounded-sm" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-surface-container-lowest" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-surface-container-lowest" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-primary col-span-2 row-span-2 rounded-sm" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-surface-container-lowest" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-primary" />
                  <span className="bg-light-primary" />
                </div>
                <p className="font-label text-label-md text-light-on-surface tabular-nums">
                  Scan &amp; Pay ₹{total}
                </p>
              </div>

              {/* UPI Apps & ID Entry */}
              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Pay via UPI App or ID
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Instant confirmation with zero convenience fee.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {UPI_APPS.map((app) => {
                    const active = selectedUpiApp === app;
                    return (
                      <button
                        key={app}
                        type="button"
                        onClick={() => setSelectedUpiApp(app)}
                        className={`px-3.5 py-1.5 rounded-full border border-light-outline font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-butter text-on-butter hover:bg-blush'
                        }`}
                      >
                        {app}
                      </button>
                    );
                  })}
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface uppercase">
                    Or Enter UPI ID
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant text-[20px]"
                      aria-hidden="true"
                    >
                      alternate_email
                    </span>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="aarav@okicici"
                      className="w-full pl-11 pr-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                    />
                  </div>
                </label>
              </div>
            </div>

            <button
              type="button"
              disabled={Boolean(confirmation) || activeItems.length === 0}
              onClick={() => triggerConfirm('upi')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent border-2 border-light-outline print-shadow-sm hover:bg-butter transition-colors duration-state-change disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label text-label-lg tabular-nums">
                Pay ₹{total} via {upiId.trim() ? 'UPI ID' : selectedUpiApp}
              </span>
            </button>
          </section>
        ) : null}

        {/* Panel 2: Credit / Debit Card */}
        {method === 'card' ? (
          <section className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-6 print-shadow flex flex-col gap-5">
            <h2 className="font-title text-title-lg text-light-on-surface">Enter Card Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="font-label text-label-md text-light-on-surface uppercase">
                  Card Number
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  placeholder="4532 •••• •••• 8891"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface uppercase">
                  Expiry (MM/YY)
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardExpiry}
                  onChange={(e) => handleExpiryChange(e.target.value)}
                  placeholder="09/28"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface uppercase">CVV</span>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="•••"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="font-label text-label-md text-light-on-surface uppercase">
                  Name on Card
                </span>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="AARAV SHARMA"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                />
              </label>
            </div>
            {formError ? (
              <p className="font-label text-label-md text-light-error">{formError}</p>
            ) : null}
            <button
              type="button"
              disabled={Boolean(confirmation) || activeItems.length === 0}
              onClick={() => triggerConfirm('card')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline print-shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                lock
              </span>
              <span className="font-label text-label-lg tabular-nums">
                Pay ₹{total} Securely
              </span>
            </button>
          </section>
        ) : null}

        {/* Panel 3: Cash on Delivery / Pay at Counter */}
        {method === 'cod' ? (
          <section className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-6 print-shadow flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-butter border-2 border-light-outline flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px] text-on-butter"
                  aria-hidden="true"
                >
                  payments
                </span>
              </div>
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Cash on Delivery / Pay at Counter
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Pay ₹{total} in cash or via UPI when your order is handed over at the Just Brew
                  counter or delivered to your door.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={Boolean(confirmation) || activeItems.length === 0}
              onClick={() => triggerConfirm('cod')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline print-shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-lg tabular-nums">
                Confirm Order • ₹{total}
              </span>
            </button>
          </section>
        ) : null}

        {/* Order Confirmed Banner */}
        {confirmation ? (
          <section
            ref={confirmedRef}
            className="bg-butter border-2 border-light-outline rounded-md p-6 print-shadow flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-success text-on-success border-2 border-light-outline flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  check
                </span>
              </span>
              <div>
                <h2 className="font-headline text-headline-md text-on-butter">
                  Order Confirmed! Token #{confirmation.tokenNumber}
                </h2>
                <p className="font-body text-body-md text-on-butter">
                  Our baristas are brewing your order now.{' '}
                  {confirmation.mode === 'Pickup'
                    ? `Pickup ${confirmation.pickupTime.toLowerCase()}.`
                    : confirmation.mode === 'Dine-in'
                      ? `Serving shortly to ${confirmation.tableNumber}.`
                      : 'Arriving in 25–30 minutes.'}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartNewOrder}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline font-label text-label-lg hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
              >
                Back to Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cart')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline font-label text-label-md hover:bg-blush transition-colors duration-state-change cursor-pointer"
              >
                View Order Details
              </button>
            </div>
          </section>
        ) : null}
      </main>

      {/* Right 29% Read-Only Order Summary Rail */}
      <aside className="bg-light-surface-container-low p-6 flex flex-col gap-5">
        <div className="lg:sticky lg:top-24 flex flex-col gap-5">
          <div className="border-b-2 border-light-outline pb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">Order Summary</h2>
            <p className="font-label text-label-md text-light-secondary uppercase">
              {summaryModeLabel}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {activeItems.map((item) => (
              <div key={item.id} className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between text-body-md text-light-on-surface">
                  <span>
                    {item.qty} × {item.name}
                  </span>
                  <span className="tabular-nums font-title">₹{item.price * item.qty}</span>
                </div>
                {item.note ? (
                  <p className="font-body text-label-md text-light-on-surface-variant italic">
                    Note: {item.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>Subtotal</span>
              <span className="tabular-nums">₹{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>GST (5%)</span>
              <span className="tabular-nums">₹{gst}</span>
            </div>
            {appliedDiscount > 0 ? (
              <div className="flex items-center justify-between text-body-md text-success">
                <span>Coupon (BREW15)</span>
                <span className="tabular-nums">-₹{appliedDiscount}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between pt-2.5 border-t-2 border-light-outline text-title-lg text-light-on-surface">
              <span>Total Payable</span>
              <span className="tabular-nums">₹{total}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
              verified
            </span>
            <span className="font-body text-body-md">
              100% safe payments powered by Just Brew Pay.
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
