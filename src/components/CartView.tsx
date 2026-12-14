import { useState } from 'react';
import { MENU_BY_ID, TABLE_OPTIONS } from '../data/menu';
import { CartMap, FulfillmentDetails, FulfillmentMode, ScreenView } from '../types';
import { BrewImage } from './BrewImage';
import { VegBadge } from './VegBadge';

interface CartViewProps {
  cart: CartMap;
  mode: FulfillmentMode;
  onModeChange: (mode: FulfillmentMode) => void;
  fulfillment: FulfillmentDetails;
  onFulfillmentChange: (patch: Partial<FulfillmentDetails>) => void;
  onAddItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onUpdateNote: (id: string, note: string) => void;
  couponInput: string;
  onCouponInputChange: (val: string) => void;
  appliedCoupon: string;
  onApplyCoupon: (code: string) => void;
  orderId: string;
  onNavigate: (screen: ScreenView) => void;
}

const PICKUP_SLOTS: FulfillmentDetails['pickupTime'][] = [
  'In 10 mins',
  'In 20 mins',
  'In 30 mins',
];

const UPSELL_IDS = ['tea', 'black-coffee'];

export function CartView({
  cart,
  mode,
  onModeChange,
  fulfillment,
  onFulfillmentChange,
  onAddItem,
  onUpdateQty,
  onUpdateNote,
  couponInput,
  onCouponInputChange,
  appliedCoupon,
  onApplyCoupon,
  orderId,
  onNavigate,
}: CartViewProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string>('');

  const cartEntries = Object.values(cart).filter((item) => item.qty > 0);
  const subtotal = cartEntries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const isBrew15 = appliedCoupon === 'BREW15';
  const appliedDiscount = isBrew15 && subtotal >= 199 ? 15 : 0;
  const total = Math.max(0, subtotal + gst - appliedDiscount);

  const handleApplyClick = () => {
    const normalized = couponInput.trim().toUpperCase();
    if (normalized === 'BREW15') {
      setCouponError('');
      onApplyCoupon('BREW15');
    } else if (normalized === '') {
      setCouponError('Enter a promo code or try BREW15.');
      onApplyCoupon('');
    } else {
      setCouponError('Try code BREW15 for ₹15 off.');
      onApplyCoupon('');
    }
  };

  return (
    <div className="flex-1 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[71fr_29fr]">
      {/* Left 71% Cart Items & Fulfillment Column */}
      <main className="px-6 py-8 md:px-8 flex flex-col gap-8 border-b-2 lg:border-b-0 lg:border-r-2 border-light-outline">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-light-outline pb-4">
          <div>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Your Cart
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Review your items, add cooking notes, and choose how you&apos;d like your order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline hover:bg-blush transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span className="font-label text-label-lg">Add More Items</span>
          </button>
        </div>

        {/* Cart Item Rows */}
        <section aria-label="Cart items" className="flex flex-col gap-4">
          {cartEntries.length === 0 ? (
            <div className="p-8 rounded-md bg-light-surface-container-low border-2 border-light-outline text-center flex flex-col items-center gap-3">
              <p className="font-title text-title-lg text-light-on-surface">Your cart is empty</p>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline font-label text-label-lg hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cartEntries.map((item) => {
              const menuItem = MENU_BY_ID[item.id];
              const isEditingNote = editingNoteId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-4 flex flex-col gap-3 print-shadow-sm"
                >
                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <BrewImage
                        src={menuItem?.image ?? ''}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className="w-16 h-16 rounded border-2 border-light-outline object-cover shrink-0"
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <VegBadge />
                          <h3 className="font-title text-title-lg text-light-on-surface truncate">
                            {item.name}
                          </h3>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                            ₹{item.price} each
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingNoteId(isEditingNote ? null : item.id)
                            }
                            className="font-label text-label-md text-light-secondary hover:underline cursor-pointer whitespace-nowrap"
                          >
                            {item.note ? 'Edit note' : '+ Cooking note'}
                          </button>
                        </div>
                        {item.note && !isEditingNote ? (
                          <p className="font-body text-body-md text-light-on-surface-variant italic truncate">
                            Note: {item.note}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                      <div className="inline-flex items-center gap-2 p-1 rounded-full bg-butter border-2 border-light-outline">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline flex items-center justify-center hover:bg-blush cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="font-label text-label-lg px-1 tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline flex items-center justify-center hover:bg-blush cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                      <span className="font-title text-title-lg text-light-on-surface tabular-nums w-16 text-right">
                        ₹{item.price * item.qty}
                      </span>
                    </div>
                  </div>

                  {isEditingNote ? (
                    <div className="flex items-center gap-2 pt-2 border-t border-light-outline-variant">
                      <input
                        type="text"
                        value={item.note ?? ''}
                        onChange={(e) => onUpdateNote(item.id, e.target.value)}
                        placeholder="e.g., Less sugar, extra hot, no bell peppers"
                        className="flex-1 min-w-0 px-3 py-1.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                      />
                      <button
                        type="button"
                        onClick={() => setEditingNoteId(null)}
                        className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer whitespace-nowrap"
                      >
                        Done
                      </button>
                    </div>
                  ) : null}
                </article>
              );
            })
          )}
        </section>

        {/* Fulfillment Details Card */}
        <section className="bg-blush border-2 border-light-outline rounded-md p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-headline-md text-on-blush">{mode} Details</h2>
            <span className="px-3 py-1 rounded-full bg-butter text-on-butter border border-light-outline font-label text-label-sm uppercase tabular-nums">
              Order #{orderId}
            </span>
          </div>

          {/* Mobile Mode Selector */}
          <div className="sm:hidden flex flex-wrap gap-2">
            {(['Pickup', 'Delivery', 'Dine-in'] as FulfillmentMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onModeChange(m)}
                className={`px-3.5 py-1.5 rounded-full border-2 border-light-outline font-label text-label-md transition-colors duration-state-change ${
                  mode === m
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {mode === 'Pickup' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">Your Name</span>
                <input
                  type="text"
                  value={fulfillment.customerName}
                  onChange={(e) => onFulfillmentChange({ customerName: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                />
              </label>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">
                  Pickup Time
                </span>
                <div className="flex flex-wrap gap-2">
                  {PICKUP_SLOTS.map((slot) => {
                    const active = fulfillment.pickupTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => onFulfillmentChange({ pickupTime: slot })}
                        className={`px-4 py-2 rounded-full border-2 border-light-outline font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-butter'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {mode === 'Delivery' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">
                  Delivery Address
                </span>
                <input
                  type="text"
                  value={fulfillment.deliveryAddress}
                  onChange={(e) => onFulfillmentChange({ deliveryAddress: e.target.value })}
                  placeholder="Flat 4B, Maple Residency, Koramangala"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">
                  Mobile Number
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={fulfillment.mobileNumber}
                  onChange={(e) => onFulfillmentChange({ mobileNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                />
              </label>
            </div>
          ) : null}

          {mode === 'Dine-in' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">
                  Table Number
                </span>
                <select
                  value={fulfillment.tableNumber}
                  onChange={(e) => onFulfillmentChange({ tableNumber: e.target.value })}
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                >
                  {TABLE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-blush uppercase">
                  Special Request
                </span>
                <input
                  type="text"
                  value={fulfillment.specialRequest}
                  onChange={(e) => onFulfillmentChange({ specialRequest: e.target.value })}
                  placeholder="Less sugar in cappuccino, extra tissues"
                  className="w-full px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md"
                />
              </label>
            </div>
          ) : null}
        </section>

        {/* Quick Upsell Strip */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-title-lg text-light-on-surface">
            Pair with a Pocket-Friendly Add-on
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {UPSELL_IDS.map((id) => {
              const item = MENU_BY_ID[id];
              if (!item) return null;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-md bg-light-surface-container-lowest border-2 border-light-outline"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <BrewImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-12 h-12 rounded border border-light-outline object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddItem(item.id)}
                    className="px-3.5 py-1.5 rounded-full bg-butter text-on-butter border-2 border-light-outline hover:bg-accent hover:text-on-accent font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Right 29% Bill Summary & Coupon Rail */}
      <aside className="bg-light-surface-container-low p-6 flex flex-col gap-6">
        <div className="lg:sticky lg:top-24 flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-light-on-surface border-b-2 border-light-outline pb-3">
            Bill Summary
          </h2>

          {/* Coupon Input */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface uppercase">
              Promo Code
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => {
                  setCouponError('');
                  onCouponInputChange(e.target.value);
                }}
                placeholder="Enter code"
                className="flex-1 min-w-0 px-3 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline focus:border-accent focus:ring-0 font-body text-body-md uppercase"
              />
              <button
                type="button"
                onClick={handleApplyClick}
                className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline hover:bg-accent hover:text-on-accent font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply
              </button>
            </div>
            {couponError ? (
              <p className="font-label text-label-md text-light-error">{couponError}</p>
            ) : isBrew15 ? (
              subtotal >= 199 ? (
                <p className="font-label text-label-md text-success">
                  BREW15 applied — ₹15 saved!
                </p>
              ) : (
                <p className="font-label text-label-md text-light-secondary">
                  Add ₹{199 - subtotal} more to unlock ₹15 off with BREW15.
                </p>
              )
            ) : null}
          </div>

          {/* Breakdown */}
          <div className="bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>Item Subtotal</span>
              <span className="tabular-nums font-title">₹{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>GST (5%)</span>
              <span className="tabular-nums font-title">₹{gst}</span>
            </div>
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>Packaging / Delivery</span>
              <span className="tabular-nums font-title text-success">FREE</span>
            </div>
            {appliedDiscount > 0 ? (
              <div className="flex items-center justify-between text-body-md text-success">
                <span>Coupon (BREW15)</span>
                <span className="tabular-nums font-title">-₹{appliedDiscount}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between pt-3 border-t-2 border-light-outline text-title-lg text-light-on-surface">
              <span>To Pay</span>
              <span className="tabular-nums">₹{total}</span>
            </div>
          </div>

          {/* Proceed to Payment */}
          <button
            type="button"
            disabled={cartEntries.length === 0}
            onClick={() => onNavigate('payment')}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline print-shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-lg tabular-nums">
              Proceed to Payment • ₹{total}
            </span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <p className="font-body text-body-md text-light-on-surface-variant text-center">
            Supports UPI, QR, Cards &amp; Cash on Delivery
          </p>
        </div>
      </aside>
    </div>
  );
}
