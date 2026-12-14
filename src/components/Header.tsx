import { BRAND_LOGO_URL } from '../data/menu';
import { FulfillmentMode, ScreenView } from '../types';
import { BrewImage } from './BrewImage';

interface HeaderProps {
  screen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  mode: FulfillmentMode;
  onModeChange: (mode: FulfillmentMode) => void;
  cartCount: number;
  orderId: string;
}

const MODES: { value: FulfillmentMode; icon: string }[] = [
  { value: 'Pickup', icon: 'storefront' },
  { value: 'Delivery', icon: 'delivery_dining' },
  { value: 'Dine-in', icon: 'table_restaurant' },
];

export function Header({
  screen,
  onNavigate,
  mode,
  onModeChange,
  cartCount,
  orderId,
}: HeaderProps) {
  if (screen === 'payment') {
    return (
      <header className="sticky top-0 z-30 bg-light-surface border-b-2 border-light-outline">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline hover:bg-blush transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span className="font-label text-label-md">Back to Cart</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <BrewImage
                src={BRAND_LOGO_URL}
                alt="Just Brew stamp logo"
                isLogo
                className="w-9 h-9 rounded-full border-2 border-light-outline object-cover bg-light-surface-container-lowest shrink-0"
              />
              <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
                Just Brew Checkout
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
              Order #{orderId}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-butter text-on-butter border border-light-outline whitespace-nowrap">
              <span className="material-symbols-outlined text-[16px] text-success" aria-hidden="true">
                lock
              </span>
              <span className="font-label text-label-sm uppercase">256-Bit Encrypted</span>
            </span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b-2 border-light-outline">
      <div className="max-w-[1280px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="flex items-center gap-3 group text-left cursor-pointer shrink-0"
        >
          <BrewImage
            src={BRAND_LOGO_URL}
            alt="Just Brew stamp logo"
            isLogo
            className="w-11 h-11 rounded-full border-2 border-light-outline object-cover bg-light-surface-container-lowest shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              Just Brew
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase whitespace-nowrap">
              Coffee &amp; Snacks
            </span>
          </div>
        </button>

        {/* Center Navigation Links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            aria-current={screen === 'menu' ? 'page' : undefined}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
              screen === 'menu'
                ? 'text-light-on-surface border-b-2 border-accent pb-0.5'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            aria-current={screen === 'cart' ? 'page' : undefined}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
              screen === 'cart'
                ? 'text-light-on-surface border-b-2 border-accent pb-0.5'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Cart
          </button>
        </nav>

        {/* Order Mode Switcher & Cart Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Order fulfillment mode"
            className="hidden sm:inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container border-2 border-light-outline"
          >
            {MODES.map((m) => {
              const active = mode === m.value;
              return (
                <button
                  key={m.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onModeChange(m.value)}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface hover:bg-blush'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {m.icon}
                  </span>
                  <span className="font-label text-label-md">{m.value}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-on-accent border-2 border-light-outline print-shadow-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'menu' ? 'hover:bg-butter' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-lg">Cart</span>
            <span className="inline-flex items-center justify-center min-w-6 h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
