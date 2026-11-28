import { RefreshCw, ShieldCheck, Star, Truck } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/catalog';

const DEPARTMENT_LABEL = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
} as const;

export function ReviewsAndGuarantee() {
  return (
    <section className="border-t border-zinc-200 bg-zinc-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Craftsmanship & Fulfillment Standards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10 border-b border-zinc-200">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-900">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-zinc-950">
                280 GSM Brushed Fleece & Micro-Poly
              </h3>
              <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                Pre-shrunk winter fleece for Men & Women and breathable 190 GSM quick-dry polyester for active Kids.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-900">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-zinc-950">
                7-Day Easy Size Exchange
              </h3>
              <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                Need a different fit across adult S–3XL or kids 3–14 Yrs? Swap sizes hassle-free within 7 days.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-900">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-zinc-950">
                Nationwide Cash on Delivery
              </h3>
              <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                Free courier delivery on orders over Rs. 5,000 with live parcel tracking from dispatch to doorstep.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Customer Reviews */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-medium text-zinc-500">Customer Feedback</p>
              <h2 className="font-display text-2xl font-bold text-zinc-950 mt-0.5">
                Trusted by Athletes & Families
              </h2>
            </div>
            <p className="text-sm text-zinc-600 tabular-nums">
              4.8 / 5.0 average across Men, Women & Kids sets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed">"{review.comment}"</p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 text-xs">
                  <p className="font-semibold text-zinc-950">
                    {review.author} · {review.city}
                  </p>
                  <p className="text-zinc-500 mt-0.5">
                    {DEPARTMENT_LABEL[review.department]} · {review.productName} ·{' '}
                    {review.verifiedDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
