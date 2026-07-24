import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, MessageCircle, CreditCard, Truck, CheckCircle2 } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, setActivePage, priceTier, generateCheckoutWhatsAppLink } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const subtotal = cart.reduce((acc, item) => {
    const price = priceTier === 'wholesale' ? item.product.wholesalePrice :
                  priceTier === 'distributor' ? item.product.distributorPrice :
                  item.product.isOnSale && item.product.salePrice ? item.product.salePrice : item.product.retailPrice;
    return acc + price * item.quantity;
  }, 0);

  const discountAmount = (subtotal * discountPercent) / 100;
  const shippingCost = subtotal > 200 || subtotal === 0 ? 0 : 25;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'DENONVIP15') {
      setDiscountPercent(15);
      setCouponMsg('✓ 15% VIP Circle Privilege Applied!');
    } else {
      setCouponMsg('Invalid coupon code. Try DENONVIP15');
    }
  };

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Shopping Bag</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#121212]">Your DENON Luxury Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-[#EBE6DF] rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto">
            <ShoppingBag className="w-12 h-12 text-[#C5A059] mx-auto opacity-60" />
            <h3 className="font-serif-luxury text-xl font-bold text-[#121212]">Your Shopping Bag Is Empty</h3>
            <p className="text-xs text-stone-500">Discover 24K bio-gold elixirs and stem cell cellular formulations.</p>
            <button
              onClick={() => setActivePage('shop')}
              className="bg-[#121212] text-white hover:bg-[#C5A059] hover:text-black px-6 py-3 rounded-xl text-xs uppercase font-bold tracking-widest transition-colors"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white border border-[#EBE6DF] rounded-2xl p-4 sm:p-6 shadow-xs divide-y divide-stone-100">
                {cart.map(item => {
                  const itemPrice = priceTier === 'wholesale' ? item.product.wholesalePrice :
                                    priceTier === 'distributor' ? item.product.distributorPrice :
                                    item.product.isOnSale && item.product.salePrice ? item.product.salePrice : item.product.retailPrice;

                  return (
                    <div key={item.product.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-20 h-20 rounded-xl object-cover bg-stone-100 border border-stone-200" />
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold">{item.product.category}</span>
                          <h4 className="text-xs font-bold text-[#121212]">{item.product.name}</h4>
                          <span className="text-xs font-serif font-bold text-[#121212]">${itemPrice}.00</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-center">
                        <div className="flex items-center border border-[#EBE6DF] bg-[#F9F8F6] rounded-lg overflow-hidden">
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="px-2.5 py-1 text-xs font-bold text-stone-600">-</button>
                          <span className="px-3 py-1 text-xs font-bold text-[#121212]">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} className="px-2.5 py-1 text-xs font-bold text-stone-600">+</button>
                        </div>

                        <span className="text-sm font-serif font-bold text-[#121212] min-w-[70px] text-right">
                          ${itemPrice * item.quantity}.00
                        </span>

                        <button onClick={() => removeFromCart(item.product.id)} className="text-stone-400 hover:text-rose-600 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Coupon Form */}
              <div className="bg-white border border-[#EBE6DF] p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
                <form onSubmit={handleApplyCoupon} className="flex gap-2 w-full sm:w-auto flex-1">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter Coupon Code (Try: DENONVIP15)"
                    className="bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2 text-xs outline-none flex-1"
                  />
                  <button type="submit" className="bg-[#121212] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-black">
                    Apply
                  </button>
                </form>
                {couponMsg && <span className="text-xs font-bold text-[#C5A059]">{couponMsg}</span>}
              </div>
            </div>

            {/* Order Summary Side Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-[#EBE6DF] rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Order Summary</h3>

                <div className="space-y-2 text-xs border-b border-stone-100 pb-3">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>${subtotal}.00</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#C5A059] font-bold">
                      <span>Privilege Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-600">
                    <span>Express Global Courier</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}.00`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline font-serif text-lg font-bold text-[#121212]">
                  <span>Total</span>
                  <span className="text-2xl text-[#C5A059]">${grandTotal.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => setActivePage('checkout')}
                  className="w-full py-4 bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-xs uppercase tracking-[0.2em] font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Proceed To Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export const CheckoutPage: React.FC = () => {
  const { cart, clearCart, setActivePage, priceTier, currentCustomer, generateCheckoutWhatsAppLink } = useStore();
  const [fullName, setFullName] = useState(currentCustomer?.name || 'Lady Eleanor Vance');
  const [email, setEmail] = useState(currentCustomer?.email || 'eleanor.vance@geneva-vip.com');
  const [phone, setPhone] = useState(currentCustomer?.phone || '+41 22 819 0000');
  const [address, setAddress] = useState('Rue du Rhône 42, 1204 Geneva, Switzerland');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'whatsapp'>('card');
  const [isCompleted, setIsCompleted] = useState(false);

  const subtotal = cart.reduce((acc, item) => {
    const price = priceTier === 'wholesale' ? item.product.wholesalePrice :
                  priceTier === 'distributor' ? item.product.distributorPrice :
                  item.product.isOnSale && item.product.salePrice ? item.product.salePrice : item.product.retailPrice;
    return acc + price * item.quantity;
  }, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'whatsapp') {
      const cust = { name: fullName, email, phone };
      const link = generateCheckoutWhatsAppLink(cart, cust);
      window.open(link, '_blank');
    }
    setIsCompleted(true);
    clearCart();
  };

  if (isCompleted) {
    return (
      <div className="bg-[#FDFCFB] min-h-screen py-16 px-4">
        <div className="max-w-md mx-auto bg-white border border-[#C5A059] p-8 rounded-2xl text-center space-y-4 shadow-xl">
          <CheckCircle2 className="w-16 h-16 text-[#C5A059] mx-auto" />
          <h2 className="font-serif-luxury text-3xl font-bold text-[#121212]">Order Confirmed</h2>
          <p className="text-xs text-stone-600">
            Thank you, {fullName}. Your DENON Swiss cellular formulation order #DNS-2026-9812 has been received and dispatch preparation has begun in Geneva.
          </p>
          <button
            onClick={() => setActivePage('home')}
            className="w-full py-3 bg-[#121212] text-white hover:bg-[#C5A059] hover:text-black rounded-xl text-xs uppercase font-bold tracking-widest transition-colors"
          >
            Return To Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-1 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Secure Checkout</span>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#121212]">Shipping & Privilege Payment</h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-6 bg-white border border-[#EBE6DF] p-6 rounded-2xl shadow-xs">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">1. Shipping Information</h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold block mb-1 text-stone-800">Full Name</label>
                <input required type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2.5 outline-none focus:border-[#C5A059]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1 text-stone-800">Email Address</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2.5 outline-none focus:border-[#C5A059]" />
                </div>
                <div>
                  <label className="font-bold block mb-1 text-stone-800">Phone / WhatsApp</label>
                  <input required type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2.5 outline-none focus:border-[#C5A059]" />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1 text-stone-800">Delivery Address</label>
                <textarea required rows={2} value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2.5 outline-none focus:border-[#C5A059]" />
              </div>
            </div>

            <h3 className="font-serif-luxury text-2xl font-bold text-[#121212] pt-4">2. Payment Options</h3>
            <div className="space-y-2 text-xs">
              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${paymentMethod === 'card' ? 'border-[#C5A059] bg-[#C5A059]/10 font-bold' : 'border-stone-200'}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" name="pay" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                  <span>Credit Card (Visa / Mastercard / AMEX)</span>
                </div>
                <CreditCard className="w-4 h-4 text-[#C5A059]" />
              </label>

              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${paymentMethod === 'whatsapp' ? 'border-[#25D366] bg-[#25D366]/10 font-bold' : 'border-stone-200'}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" name="pay" checked={paymentMethod === 'whatsapp'} onChange={() => setPaymentMethod('whatsapp')} />
                  <span>Direct WhatsApp Concierge Order</span>
                </div>
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
              </label>

              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${paymentMethod === 'cod' ? 'border-[#C5A059] bg-[#C5A059]/10 font-bold' : 'border-stone-200'}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" name="pay" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <span>Cash on Delivery (COD)</span>
                </div>
                <Truck className="w-4 h-4 text-[#C5A059]" />
              </label>
            </div>
          </div>

          <div className="md:col-span-5 bg-white border border-[#EBE6DF] p-6 rounded-2xl shadow-xs space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Review Order</h3>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map(item => (
                <div key={item.product.id} className="flex items-center justify-between text-xs">
                  <span className="truncate pr-2">{item.product.name} x{item.quantity}</span>
                  <span className="font-bold">${item.product.retailPrice * item.quantity}.00</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-200 flex justify-between font-serif text-xl font-bold">
              <span>Total Payable:</span>
              <span className="text-[#C5A059]">${subtotal}.00</span>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-xs uppercase tracking-[0.2em] font-bold rounded-xl transition-colors shadow-lg"
            >
              Confirm & Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
