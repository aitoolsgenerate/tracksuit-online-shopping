import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPKR } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';
import { assetUrl } from '../utils/assetUrl';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'orderId' | 'createdAt' | 'statusStep' | 'estimatedDelivery'>) => OrderRecord;
  onTrackOrder: (orderId: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 5000;
const FLAT_SHIPPING_FEE = 250;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'CARD'>('COD');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      if (step === 'confirmed') {
        setStep('cart');
        setConfirmedOrder(null);
      }
      setError('');
    }
  }, [isOpen, step]);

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

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError('Please complete your name, phone number, street address, and city.');
      return;
    }
    setError('');
    const created = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim() || '00000',
      paymentMethod,
      items: items.map((item) => ({
        name: item.product.name,
        size: item.size,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image,
      })),
      subtotal,
      shipping,
      total,
    });
    setConfirmedOrder(created);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-zinc-950">
              {step === 'cart' && `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Delivery & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 text-zinc-500 hover:text-zinc-950 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: BAG REVIEW */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-5 py-3 bg-zinc-50 border-b border-zinc-200">
                <p className="text-xs text-zinc-700 font-medium">
                  {amountToFreeShipping === 0
                    ? 'You unlocked Free Nationwide Delivery.'
                    : `Add ${formatPKR(amountToFreeShipping)} more for Free Nationwide Delivery.`}
                </p>
                <div className="mt-2 h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-zinc-950 transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-zinc-200">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 mb-3">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-semibold text-zinc-950">Your shopping bag is empty</p>
                  <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                    Browse our Men, Women, and Kids tracksuits and outerwear to add items.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 px-5 py-2.5 bg-zinc-950 text-white text-xs font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="py-4 first:pt-0 flex gap-3.5"
                  >
                    <img
                      src={assetUrl(item.product.image)}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-28 object-cover object-top rounded-md bg-zinc-100 border border-zinc-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-zinc-950 leading-snug line-clamp-2">
                          {item.product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-zinc-400 hover:text-red-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Size: {item.size} · {item.product.colorway}
                      </p>

                      <div className="mt-auto pt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-zinc-300 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                            aria-label="Decrease item quantity"
                            className="p-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                            aria-label="Increase item quantity"
                            className="p-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-zinc-950 tabular-nums">
                          {formatPKR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-zinc-200 bg-zinc-50 space-y-3">
                <div className="space-y-1.5 text-sm tabular-nums">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span>{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPKR(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-zinc-950 pt-1.5 border-t border-zinc-200">
                    <span>Total</span>
                    <span>{formatPKR(total)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-5 py-5 space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-800 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Salman Ahmed"
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-800 mb-1">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-800 mb-1">
                  Delivery Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat, Street, Sector or Block"
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-800 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Lahore / Karachi"
                    className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-800 mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="54000"
                    className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                  />
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-semibold text-zinc-800 mb-2">Payment Method</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'COD'
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500'
                    }`}
                  >
                    <p className="text-xs font-semibold">Cash on Delivery</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        paymentMethod === 'COD' ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      Pay at your doorstep
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CARD')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'CARD'
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500'
                    }`}
                  >
                    <p className="text-xs font-semibold">Online Transfer</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        paymentMethod === 'CARD' ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      Card / IBFT instant
                    </p>
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-zinc-200 bg-zinc-50 space-y-3">
              <div className="flex justify-between text-sm font-bold text-zinc-950 tabular-nums">
                <span>Total Payable ({paymentMethod})</span>
                <span>{formatPKR(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Place Order · {formatPKR(total)}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-emerald-700">
              Order #{confirmedOrder.orderId} Confirmed
            </p>
            <h3 className="font-display text-2xl font-bold text-zinc-950 mt-1">
              Preparing Your Shipment
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Thank you, {confirmedOrder.customerName}. Your parcel will be dispatched to{' '}
              <span className="font-medium text-zinc-900">
                {confirmedOrder.address}, {confirmedOrder.city}
              </span>
              . Estimated delivery: {confirmedOrder.estimatedDelivery}.
            </p>

            <div className="mt-6 p-4 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2 text-xs tabular-nums">
              <div className="flex justify-between text-zinc-600">
                <span>Tracking ID</span>
                <span className="font-semibold text-zinc-950">{confirmedOrder.orderId}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Payment Mode</span>
                <span className="font-medium text-zinc-900">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-zinc-950 font-bold pt-2 border-t border-zinc-200">
                <span>Total Amount</span>
                <span>{formatPKR(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.orderId;
                  onClose();
                  onTrackOrder(id);
                }}
                className="w-full py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Track Order {confirmedOrder.orderId}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 bg-white border border-zinc-300 text-zinc-800 text-sm font-medium rounded-lg hover:border-zinc-950 transition-colors cursor-pointer"
              >
                Back to Storefront
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
