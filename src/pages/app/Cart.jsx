import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, CheckCircle2, ArrowRight, Flame } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Cart() {
  const { cart, updateCartQty, removeFromCart, clearCart, addToCart, merch } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [coupon, setCoupon] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'COSMICBANANA' || coupon.trim().toUpperCase() === 'SIH2026') {
      setDiscountApplied(true);
    } else {
      alert('Try coupon: COSMICBANANA for 20% off!');
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 1500);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="badge-marigold">
            <ShoppingCart size={14} /> Campus Incubator Store
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Founder Gear & Event Passes
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Proceeds from NexCampus founder merchandise directly support our student micro-seed grant pool.
          </p>
        </div>

        {checkedOut ? (
          <div className="card-paper p-12 max-w-md mx-auto text-center space-y-4 shadow-paper border-2 border-[#2F7D5C]">
            <div className="w-16 h-16 rounded-full bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center mx-auto border border-[#B6DFC9]">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="text-2xl font-bold text-[#14213D]">Order Confirmed!</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Thank you for backing student entrepreneurship! A mock receipt and event pass QR code have been dispatched to your email.
            </p>
            <div className="pt-2">
              <Link to="/dashboard/student" className="btn-primary text-xs px-6 py-2.5 font-bold inline-flex items-center gap-2">
                <span>Return to Founder Studio</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#14213D]">
                  Cart Items ({cart.length})
                </h3>
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-slate-500 hover:text-red-500 font-semibold"
                  >
                    Clear all items
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="card-paper p-10 text-center text-slate-500 space-y-4">
                  <ShoppingCart size={40} className="mx-auto text-slate-300" />
                  <p className="text-sm">Your incubator bag is currently empty.</p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {merch.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => addToCart(m)}
                        className="btn-outline text-xs px-3 py-1.5 font-semibold"
                      >
                        + Add {m.name.split(' ')[1] || m.name}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="card-paper p-4 flex items-center justify-between gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover border border-[#E5DED2]"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#14213D] truncate">{item.name}</h4>
                        <p className="text-xs text-[#B87515] font-semibold mt-0.5">₹{item.price}</p>
                      </div>

                      <div className="flex items-center gap-2 border border-[#E5DED2] rounded-lg p-1 bg-[#F7F3EB]">
                        <button
                          onClick={() => updateCartQty(item.id, -1)}
                          className="p-1 hover:bg-white rounded text-slate-600"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold px-1 text-[#14213D]">{item.qty || 1}</span>
                        <button
                          onClick={() => updateCartQty(item.id, 1)}
                          className="p-1 hover:bg-white rounded text-slate-600"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="card-paper p-6 space-y-6 shadow-paper h-fit">
              <h3 className="text-lg font-bold text-[#14213D] pb-3 border-b border-[#E5DED2]">
                Order Summary
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#14213D]">₹{subtotal.toLocaleString()}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-[#2F7D5C] font-semibold">
                    <span>CosmicBanana Discount (20%)</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Student Micro-Grant Surcharge</span>
                  <span className="font-semibold text-[#2F7D5C]">₹0 (Included)</span>
                </div>
                <div className="pt-3 border-t border-[#E5DED2] flex justify-between text-base font-bold text-[#14213D]">
                  <span>Total Amount</span>
                  <span className="text-[#14213D]">₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Promo code */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon: COSMICBANANA"
                  className="input-paper text-xs uppercase"
                />
                <button
                  type="submit"
                  className="btn-outline text-xs px-3 py-2 font-bold shrink-0"
                >
                  Apply
                </button>
              </form>

              <button
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="btn-primary w-full text-xs sm:text-sm py-3 font-bold shadow-marigold-glow disabled:opacity-50"
              >
                Complete Mock Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
