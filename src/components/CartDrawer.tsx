import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext.tsx';
import { api } from '../lib/api.ts';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQty,
    clearCart,
    totalEstimate,
    finishTier,
  } = useCart();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setError(null);
    setSubmitting(true);
    try {
      const summaryLines = items
        .map((i) => `${i.title} ×${i.quantity} ($${(i.price * i.quantity).toLocaleString()})`)
        .join('\n');
      await api.submitEnquiry({
        client_name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service_type: items.find((i) => i.kind === 'package')?.title || 'Custom Package & Areas',
        project_budget: `$${totalEstimate.toLocaleString()} (${finishTier})`,
        project_location: '',
        message: `Selected Estimate Scope (${finishTier} Finish):\n${summaryLines}\n\nEstimated Total: $${totalEstimate.toLocaleString()}`,
        website: '',
      });
      setSuccess(true);
      clearCart();
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send estimate request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[110] bg-black/45 backdrop-blur-[2px]"
          />
          <motion.aside
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Project estimate cart"
            className="fixed bottom-0 right-0 top-0 z-[120] flex w-full max-w-md flex-col bg-white text-[#202020] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAEAEA] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#B89B72]" />
                <h2 className="font-display text-2xl font-normal">Your Estimate Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSuccess(false);
                  closeCart();
                }}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center border border-[#EAEAEA] hover:border-[#202020]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {success ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-10 w-10 text-[#B89B72]" />
                  <h3 className="mt-4 font-display text-3xl font-normal">Estimate Requested</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#5E5E5E]">
                    Our studio director received your selected package and areas and will reply
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(false);
                      closeCart();
                    }}
                    className="mt-7 bg-[#202020] px-6 py-3 text-xs tracking-[0.1em] text-white"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-sm text-[#777777]">
                  <p className="font-display text-2xl text-[#202020]">Cart is empty</p>
                  <p className="mt-2 max-w-[240px]">
                    Select a 1 BHK / 2 BHK / Villa package or add individual rooms to build your
                    estimate.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-3.5 border-b border-[#EAEAEA] pb-4"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-16 w-20 shrink-0 object-cover bg-[#F8F7F4]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate text-sm font-medium text-[#202020]">
                              {item.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="text-[#777777] hover:text-[#9B2C2C]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#777777]">{item.subtitle}</p>
                          <div className="mt-2 flex items-center justify-between">
                            {item.kind === 'package' ? (
                              <span className="text-[10px] tracking-[0.08em] text-[#947851]">
                                Base Package
                              </span>
                            ) : (
                              <div className="flex items-center gap-2 border border-[#EAEAEA] px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-4 text-center text-xs tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                            <span className="text-sm font-medium tabular-nums text-[#202020]">
                              ${(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && !success && (
              <form onSubmit={handleCheckout} className="border-t border-[#EAEAEA] bg-[#F8F7F4] p-6 space-y-3">
                <div className="flex items-baseline justify-between pb-2">
                  <span className="text-xs tracking-[0.08em] text-[#5E5E5E]">
                    Estimated Total ({finishTier})
                  </span>
                  <span className="font-display text-3xl font-normal tabular-nums text-[#202020]">
                    ${totalEstimate.toLocaleString()}
                  </span>
                </div>
                {error && <p className="text-xs text-[#9B2C2C]">{error}</p>}
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#DCD7CE] bg-white px-3 py-2 text-xs focus:border-[#B89B72] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#DCD7CE] bg-white px-3 py-2 text-xs focus:border-[#B89B72] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-[#DCD7CE] bg-white px-3 py-2 text-xs focus:border-[#B89B72] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#202020] py-3.5 text-xs font-medium tracking-[0.12em] text-white transition-colors hover:bg-[#B89B72] disabled:opacity-60"
                >
                  {submitting ? 'Sending…' : 'Book Estimate Consultation'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
