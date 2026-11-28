import { Department } from '../types/store';

interface FooterProps {
  onSelectDepartment: (dept: Department | 'all') => void;
  onOpenTracking: () => void;
}

export function Footer({ onSelectDepartment, onOpenTracking }: FooterProps) {
  const jumpToDept = (dept: Department | 'all') => {
    onSelectDepartment(dept);
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              onerwear
            </span>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-xs">
              Dedicated tracksuit and winter outerwear store for Men, Women, and Kids. Engineered for everyday warmth, movement, and durability.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Collections</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToDept('men')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Men&apos;s Tracksuits &amp; Puffers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToDept('women')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Women&apos;s Tracksuits &amp; Hoodies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToDept('kids')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Kids&apos; Polyester Tracksuits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToDept('all')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All 31 Styles
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Customer Care</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenTracking}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Parcel Tracking
                </button>
              </li>
              <li>
                <span className="text-zinc-400">Cash on Delivery (COD)</span>
              </li>
              <li>
                <span className="text-zinc-400">7-Day Size Exchange</span>
              </li>
              <li>
                <span className="text-zinc-400">Free Shipping Rs. 5,000+</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Store Support</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>support@onerwear.example</li>
              <li>Mon–Sat · 9:00 AM – 8:00 PM</li>
              <li>Nationwide Courier Dispatch</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} onerwear. All rights reserved.</p>
          <p>Men · Women · Kids Tracksuit Store</p>
        </div>
      </div>
    </footer>
  );
}
