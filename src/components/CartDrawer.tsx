import { FormEvent, useState } from 'react';
import { Minus, Plus, Trash2, X, CheckCircle2 } from 'lucide-react';
import { ProductItem } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.product.priceEur * entry.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid name and email address.');
      return;
    }

    const refId = `DAQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    onClear();
    setName('');
    setEmail('');
    setCompany('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-neutral-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#111315]">Your Cart</h2>
            <p className="text-xs text-neutral-500">
              Total items in cart:{' '}
              <span className="tabular-nums">{items.reduce((s, i) => s + i.quantity, 0)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-[#111315] hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {submittedRef ? (
            <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="font-display text-lg font-semibold text-[#111315]">
                Order & Quote Request Confirmed
              </h3>
              <p className="text-xs tabular-nums text-neutral-600">Ref: {submittedRef}</p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Thank you. Our team will contact you shortly with order confirmation and shipping details.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  onClose();
                }}
                className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-[#f37421] rounded-lg hover:bg-[#dc6314] cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-neutral-800">Your cart is empty</p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#f37421] rounded-lg hover:bg-[#dc6314] cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-4 flex gap-4 items-center">
                    <SmartImage
                      src={product.image}
                      alt={product.code}
                      className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#111315] truncate">
                        {product.code}
                      </div>
                      <div className="text-xs text-neutral-500 truncate">{product.familyLabel}</div>
                      <div className="text-xs tabular-nums text-[#111315] tabular-nums mt-1">
                        €{(product.priceEur * quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 inline-flex items-center justify-center rounded border border-neutral-200 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs tabular-nums tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 inline-flex items-center justify-center rounded border border-neutral-200 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label="Remove item"
                        className="w-7 h-7 inline-flex items-center justify-center rounded text-neutral-400 hover:text-rose-600 ml-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-neutral-600">Subtotal</span>
                <span className="tabular-nums text-xl font-semibold text-[#111315] tabular-nums">
                  €{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-neutral-200">
                <h3 className="text-xs font-semibold text-neutral-600">
                  Order / Quote Checkout
                </h3>
                {errorMsg && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
                    {errorMsg}
                  </p>
                )}
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:border-[#f37421]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:border-[#f37421]"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization / Company"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:border-[#f37421]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors cursor-pointer"
                >
                  Request Order / Quote
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
