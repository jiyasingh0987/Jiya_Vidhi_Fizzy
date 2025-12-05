"use client";

import { useState } from "react";
import Link from "next/link";

// Flavor definitions
const FLAVORS = [
  { 
    id: "watermelon", 
    name: "Watermelon Crush", 
    color: "from-pink-400 to-red-500",
    emoji: "🍉",
    textColor: "text-pink-600"
  },
  { 
    id: "strawberry", 
    name: "Strawberry Lemonade", 
    color: "from-pink-300 to-yellow-300",
    emoji: "🍓",
    textColor: "text-pink-500"
  },
  { 
    id: "lemon", 
    name: "Lemon Lime", 
    color: "from-yellow-300 to-green-400",
    emoji: "🍋",
    textColor: "text-lime-600"
  },
  { 
    id: "grape", 
    name: "Grape Goodness", 
    color: "from-purple-400 to-purple-600",
    emoji: "🍇",
    textColor: "text-purple-600"
  },
  { 
    id: "cherry", 
    name: "Black Cherry", 
    color: "from-red-600 to-black",
    emoji: "🍒",
    textColor: "text-red-700"
  },
];

const PRICE_PER_12_PACK = 35.99;
const PRICE_PER_CAN = PRICE_PER_12_PACK / 12;

type CartItem = {
  flavorId: string;
  quantity: number;
};

