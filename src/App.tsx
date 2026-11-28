import { useEffect, useMemo, useState } from 'react';
import { Check, LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ParcelTrackingModal } from './components/ParcelTrackingModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ReviewsAndGuarantee } from './components/ReviewsAndGuarantee';
import { INITIAL_ORDERS, PRODUCTS } from './data/catalog';
import { CartItem, Department, OrderRecord, Product, ProductStyle } from './types/store';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';

const CART_STORAGE_KEY = 'onerwear_cart_v1';
const ORDERS_STORAGE_KEY = 'onerwear_orders_v1';

const DEPARTMENT_TITLES: Record<Department | 'all', { heading: string; subheading: string }> = {
  all: {
    heading: 'All Tracksuits & Winter Outerwear',
    subheading: 'Browse the complete Men, Women, and Kids collections.',
  },
  men: {
    heading: "Men's Tracksuits & Outerwear",
    subheading: 'Winter fleece sets, matte windbreakers, and insulated puffer jackets.',
  },
  women: {
    heading: "Women's Tracksuits & Hoodies",
    subheading: 'Quarter-zip fleece tracksuits, peached zip hoodies, and winter puffers.',
  },
  kids: {
    heading: "Kids' Polyester Tracksuits",
    subheading: 'Lightweight, breathable matching sets for boys and girls ages 3 to 14.',
  },
};

export default function App() {
  const [activeDepartment, setActiveDepartment] = useState<Department | 'all'>('all');
  const [activeStyle, setActiveStyle] = useState<ProductStyle | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [trackingTargetId, setTrackingTargetId] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_ORDERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleSelectDepartment = (dept: Department | 'all') => {
    setActiveDepartment(dept);
    setActiveStyle('all');
  };

  const availableStyles = useMemo(() => {
    const deptProducts =
      activeDepartment === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.department === activeDepartment);
    const unique = Array.from(new Set(deptProducts.map((p) => p.style)));
    return unique;
  }, [activeDepartment]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeDepartment !== 'all' && p.department !== activeDepartment) return false;
      if (activeStyle !== 'all' && p.style !== activeStyle) return false;
      if (q) {
        const hay = `${p.name} ${p.colorway} ${p.style} ${p.department}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'featured') {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    }
    return sorted;
  }, [activeDepartment, activeStyle, searchQuery, sortBy]);

  const handleAddToCart = (
    product: Product,
    size: string,
    quantity = 1,
    openCartDrawer = false
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, size, quantity }];
    });

    if (openCartDrawer) {
      setCartOpen(true);
    } else {
      setToastMessage(`Added ${product.colorway} (${size}) to bag`);
    }
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const handlePlaceOrder = (
    draft: Omit<OrderRecord, 'orderId' | 'createdAt' | 'statusStep' | 'estimatedDelivery'>
  ): OrderRecord => {
    const orderNum = 1100 + orders.length + Math.floor(Math.random() * 80);
    const newOrder: OrderRecord = {
      ...draft,
      orderId: `OW-${orderNum}`,
      createdAt: new Date().toLocaleString(),
      statusStep: 1,
      estimatedDelivery: '3–5 Business Days',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const deptCounts = {
    all: PRODUCTS.length,
    men: PRODUCTS.filter((p) => p.department === 'men').length,
    women: PRODUCTS.filter((p) => p.department === 'women').length,
    kids: PRODUCTS.filter((p) => p.department === 'kids').length,
  };
  const activeCopy = DEPARTMENT_TITLES[activeDepartment];

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Header
        activeDepartment={activeDepartment}
        onSelectDepartment={handleSelectDepartment}
        onOpenCart={() => setCartOpen(true)}
        onOpenTracking={() => {
          setTrackingTargetId(undefined);
          setTrackingOpen(true);
        }}
        cartCount={totalCartItems}
      />

      <main className="flex-1">
        <Hero onSelectDepartment={handleSelectDepartment} />

        {/* Catalog Section */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                Collection · {filteredProducts.length} items
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 mt-1">
                {activeCopy.heading}
              </h2>
              <p className="text-sm text-zinc-600 mt-1">{activeCopy.subheading}</p>
            </div>

            {/* Department Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Shop by department"
              className="inline-flex items-center p-1 bg-zinc-100 rounded-lg border border-zinc-200 self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: `All (${deptCounts.all})` },
                  { id: 'men', label: `Men (${deptCounts.men})` },
                  { id: 'women', label: `Women (${deptCounts.women})` },
                  { id: 'kids', label: `Kids (${deptCounts.kids})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDepartment === tab.id}
                  onClick={() => handleSelectDepartment(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeDepartment === tab.id
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Style Filters, Search & Sort Toolbar */}
          <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Style Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 mr-1 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Style:
              </span>
              <button
                type="button"
                onClick={() => setActiveStyle('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeStyle === 'all'
                    ? 'bg-zinc-950 text-white border-zinc-950'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                All Styles
              </button>
              {availableStyles.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setActiveStyle(style)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeStyle === style
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>

            {/* Search, Sort & Grid Controls */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search color or style..."
                  aria-label="Search products"
                  className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2 text-xs font-medium bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Savings</option>
              </select>

              <div className="hidden lg:inline-flex items-center border border-zinc-300 rounded-lg p-0.5 bg-white">
                <button
                  type="button"
                  onClick={() => setGridCols(3)}
                  aria-label="3 column grid"
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    gridCols === 3 ? 'bg-zinc-950 text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  3 Col
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(4)}
                  aria-label="4 column grid"
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer ${
                    gridCols === 4 ? 'bg-zinc-950 text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>4 Col</span>
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center border border-zinc-200 rounded-xl bg-zinc-50">
              <p className="text-base font-semibold text-zinc-900">
                No matching tracksuits or outerwear found
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                Try clearing your search query or switching department filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveDepartment('all');
                  setActiveStyle('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-zinc-950 text-white text-xs font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 ${
                gridCols === 3
                  ? 'md:grid-cols-3'
                  : 'md:grid-cols-3 lg:grid-cols-4'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetail={(p) => setSelectedProduct(p)}
                  onQuickAdd={(p, size) => handleAddToCart(p, size, 1, false)}
                />
              ))}
            </div>
          )}
        </section>

        <ReviewsAndGuarantee />
      </main>

      <Footer
        onSelectDepartment={handleSelectDepartment}
        onOpenTracking={() => {
          setTrackingTargetId(undefined);
          setTrackingOpen(true);
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={(orderId) => {
          setTrackingTargetId(orderId);
          setTrackingOpen(true);
        }}
      />

      <ParcelTrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        orders={orders}
        initialOrderId={trackingTargetId}
      />

      {/* Non-intrusive Add-to-Bag Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-zinc-950 text-white px-4 py-3 rounded-lg shadow-xl border border-zinc-800 text-xs font-medium"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="underline font-semibold text-white hover:text-zinc-200 cursor-pointer ml-1"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
