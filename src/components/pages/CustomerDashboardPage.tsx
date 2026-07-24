import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { User, Package, Award, MapPin, Download, Star, CheckCircle } from 'lucide-react';

export const CustomerDashboardPage: React.FC = () => {
  const { currentCustomer, orders, setActivePage } = useStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'loyalty' | 'addresses'>('orders');

  const customerOrders = orders.filter(o => o.customerName === (currentCustomer?.name || 'Lady Eleanor Vance'));

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* VIP Profile Banner */}
        <div className="bg-[#121212] text-white p-6 sm:p-8 rounded-2xl border border-[#C5A059]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-full bg-[#C5A059] text-black font-serif font-bold text-2xl flex items-center justify-center">
              {currentCustomer?.name.charAt(0) || 'E'}
            </div>
            <div>
              <span className="text-[10px] text-[#C5A059] uppercase tracking-[0.25em] font-bold">VIP Private Circle Member</span>
              <h1 className="text-2xl sm:text-3xl font-serif-luxury italic text-white">{currentCustomer?.name || 'Lady Eleanor Vance'}</h1>
              <p className="text-xs text-stone-400">{currentCustomer?.email || 'eleanor.vance@geneva-vip.com'}</p>
            </div>
          </div>

          <div className="bg-[#F5F5F0]/10 p-4 rounded-xl border border-[#C5A059]/30 text-center sm:text-right shrink-0 space-y-0.5">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest block">Accumulated Loyalty Points</span>
            <span className="text-2xl font-serif font-bold text-[#E5C158]">{currentCustomer?.loyaltyPoints || 4200} pts</span>
            <span className="text-[9px] text-emerald-400 block font-bold">★ Gold VIP Status</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#EBE6DF] gap-8 text-xs uppercase tracking-widest font-bold">
          <button onClick={() => setActiveTab('orders')} className={`pb-3 ${activeTab === 'orders' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400'}`}>
            Order History ({customerOrders.length})
          </button>
          <button onClick={() => setActiveTab('loyalty')} className={`pb-3 ${activeTab === 'loyalty' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400'}`}>
            Loyalty Rewards & Privilege
          </button>
          <button onClick={() => setActiveTab('addresses')} className={`pb-3 ${activeTab === 'addresses' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400'}`}>
            Delivery Addresses
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {customerOrders.length === 0 ? (
              <div className="bg-white border border-[#EBE6DF] p-8 rounded-2xl text-center space-y-2">
                <Package className="w-10 h-10 text-[#C5A059] mx-auto opacity-50" />
                <p className="text-xs text-stone-500">No order history found.</p>
              </div>
            ) : (
              customerOrders.map(ord => (
                <div key={ord.id} className="bg-white border border-[#EBE6DF] p-5 rounded-2xl shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-stone-100 pb-3 text-xs">
                    <div>
                      <span className="font-bold text-[#121212]">Order #{ord.orderNumber}</span>
                      <span className="text-stone-400 text-[10px] block">Placed on {ord.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                        {ord.status}
                      </span>
                      <span className="font-serif font-bold text-sm text-[#C5A059]">${ord.totalAmount}.00</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {ord.items.map(item => (
                      <div key={item.product.id} className="flex items-center justify-between text-xs text-stone-700">
                        <span>{item.product.name} x{item.quantity}</span>
                        <span className="font-mono">${item.price * item.quantity}.00</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button className="text-xs text-[#C5A059] font-bold hover:underline flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Swiss Invoice PDF</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'loyalty' && (
          <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">DENON VIP Rewards Privilege</h3>
            <p className="text-xs text-stone-600">Earn 10 points for every $1 spent on DENON cellular formulas. Redeem points for exclusive 24K bio-gold gifts and private consultation passes.</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-[#F9F8F6] border border-stone-200 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase">500 Points</span>
                <h4 className="text-xs font-bold text-[#121212]">Complimentary Travel Elixir (15ml)</h4>
                <button className="mt-2 w-full py-1.5 bg-[#121212] text-white text-[10px] uppercase font-bold rounded">Redeem</button>
              </div>

              <div className="p-4 bg-[#F9F8F6] border border-stone-200 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase">1200 Points</span>
                <h4 className="text-xs font-bold text-[#121212]">$50 VIP Reward Voucher</h4>
                <button className="mt-2 w-full py-1.5 bg-[#121212] text-white text-[10px] uppercase font-bold rounded">Redeem</button>
              </div>

              <div className="p-4 bg-[#F9F8F6] border border-stone-200 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase">2500 Points</span>
                <h4 className="text-xs font-bold text-[#121212]">Private Geneva AI Diagnostic Consultation</h4>
                <button className="mt-2 w-full py-1.5 bg-[#121212] text-white text-[10px] uppercase font-bold rounded">Redeem</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'addresses' && (
          <div className="bg-white border border-[#EBE6DF] p-6 rounded-2xl space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Default Shipping Address</h3>
            <div className="p-4 bg-[#F9F8F6] rounded-xl border border-stone-200 text-xs space-y-1">
              <p className="font-bold text-[#121212]">Lady Eleanor Vance</p>
              <p className="text-stone-600">Rue du Rhône 42, 1204 Geneva, Switzerland</p>
              <p className="text-stone-600">Phone: +41 22 819 0000</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
