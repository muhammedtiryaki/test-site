import { X, Check } from 'lucide-react';
import { ProductItem } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';
import { productPageAction } from './ProductPageLayout';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-neutral-200 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 sticky top-0 bg-white z-10">
          <div className="text-xs tabular-nums text-neutral-500">
            <span>{product.familyLabel}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="text-[#f37421] font-semibold">{product.code}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-[#111315] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-12 gap-8 p-6 sm:p-8">
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200">
              <SmartImage
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-4"
              />
            </div>

            {product.recordingNote && (
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 leading-relaxed">
                {product.recordingNote}
              </div>
            )}
          </div>

          <div className="md:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3
                id="product-modal-title"
                className="font-display text-2xl font-semibold text-[#111315] tracking-tight"
              >
                {product.name}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{product.tagline}</p>

              <ul className="space-y-2 pt-1">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <Check className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <h4 className="text-xs font-semibold text-neutral-600 mb-3">
                  Technical Specifications
                </h4>
                <div className="border border-neutral-200 rounded-lg divide-y divide-neutral-200">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-5 gap-3 px-4 py-2.5 text-xs"
                    >
                      <span className="col-span-2 text-neutral-500 font-medium">
                        {spec.label}
                      </span>
                      <span className="col-span-3 tabular-nums text-[#111315] text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-neutral-500">Price</div>
                <div className="tabular-nums text-2xl font-semibold text-[#111315]">
                  €{product.priceEur.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.family === 'vr' && (
                  <a className={productPageAction} href={product.purchaseUrl ?? `mailto:dynalabs@dynalabs.com.tr?subject=${encodeURIComponent(`Availability of ${product.code}`)}`}>
                    {product.purchaseUrl ? 'Buy on DynaDAQ' : 'Request availability'}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
