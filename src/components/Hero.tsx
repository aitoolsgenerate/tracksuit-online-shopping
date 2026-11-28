import { ArrowRight } from 'lucide-react';
import { Department } from '../types/store';
import { assetUrl } from '../utils/assetUrl';

interface HeroProps {
  onSelectDepartment: (dept: Department | 'all') => void;
}

const DEPARTMENT_PANELS: {
  dept: Department;
  label: string;
  subtitle: string;
  count: string;
  image: string;
}[] = [
  {
    dept: 'men',
    label: "Men's",
    subtitle: 'Winter Tracksuits & Puffers',
    count: '14 Styles',
    image: 'products/mens-tracksuit-navy-drift.jpg',
  },
  {
    dept: 'women',
    label: "Women's",
    subtitle: 'Fleece Sets & Zip Hoodies',
    count: '9 Styles',
    image: 'products/womens-tracksuit-white-navy.jpg',
  },
  {
    dept: 'kids',
    label: "Kids'",
    subtitle: 'Boys & Girls Tracksuits',
    count: '8 Styles',
    image: 'products/kids-tracksuit-sky-runner.jpg',
  },
];

export function Hero({ onSelectDepartment }: HeroProps) {
  const jumpToCollection = (dept: Department | 'all') => {
    onSelectDepartment(dept);
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="border-b border-zinc-200 bg-zinc-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium text-zinc-500 tracking-wide mb-3">
              Men · Women · Kids Tracksuit Store
            </p>
            <h1
              className="font-display font-bold text-zinc-950 tracking-tight leading-[1.08] mb-4"
              style={{
                fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Engineered Tracksuits for Every Stride.
            </h1>
            <p className="text-base text-zinc-600 leading-relaxed max-w-md mb-7">
              280 GSM winter fleece tracksuits, breathable polyester youth sets, matte windbreakers, and insulated puffers tailored for Men, Women, and Kids.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => jumpToCollection('all')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <span>Shop All Collections</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToCollection('kids')}
                className="inline-flex items-center px-4 py-3 bg-white border border-zinc-300 text-zinc-900 text-sm font-medium rounded-lg hover:border-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Kids Sets
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-sm font-semibold text-zinc-950 tabular-nums">31 Styles</p>
                <p className="text-xs text-zinc-500 mt-0.5">Men, Women & Kids</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 tabular-nums">280 GSM</p>
                <p className="text-xs text-zinc-500 mt-0.5">Brushed Fleece</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950">COD Ready</p>
                <p className="text-xs text-zinc-500 mt-0.5">Free over Rs. 5,000</p>
              </div>
            </div>
          </div>

          {/* Right 3-Column Men / Women / Kids Studio Showcase */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-4 items-stretch">
            {DEPARTMENT_PANELS.map((panel) => (
              <button
                key={panel.dept}
                type="button"
                onClick={() => jumpToCollection(panel.dept)}
                className="group relative rounded-xl overflow-hidden bg-zinc-200 aspect-[2/3] lg:aspect-auto lg:min-h-[420px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <img
                  src={assetUrl(panel.image)}
                  alt={`${panel.label} tracksuit showcase`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white">
                  <p className="text-[11px] font-medium text-zinc-200 hidden sm:block">
                    {panel.count}
                  </p>
                  <p className="font-display text-base sm:text-xl font-bold tracking-tight flex items-center justify-between gap-1">
                    <span>{panel.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </p>
                  <p className="text-xs text-zinc-200 truncate hidden sm:block mt-0.5">
                    {panel.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
