import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Department } from '../types/store';

interface HeaderProps {
  activeDepartment: Department | 'all';
  onSelectDepartment: (dept: Department | 'all') => void;
  onOpenCart: () => void;
  onOpenTracking: () => void;
  cartCount: number;
}

export function Header({
  activeDepartment,
  onSelectDepartment,
  onOpenCart,
  onOpenTracking,
  cartCount,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (dept: Department | 'all') => {
    onSelectDepartment(dept);
    setMobileMenuOpen(false);
    const target = document.getElementById('catalog');
    if (target && dept !== 'all') {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (dept === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      {bannerVisible && (
        <div className="bg-zinc-900 text-white h-9 px-4 flex items-center justify-center relative text-xs tracking-wide">
          <p className="truncate pr-8 text-center">
            Free nationwide delivery on orders above Rs. 5,000 · Cash on Delivery available
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 -ml-2 text-zinc-700 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-900 rounded-md"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('all');
            }}
            className="font-display text-2xl font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-zinc-900 rounded"
          >
            onerwear
          </a>
        </div>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Storefront navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <button
            type="button"
            onClick={() => handleNavClick('all')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeDepartment === 'all'
                ? 'border-zinc-950 text-zinc-950 font-semibold'
                : 'border-transparent hover:text-zinc-950'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('men')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeDepartment === 'men'
                ? 'border-zinc-950 text-zinc-950 font-semibold'
                : 'border-transparent hover:text-zinc-950'
            }`}
          >
            Men
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('women')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeDepartment === 'women'
                ? 'border-zinc-950 text-zinc-950 font-semibold'
                : 'border-transparent hover:text-zinc-950'
            }`}
          >
            Women
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('kids')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeDepartment === 'kids'
                ? 'border-zinc-950 text-zinc-950 font-semibold'
                : 'border-transparent hover:text-zinc-950'
            }`}
          >
            Kids
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTracking();
            }}
            className="py-1 border-b-2 border-transparent hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Track Order
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action (Bag) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag</span>
            <span className="tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1">
          {(
            [
              { label: 'Home', value: 'all' },
              { label: 'Men', value: 'men' },
              { label: 'Women', value: 'women' },
              { label: 'Kids', value: 'kids' },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => handleNavClick(item.value)}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                activeDepartment === item.value
                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
                  : 'text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTracking();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Track Order
          </button>
        </div>
      )}
    </header>
  );
}