export default function CheckoutPage() {
  // Cart state - tracks flavors and quantities
  const [cart, setCart] = useState<CartItem[]>([
    { flavorId: "watermelon", quantity: 6 },
    { flavorId: "lemon", quantity: 6 },
  ]);

  const totalCans = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = totalCans * PRICE_PER_CAN;
  const shipping = 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  function addFlavor(flavorId: string) {
    const existing = cart.find((item) => item.flavorId === flavorId);
    if (existing) {
      setCart(cart.map((item) =>
        item.flavorId === flavorId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { flavorId, quantity: 1 }]);
    }
  }

  function updateQuantity(flavorId: string, delta: number) {
    setCart(cart.map((item) => {
      if (item.flavorId === flavorId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter((item) => item.quantity > 0));
  }

  function removeFlavor(flavorId: string) {
    setCart(cart.filter((item) => item.flavorId !== flavorId));
  }

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<null | { id: string; amount: string }>(null);
  const [error, setError] = useState<string | null>(null);

  function validate() {
    if (!name || !email) return "Please enter your name and email";
    if (!address || !city || !zip) return "Please complete shipping address";
    if (!card || card.replace(/\s+/g, "").length < 12) return "Enter a valid card number";
    if (!expiry) return "Enter card expiry date";
    if (!cvv || cvv.length < 3) return "Enter CVV";
    return null;
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    // Simulate payment gateway processing
    await new Promise((r) => setTimeout(r, 2000));

    // Simulate successful payment
    setSuccess({
      id: `FIZZI-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      amount: `$${total.toFixed(2)}`,
    });
    setLoading(false);
  }

  if (success) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-yellow-300 via-lime-200 to-sky-100 p-4 sm:p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full rounded-2xl bg-white p-6 sm:p-10 shadow-xl">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-sky-950 uppercase">Order Confirmed!</h1>
            <p className="mt-4 text-base sm:text-lg text-sky-900">
              Thank you, <span className="font-semibold">{name}</span>! Your Fizzi is on its way.
            </p>
            <div className="mt-6 p-4 bg-sky-50 rounded-lg">
              <p className="text-sm text-sky-700 font-medium">Order Total: {success.amount}</p>
              <p className="text-xs text-sky-600 mt-1">Transaction ID: {success.id}</p>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              A confirmation email has been sent to <span className="font-medium">{email}</span>
            </p>
          </div>

          <div className="mt-8 border-t pt-6">
            <h2 className="font-bold text-sky-950 mb-3">Shipping to:</h2>
            <p className="text-sm text-slate-700">{name}</p>
            <p className="text-sm text-slate-700">{address}</p>
            <p className="text-sm text-slate-700">
              {city}, {zip}
            </p>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/"
              className="rounded-xl bg-orange-600 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base text-white font-bold uppercase hover:bg-orange-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-300 via-lime-200 to-sky-100 p-4 sm:p-6 pb-32 sm:pb-40">
      <div className="max-w-7xl mx-auto py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <Link href="/" className="text-sky-950 font-semibold hover:underline flex items-center gap-2 text-sm sm:text-base">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Store
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-sky-950 mb-6 sm:mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Order Summary & Flavor Selection */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Cart Items */}
            <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-lg">
              <h2 className="text-lg sm:text-xl font-black uppercase text-sky-950 mb-3 sm:mb-4">Your Cart</h2>
              
              {cart.length === 0 ? (
                <p className="text-slate-500 text-center py-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const flavor = FLAVORS.find((f) => f.id === item.flavorId)!;
                    return (
                      <div key={item.flavorId} className="flex items-center gap-2 sm:gap-3 pb-3 sm:pb-4 border-b last:border-0">
                        <div className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-gradient-to-br ${flavor.color} flex items-center justify-center shadow-md overflow-hidden flex-shrink-0`}>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-2xl sm:text-4xl">{flavor.emoji}</span>
                          </div>
                          <div className="absolute bottom-0 right-0 bg-white rounded-tl-lg px-1 sm:px-1.5 py-0.5">
                            <span className="text-[8px] sm:text-[10px] font-black text-sky-950">F</span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-bold text-xs sm:text-sm ${flavor.textColor} flex items-center gap-1 truncate`}>
                            <span className="hidden xs:inline">{flavor.emoji}</span> {flavor.name}
                          </h3>
                          <p className="text-[10px] sm:text-xs text-slate-600">${PRICE_PER_CAN.toFixed(2)} each</p>
                          <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.flavorId, -1)}
                              className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-sky-950 font-bold text-xs sm:text-sm"
                            >
                              −
                            </button>
                            <span className="text-xs sm:text-sm font-semibold text-sky-950 w-6 sm:w-8 text-center">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.flavorId, 1)}
                              className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-sky-950 font-bold text-xs sm:text-sm"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFlavor(item.flavorId)}
                              className="ml-auto text-[10px] sm:text-xs text-red-600 hover:text-red-800 font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Add More Flavors */}
            <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-lg">
              <h3 className="text-base sm:text-lg font-black uppercase text-sky-950 mb-3">Add More Flavors</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FLAVORS.filter((flavor) => !cart.some((item) => item.flavorId === flavor.id)).map((flavor) => (
                  <button
                    key={flavor.id}
                    type="button"
                    onClick={() => addFlavor(flavor.id)}
                    className={`relative p-2.5 sm:p-3 rounded-lg bg-gradient-to-br ${flavor.color} text-white font-bold text-[10px] sm:text-xs hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-1 sm:gap-1.5 overflow-hidden`}
                  >
                    <span className="text-xl sm:text-2xl flex-shrink-0">{flavor.emoji}</span>
                    <span className="flex-1 text-left truncate">{flavor.name}</span>
                    <span className="text-base sm:text-lg opacity-80 flex-shrink-0">+</span>
                  </button>
                ))}
              </div>
              {FLAVORS.filter((flavor) => !cart.some((item) => item.flavorId === flavor.id)).length === 0 && (
                <p className="text-xs text-slate-500 mt-2 text-center italic">All flavors added to cart! 🎉</p>
              )}
              <p className="text-[10px] sm:text-xs text-slate-500 mt-3 text-center">
                💡 12-pack = ${PRICE_PER_12_PACK.toFixed(2)}
              </p>
            </div>

            {/* Order Total */}
            <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-lg lg:sticky lg:top-6">
              <h2 className="text-base sm:text-lg font-black uppercase text-sky-950 mb-3 sm:mb-4">Order Total</h2>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Cans ({totalCans})</span>
                  <span className="font-medium text-sky-950">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-medium text-sky-950">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Tax (8%)</span>
                  <span className="font-medium text-sky-950">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-200 text-base sm:text-lg">
                  <span className="font-bold text-sky-950">Total</span>
                  <span className="font-black text-orange-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePay} className="rounded-2xl bg-white p-4 sm:p-6 md:p-8 shadow-lg">
              {/* Contact Information */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-lg sm:text-xl font-black uppercase text-sky-950 mb-3 sm:mb-4">Contact Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-sky-950">Full Name *</span>
                    <input
                      className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      required
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-sky-950">Email *</span>
                    <input
                      type="email"
                      className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="mb-8">
                <h2 className="text-xl font-black uppercase text-sky-950 mb-4">Shipping Address</h2>
                <div className="grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-sky-950">Street Address *</span>
                    <input
                      className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Main Street"
                      required
                    />
                  </label>

                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-sky-950">City *</span>
                      <input
                        className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="San Francisco"
                        required
                      />
                    </label>

                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-sky-950">ZIP Code *</span>
                      <input
                        className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        placeholder="94102"
                        required
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="mb-6">
                <h2 className="text-xl font-black uppercase text-sky-950 mb-4">Payment Information</h2>
                <div className="grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-sky-950">Card Number *</span>
                    <input
                      className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      value={card}
                      onChange={(e) => setCard(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                      required
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-sky-950">Expiry Date *</span>
                      <input
                        className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                        required
                      />
                    </label>

                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-sky-950">CVV *</span>
                      <input
                        className="rounded-lg border-2 border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        placeholder="123"
                        maxLength={4}
                        required
                      />
                    </label>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200">
                  <p className="text-sm font-medium text-red-800">{error}</p>
                </div>
              )}

              <div className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link href="/" className="text-sm text-slate-600 hover:text-sky-950 font-medium underline">
                  ← Cancel and return to store
                </Link>
                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-xl bg-orange-600 px-8 py-4 text-xl font-black uppercase text-white hover:bg-orange-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    `Pay $${total.toFixed(2)}`
                  )}
                </button>
              </div>

              <p className="mt-6 text-xs text-center text-slate-500">
                🔒 This is a demo checkout. No real payment will be processed.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
