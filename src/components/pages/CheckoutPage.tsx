import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, CreditCard, CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, addOrder, clearCart, setActivePage, generateWhatsAppLink } = useStore();

  const [name, setName] = useState('Lady Katherine');
  const [email, setEmail] = useState('katherine@denonbeauty.com');
  const [phone, setPhone] = useState('+41 22 819 1800');
  const [address, setAddress] = useState('Rue du Rhône 42');
  const [city, setCity] = useState('Geneva');
  const [country, setCountry] = useState('Switzerland');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'whatsapp'>('card');
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === 'whatsapp' && cart.length > 0) {
      const link = generateWhatsAppLink(cart[0].product, cart[0].quantity);
      window.open(link, '_blank');
    }

    const newOrder = addOrder({
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      shippingAddress: `${address}, ${city}, ${country}`,
      items: cart,
      totalAmount: cartTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'card' ? 'Paid' : 'Pending',
      orderStatus: 'Processing'
    });

    setOrderSuccess(newOrder.id);
    clearCart();
  };

  if (orderSuccess) {
    return (
      <div className="py-20 bg-[#FAF9F6] min-h-screen flex items-center justify-center px-4">
        <div className="bg-white p-10 rounded-3xl border border-stone-200 shadow-2xl text-center max-w-lg space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full gold-gradient-bg border-2 border-black flex items-center justify-center text-black font-bold">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Order Confirmed</span>
            <h2 className="font-serif-luxury text-3xl font-bold text-stone-900">
              Thank You For Your Order!
            </h2>
            <p className="text-xs text-stone-600">
              Your DENON order reference is <strong className="text-stone-900 font-mono">{orderSuccess}</strong>. We have dispatched your dispatch confirmation to <strong className="text-stone-900">{email}</strong>.
            </p>
          </div>

          <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-stone-200 text-xs text-stone-600 space-y-1 text-left">
            <p><strong>Shipping To:</strong> {address}, {city}, {country}</p>
            <p><strong>Payment Method:</strong> {paymentMethod.toUpperCase()}</p>
            <p><strong>Total Amount:</strong> ${cartTotal}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setActivePage('customer-dashboard')}
              className="gold-gradient-bg text-black font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider"
            >
              View Order in Dashboard
            </button>
            <button
              onClick={() => setActivePage('shop')}
              className="bg-stone-900 text-white hover:bg-black font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="border-b border-stone-200 pb-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Secure Luxury Checkout</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Finalize Your DENON Order
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Shipping Form */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
                1. VIP Shipping Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">Phone Number / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase mb-1">Country</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
                2. Select Payment Method
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'card' ? 'bg-[#1A1A1A] text-[#E5C158] border-black shadow' : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <div>
                    <span className="font-bold block">Credit / Debit Card</span>
                    <span className="text-[10px] opacity-70">Visa, Mastercard, Amex</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'cod' ? 'bg-[#1A1A1A] text-[#E5C158] border-black shadow' : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                  <div>
                    <span className="font-bold block">Cash On Delivery</span>
                    <span className="text-[10px] opacity-70">Pay when delivered</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'whatsapp' ? 'bg-[#25D366] text-white border-[#25D366] shadow' : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <div>
                    <span className="font-bold block">WhatsApp Concierge</span>
                    <span className="text-[10px] opacity-70">Direct messaging order</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
              Order Items ({cart.length})
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map(item => (
                <div key={item.product.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <img src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-10 h-10 rounded-lg object-cover border" />
                    <div>
                      <h5 className="font-bold text-stone-900">{item.product.name}</h5>
                      <span className="text-stone-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-stone-900">${(item.product.salePrice || item.product.retailPrice) * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-200 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-base text-stone-900">
                <span>Total Amount:</span>
                <span className="text-[#AA771C]">${cartTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full gold-gradient-bg text-black font-bold py-4 rounded-2xl text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2"
            >
              <span>Place Luxury Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
