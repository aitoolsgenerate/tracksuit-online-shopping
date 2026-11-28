import { useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { formatPKR } from '../data/catalog';
import { Product } from '../types/store';
import { assetUrl } from '../utils/assetUrl';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

const DEPARTMENT_LABEL: Record<Product['department'], string> = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
};

export function ProductCard({ product, onOpenDetail, onQuickAdd }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] ?? product.sizes[0]);

  return (
    <article className="group flex flex-col bg-white">
      {/* Studio Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-zinc-100 border border-zinc-200/70 transition-transform duration-200 group-hover:-translate-y-0.5">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-950"
          aria-label={`View ${product.name}`}
        >
          {!imgError ? (
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-100 to-zinc-200">
              <span className="text-xs font-medium text-zinc-500">
                {DEPARTMENT_LABEL[product.department]} · {product.style}
              </span>
              <span className="mt-1 text-sm font-semibold text-zinc-800">{product.colorway}</span>
            </div>
          )}
        </button>

        {/* Single quiet discount tag */}
        <span className="pointer-events-none absolute top-3 left-3 bg-red-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded tabular-nums">
          -{product.discountPercent}%
        </span>

        {/* Quick View icon button */}
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-zinc-200 text-zinc-800 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-zinc-950 hover:text-white cursor-pointer"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Hover Quick-Select Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-md p-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
          <div className="flex items-center justify-between gap-1.5">
            <select
              aria-label={`Select size for ${product.name}`}
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="text-xs font-medium text-zinc-900 bg-zinc-100 rounded px-2 py-1.5 border border-zinc-200 focus:outline-none focus:border-zinc-950 cursor-pointer"
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => onQuickAdd(product, selectedSize)}
              className="flex-1 inline-flex items-center justify-center gap-1 bg-zinc-950 text-white text-xs font-semibold px-2.5 py-1.5 rounded hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>

      {/* Unboxed Clean Product Metadata */}
      <div className="pt-3 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
          <span>{DEPARTMENT_LABEL[product.department]}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.style}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="mt-1 text-left text-[15px] font-semibold text-zinc-950 leading-snug line-clamp-2 hover:underline cursor-pointer"
        >
          {product.name}
        </button>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-red-600">
              {formatPKR(product.price)}
            </span>
            <span className="text-xs text-zinc-400 line-through">
              {formatPKR(product.compareAtPrice)}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500 truncate">
            Sizes: {product.sizes.join(' · ')}
          </p>
        </div>
      </div>
    </article>
  );
}
