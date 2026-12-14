import { useState } from 'react';
import { HERO_CAMEO_IMAGE_URL, MENU_ITEMS, MODE_MESSAGES } from '../data/menu';
import { CartMap, FulfillmentMode, MenuCategory, ScreenView } from '../types';
import { BrewImage } from './BrewImage';
import { VegBadge } from './VegBadge';

interface MenuViewProps {
  cart: CartMap;
  mode: FulfillmentMode;
  onModeChange: (mode: FulfillmentMode) => void;
  onAddItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onNavigate: (screen: ScreenView) => void;
  onSelectPromo: () => void;
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All (7)' },
  { id: 'drinks', label: 'Coffee & Tea' },
  { id: 'snacks', label: 'Snacks & Waffles' },
];

export function MenuView({
  cart,
  mode,
  onModeChange,
  onAddItem,
  onUpdateQty,
  onNavigate,
  onSelectPromo,
}: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const cartEntries = Object.values(cart).filter((item) => item.qty > 0);
  const subtotal = cartEntries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  return (
    <div className="flex-1 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[71fr_29fr]">
      {/* Left 71% Editorial Menu Column */}
      <main className="flex flex-col border-b-2 lg:border-b-0 lg:border-r-2 border-light-outline">
        {/* Mobile Fulfillment Switcher (visible only below sm breakpoint where header tabs hide) */}
        <div className="sm:hidden bg-light-surface-container border-b-2 border-light-outline px-4 py-2.5 flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Order fulfillment mode mobile"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest border-2 border-light-outline"
          >
            {(['Pickup', 'Delivery', 'Dine-in'] as FulfillmentMode[]).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onModeChange(m)}
                  className={`px-3 py-1 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                    active ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero Lockup Band (Seventies Swash Lockup) */}
        <section className="bg-blush border-b-2 border-light-outline px-6 py-8 md:px-10 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] items-center gap-8">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-butter text-on-butter border border-light-outline">
                <span className="font-label text-label-sm uppercase">
                  Freshly Brewed • Honest INR Prices
                </span>
              </div>

              {/* Cross-layered Swash Lockup */}
              <div className="relative py-2">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase tracking-tight display-extrude text-balance">
                  HOT BREWS &amp; CRISPY BITES
                </h1>
                <p className="font-script text-script-accent-mobile md:text-script-accent text-light-secondary -mt-4 ml-4 select-none">
                  Just Brew Daily
                </p>
              </div>

              <p className="font-body text-body-lg text-on-blush max-w-prose text-pretty">
                Grab pocket-friendly filter coffee, masala chai, grilled sandwiches, 7-inch pizzas,
                and Belgian waffles starting at ₹35. Ready in under 10 minutes.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#menu-grid"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline print-shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg">Browse Full Menu</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onSelectPromo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline text-light-on-surface hover:bg-butter transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <span className="font-label text-label-md tabular-nums">
                    Code BREW15 • ₹15 Off
                  </span>
                </button>
              </div>
            </div>

            {/* Double-Ringed Oval Cameo */}
            <div className="flex justify-center">
              <div className="p-2 rounded-full border-2 border-light-outline bg-butter print-shadow">
                <div className="w-48 h-60 md:w-52 md:h-64 rounded-full border-2 border-light-outline overflow-hidden bg-light-surface-container-lowest">
                  <BrewImage
                    src={HERO_CAMEO_IMAGE_URL}
                    alt="Frothy cappuccino with cocoa dust"
                    fallbackLabel="Cappuccino"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tangerine Marquee Strip */}
        <div className="bg-accent text-on-accent border-b-2 border-light-outline px-6 py-2.5 overflow-hidden">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <span className="font-label text-label-md uppercase tracking-wider">
              Tea ₹35 • Black Coffee ₹45 • Coffee ₹49
            </span>
            <span className="font-label text-label-md uppercase tracking-wider">
              Cappuccino ₹79 • Sandwich ₹89 • Waffles ₹119 • Pizza ₹149
            </span>
          </div>
        </div>

        {/* Menu Section */}
        <section id="menu-grid" className="px-6 py-8 md:px-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Today&apos;s Menu
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                All 7 café favorites made fresh to order.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="inline-flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full border-2 border-light-outline transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-blush'
                    }`}
                  >
                    <span className="font-label text-label-lg">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {filteredItems.map((item) => {
              const qty = cart[item.id]?.qty ?? 0;
              const isSpanFull = item.featured && selectedCategory === 'all';
              return (
                <article
                  key={item.id}
                  className={`h-full bg-light-surface-container-lowest border-2 border-light-outline rounded-md p-4 flex flex-col justify-between gap-4 hover:shadow-[3px_3px_0px_#3D2314] transition-shadow duration-state-change ${
                    isSpanFull ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className={`flex gap-4 ${item.featured ? 'items-center' : ''}`}>
                    <BrewImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-24 h-24 rounded border-2 border-light-outline object-cover shrink-0"
                    />
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <VegBadge />
                          {item.badge ? (
                            <span
                              className={`px-2 py-0.5 rounded-full border border-light-outline font-label text-label-sm uppercase whitespace-nowrap ${
                                item.badge.tone === 'butter'
                                  ? 'bg-butter text-on-butter'
                                  : 'bg-blush text-on-blush'
                              }`}
                            >
                              {item.badge.label}
                            </span>
                          ) : null}
                        </div>
                        <span className="font-title text-title-lg text-light-on-surface tabular-nums shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      {item.prepTime}
                    </span>
                    <div>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            add
                          </span>
                          <span className="font-label text-label-lg">Add</span>
                        </button>
                      ) : (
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
                            {qty}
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
                      )}
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto border-t-2 border-light-outline bg-light-surface-container-low px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Just Brew Café • Open Daily 8:00 AM – 11:00 PM
          </p>
          <p className="font-label text-label-md text-light-on-surface-variant">
            100% Vegetarian Kitchen • Prices inclusive of love
          </p>
        </footer>
      </main>

      {/* Right 29% Persistent Live Cart Rail */}
      <aside className="bg-light-surface-container-low flex flex-col justify-between p-6 gap-6">
        <div className="flex flex-col gap-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b-2 border-light-outline pb-3">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">Your Tray</h2>
              <p className="font-label text-label-md text-light-secondary uppercase">
                {MODE_MESSAGES[mode]}
              </p>
            </div>
            <span
              className="material-symbols-outlined text-[24px] text-light-on-surface"
              aria-hidden="true"
            >
              receipt_long
            </span>
          </div>

          {/* Live Cart Items */}
          <div className="flex flex-col gap-3">
            {cartEntries.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                Your tray is empty. Add a brew or snack to start.
              </p>
            ) : (
              cartEntries.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 bg-light-surface-container-lowest border border-light-outline rounded p-3"
                >
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {item.qty} × ₹{item.price}
                    </p>
                  </div>
                  <span className="font-title text-title-md text-light-on-surface tabular-nums shrink-0">
                    ₹{item.price * item.qty}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Bill Breakdown */}
          <div className="border-t-2 border-light-outline pt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>Item Subtotal</span>
              <span className="tabular-nums font-title">₹{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-body-md text-light-on-surface-variant">
              <span>GST (5%)</span>
              <span className="tabular-nums font-title">₹{gst}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant text-title-lg text-light-on-surface">
              <span>Total</span>
              <span className="tabular-nums">₹{total}</span>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary border-2 border-light-outline print-shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-lg">Review Cart &amp; Checkout</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          {/* Mini Promo Note */}
          <div className="p-3.5 rounded-md bg-butter border-2 border-light-outline">
            <p className="font-label text-label-md text-on-butter">Student &amp; Regulars Perk</p>
            <p className="font-body text-body-md text-on-butter">
              Apply code BREW15 in Cart for ₹15 off orders above ₹199.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
