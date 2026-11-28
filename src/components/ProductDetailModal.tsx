import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Ruler, Star, Truck, X } from 'lucide-react';
import { formatPKR, PRODUCTS, SIZE_GUIDES } from '../data/catalog';
import { Product } from '../types/store';
import { assetUrl } from '../utils/assetUrl';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity: number, openCart?: boolean) => void;
}

const DEPARTMENT_LABEL: Record<Product['department'], string> = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
};

export function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] ?? product.sizes[0]);
      setQuantity(1);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [product, onClose]);

  if (!product) return null;

  const siblingColorways = PRODUCTS.filter(
    (p) => p.department === product.department && p.style === product.style
  ).slice(0, 6);

  const sizeGuide = SIZE_GUIDES[product.department];
  const savings = product.compareAtPrice - product.price;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8">
          {/* Left: Studio Portrait & Sibling Colorways */}
          <div className="md:col-span-5 space-y-3">
            <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200">
              <img
                src={assetUrl(product.image)}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {siblingColorways.length > 1 && (
              <div>
                <p className="text-xs font-medium text-zinc-500 mb-2">
                  Available Colorways ({siblingColorways.length})
                </p>
                <div className="grid grid-cols-6 gap-2">
                  {siblingColorways.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onSelectProduct(variant)}
                      title={variant.colorway}
                      className={`aspect-[2/3] rounded overflow-hidden border transition-all cursor-pointer ${
                        variant.id === product.id
                          ? 'border-zinc-950 ring-2 ring-zinc-950/20'
                          : 'border-zinc-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(variant.image)}
                        alt={variant.colorway}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-7 flex flex-col">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>Home</span>
              <span aria-hidden="true">/</span>
              <span>{DEPARTMENT_LABEL[product.department]}</span>
              <span aria-hidden="true">/</span>
              <span>{product.style}</span>
            </div>

            <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-bold text-zinc-950 leading-tight">
              {product.name}
            </h2>

            <div className="mt-2 flex items-center gap-3 text-xs text-zinc-600">
              <span className="inline-flex items-center gap-1 font-semibold text-zinc-900 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.reviewCount} verified reviews</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-medium inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                In Stock
              </span>
            </div>

            <div className="mt-4 pb-4 border-b border-zinc-200 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-bold text-red-600">
                {formatPKR(product.price)}
              </span>
              <span className="text-sm text-zinc-400 line-through">
                {formatPKR(product.compareAtPrice)}
              </span>
              <span className="text-xs font-semibold text-red-600">
                Save {formatPKR(savings)} ({product.discountPercent}% off)
              </span>
            </div>

            <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-zinc-900">
                  Select Size: <span className="font-normal text-zinc-600">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 underline cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-950'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3 rounded-lg bg-zinc-50 border border-zinc-200 overflow-x-auto">
                  <p className="text-xs font-semibold text-zinc-900 mb-2">
                    {DEPARTMENT_LABEL[product.department]} Tracksuit Measurement Chart
                  </p>
                  <table className="w-full text-xs text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-zinc-200 text-zinc-500">
                        {sizeGuide.headers.map((h) => (
                          <th key={h} className="py-1.5 pr-3 font-medium whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200/70">
                      {sizeGuide.rows.map((row) => (
                        <tr key={row[0]} className="text-zinc-800">
                          {row.map((cell, idx) => (
                            <td
                              key={cell + idx}
                              className={`py-1.5 pr-3 whitespace-nowrap ${
                                idx === 0 ? 'font-semibold' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quantity & Primary Buy Module */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between border border-zinc-300 rounded-lg h-11 px-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-1.5 text-zinc-700 hover:text-zinc-950 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-1.5 text-zinc-700 hover:text-zinc-950 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, quantity, false);
                  onClose();
                }}
                className="flex-1 h-11 px-5 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Add to Bag · {formatPKR(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, quantity, true);
                  onClose();
                }}
                className="h-11 px-5 bg-white border border-zinc-950 text-zinc-950 text-sm font-semibold rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Buy Now
              </button>
            </div>

            {/* Specifications */}
            <div className="mt-6 pt-5 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-zinc-500 block">Fabric Specification</span>
                <span className="font-medium text-zinc-900 mt-0.5 block">{product.fabric}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Silhouette & Fit</span>
                <span className="font-medium text-zinc-900 mt-0.5 block">{product.fit}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-600 bg-zinc-50 border border-zinc-200 rounded-lg px-3.5 py-2.5">
              <Truck className="w-4 h-4 text-zinc-800 shrink-0" />
              <span>
                Cash on Delivery available nationwide · Free shipping on orders over Rs. 5,000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
