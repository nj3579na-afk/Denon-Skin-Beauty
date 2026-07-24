import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Trash2, ArrowRight, MessageCircle, ShieldCheck, Tag, Sparkles } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, cartSubtotal, applyCoupon, appliedCoupon, discountAmount, cartTotal, setActivePage, priceTier, generateWhatsAppLink } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<string | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const success = applyCoupon(couponInput.trim());
    if (success) {
      setCouponMessage(`Coupon code '${couponInput.toUpperCase()}' applied successfully!`);
    } else {
      setCouponMessage(`Invalid coupon code. Try 'DENON15' or 'VIPGOLD'.`);
    }
  };

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    const firstItem = cart[0].product;
    const link = generateWhatsAppLink(firstItem, cart[0].quantity);
    window.open(link, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 bg-[#FAF9F6] min-h-screen flex items-center justify-center px-4">
        <div className="bg-white p-10 rounded-3xl border border-stone-200 shadow-xl text-center max-w-md space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF9F6] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">Your Shopping Cart Is Empty</h2>
          <p className="text-xs text-stone-500">Explore DENON 24K gold formulations and add elixirs to your bag.</p>
          <button
            onClick={() => setActivePage('shop')}
            className="gold-gradient-bg text-black font-bold px-8 py-3 rounded-full text-xs uppercase tracking-widest hover:opacity-90"
          >
            Explore Shop Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="border-b border-stone-200 pb-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Shopping Bag</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Review Your Order ({cart.reduce((acc, item) => acc + item.quantity, 0)} Items)
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
            {cart.map((item) => {
              const itemPrice = priceTier === 'wholesale' ? item.product.wholesalePrice : priceTier === 'distributor' ? item.product.distributorPrice : item.product.salePrice || item.product.retailPrice;

              return (
                <div key={item.product.id} className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200">
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                      alt={item.product.name || 'Product'}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover border border-stone-200"
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] text-[#D4AF37] uppercase font-bold">{item.product.category}</span>
                      <h4 className="font-serif-luxury font-bold text-stone-900 text-base">{item.product.name}</h4>
                      <p className="text-xs font-bold text-stone-900">${itemPrice} <span className="text-stone-400 font-normal">each</span></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 w-full sm:w-auto justify-between">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-stone-300 rounded-xl bg-white">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-stone-600 hover:bg-stone-100 font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 py-1.5 text-xs font-bold text-stone-900">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-stone-600 hover:bg-stone-100 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-bold text-sm text-stone-900">${itemPrice * item.quantity}</span>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-stone-400 hover:text-rose-600 transition-colors p-2"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
                Order Summary
              </h3>

              {/* Coupon form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. DENON15)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-stone-50 border border-stone-300 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs uppercase font-semibold outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-stone-900 text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-black"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className="text-[11px] font-semibold text-[#AA771C]">{couponMessage}</p>
                )}
              </form>

              {/* Breakdown */}
              <div className="space-y-2 text-xs pt-2 border-t border-stone-100">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-stone-900">${cartSubtotal}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount ({appliedCoupon})</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-600">
                  <span>Global Express Shipping</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </div>

                <div className="flex justify-between text-stone-900 font-bold text-base pt-2 border-t border-stone-200">
                  <span>Total Due</span>
                  <span className="text-[#AA771C]">${cartTotal}</span>
                </div>
              </div>

              {/* Checkout Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => setActivePage('checkout')}
                  className="w-full gold-gradient-bg text-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow"
                >
                  <span>Proceed To Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#1ebd53] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Checkout Direct via WhatsApp Hotline</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-400 pt-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>256-Bit Encrypted Luxury Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
