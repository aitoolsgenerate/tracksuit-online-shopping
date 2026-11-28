import { useEffect, useState } from 'react';
import { Check, Package, Search, Truck, X } from 'lucide-react';
import { formatPKR } from '../data/catalog';
import { OrderRecord } from '../types/store';
import { assetUrl } from '../utils/assetUrl';

interface ParcelTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderRecord[];
  initialOrderId?: string;
}

const STEPS = [
  { step: 1, label: 'Order Confirmed', detail: 'Order verified and queued for packing' },
  { step: 2, label: 'Packed at Warehouse', detail: 'Quality checked and sealed' },
  { step: 3, label: 'In Transit', detail: 'Dispatched with regional courier' },
  { step: 4, label: 'Delivered', detail: 'Signed and received by customer' },
];

export function ParcelTrackingModal({
  isOpen,
  onClose,
  orders,
  initialOrderId,
}: ParcelTrackingModalProps) {
  const [query, setQuery] = useState(initialOrderId || orders[0]?.orderId || 'OW-1042');
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(
    orders.find((o) => o.orderId === (initialOrderId || 'OW-1042')) ?? orders[0] ?? null
  );
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const targetId = initialOrderId || orders[0]?.orderId || 'OW-1042';
      setQuery(targetId);
      const found = orders.find((o) => o.orderId.toUpperCase() === targetId.toUpperCase()) ?? null;
      setActiveOrder(found);
      setNotFound(!found);
    }
  }, [isOpen, initialOrderId, orders]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim().toUpperCase();
    const found = orders.find((o) => o.orderId.toUpperCase() === clean) ?? null;
    setActiveOrder(found);
    setNotFound(!found);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Parcel Tracking"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-zinc-900" />
            <h2 className="font-display text-lg font-bold text-zinc-950">Parcel Tracking</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close parcel tracking"
            className="p-2 text-zinc-500 hover:text-zinc-950 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter order ID (e.g. OW-1042)"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Track
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>Recent orders:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.orderId}
                type="button"
                onClick={() => {
                  setQuery(o.orderId);
                  setActiveOrder(o);
                  setNotFound(false);
                }}
                className="underline hover:text-zinc-950 font-medium tabular-nums cursor-pointer"
              >
                {o.orderId}
              </button>
            ))}
          </div>

          {notFound && (
            <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-700">
              No parcel found matching <span className="font-semibold">{query}</span>. Try{' '}
              <span className="font-semibold">OW-1042</span> or{' '}
              <span className="font-semibold">OW-1089</span>.
            </div>
          )}

          {activeOrder && (
            <div className="space-y-5">
              <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="text-zinc-500">Order Reference</p>
                  <p className="text-sm font-bold text-zinc-950 tabular-nums mt-0.5">
                    {activeOrder.orderId}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500">Destination</p>
                  <p className="font-semibold text-zinc-900 mt-0.5">{activeOrder.city}</p>
                </div>
                <div>
                  <p className="text-zinc-500">Estimated Delivery</p>
                  <p className="font-semibold text-zinc-900 mt-0.5">
                    {activeOrder.estimatedDelivery}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-3">
                {STEPS.map((item) => {
                  const completed = activeOrder.statusStep >= item.step;
                  return (
                    <div key={item.step} className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          completed
                            ? 'bg-zinc-950 text-white'
                            : 'bg-zinc-100 text-zinc-400 border border-zinc-200'
                        }`}
                      >
                        {completed ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Package className="w-3 h-3" />
                        )}
                      </div>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            completed ? 'text-zinc-950' : 'text-zinc-400'
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-xs text-zinc-500">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Items Summary */}
              <div className="pt-4 border-t border-zinc-200 space-y-2.5">
                <p className="text-xs font-semibold text-zinc-700">
                  Items in Parcel ({activeOrder.items.length})
                </p>
                {activeOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={assetUrl(item.image)}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-12 rounded object-cover object-top bg-zinc-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-zinc-900 truncate">{item.name}</p>
                        <p className="text-zinc-500">
                          Size {item.size} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-zinc-950 tabular-nums shrink-0">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
