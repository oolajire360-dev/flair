'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CartItem {
  id: number;
  name: string;
  category: string;
  hairType: string;
  price: number;
  quantity: number;
  image: string;
  alt: string;
}

const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: 'Deep Moisture Mask',
    category: 'Treatments',
    hairType: '4A–4C',
    price: 34,
    quantity: 2,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_19be518b3-1773028193916.png',
    alt: 'Dark amber glass jar of deep moisture hair mask with botanical ingredients on cream surface',
  },
  {
    id: 3,
    name: 'Sealing Butter',
    category: 'Moisturizers',
    hairType: '3C–4C',
    price: 28,
    quantity: 1,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1b88a21c1-1772071380368.png',
    alt: 'Matte white jar of rich hair sealing butter with natural shea texture, warm studio lighting',
  },
  {
    id: 8,
    name: 'Edge Control Gel',
    category: 'Styling',
    hairType: 'All Types',
    price: 18,
    quantity: 1,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1689d59c3-1767611978000.png',
    alt: 'Small compact jar of edge control gel with matte finish, clean product shot on dark background',
  },
];

const SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 6.99;

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialCartItems);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal - discount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal - discount + shipping;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'HAIRLOVE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try HAIRLOVE10');
      setPromoApplied(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />

      {/* Page Header */}
      <section className="pt-32 pb-10 px-6 bg-[#1A0A0C]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Link
              href="/shop"
              className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors text-xs font-black uppercase tracking-widest"
            >
              <Icon name="ArrowLeftIcon" size={14} variant="outline" className="text-white/50" />
              Continue Shopping
            </Link>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
            Your Cart
          </h1>
          <p className="text-white/50 text-sm font-medium mt-2">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} selected
          </p>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {items.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6">
                <Icon name="ShoppingBagIcon" size={36} variant="outline" className="text-muted-foreground" />
              </div>
              <h2 className="font-display text-2xl font-black text-foreground uppercase tracking-tight mb-3">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground text-sm mb-8 max-w-xs">
                Discover our curated collection of hair care essentials made for you.
              </p>
              <Link
                href="/shop"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-accent transition-colors duration-300"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Cart Items — 2/3 width */}
              <div className="lg:col-span-2 space-y-4">
                {/* Free shipping progress */}
                {shipping > 0 && (
                  <div className="bg-secondary rounded-3xl p-5 border border-border">
                    <p className="text-xs font-black uppercase tracking-widest text-foreground mb-3">
                      Add{' '}
                      <span className="text-primary">
                        ${(SHIPPING_THRESHOLD - (subtotal - discount)).toFixed(2)}
                      </span>{' '}
                      more for free shipping
                    </p>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, ((subtotal - discount) / SHIPPING_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
                {shipping === 0 && (
                  <div className="bg-primary/10 border border-primary/30 rounded-3xl p-4 flex items-center gap-3">
                    <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-primary flex-shrink-0" />
                    <p className="text-xs font-black uppercase tracking-widest text-primary">
                      You qualify for free shipping!
                    </p>
                  </div>
                )}

                {/* Items */}
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-card rounded-4xl border border-border overflow-hidden flex gap-0"
                  >
                    {/* Product Image */}
                    <div className="relative w-32 sm:w-44 flex-shrink-0">
                      <AppImage
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 128px, 176px"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                            {item.category}
                          </span>
                          <h3 className="font-black text-foreground text-base tracking-tight leading-tight mt-0.5">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground font-medium mt-0.5">
                            For {item.hairType}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="text-muted-foreground hover:text-foreground transition-colors p-1 -mt-1 -mr-1"
                        >
                          <Icon name="XMarkIcon" size={16} variant="outline" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1 bg-secondary rounded-full px-1 py-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Icon name="MinusIcon" size={12} variant="outline" className="text-foreground" />
                          </button>
                          <span className="w-8 text-center text-sm font-black text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Icon name="PlusIcon" size={12} variant="outline" className="text-foreground" />
                          </button>
                        </div>

                        {/* Line Price */}
                        <div className="text-right">
                          <p className="font-black text-foreground text-lg">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-xs text-muted-foreground">
                              ${item.price} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary — 1/3 width */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-4xl border border-border p-7 sticky top-28 space-y-6">
                  <h2 className="font-display text-xl font-black text-foreground uppercase tracking-tight">
                    Order Summary
                  </h2>

                  {/* Line Items */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">
                        Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                      </span>
                      <span className="font-black text-foreground">${subtotal.toFixed(2)}</span>
                    </div>

                    {promoApplied && (
                      <div className="flex justify-between text-sm">
                        <span className="text-primary font-black uppercase tracking-wider text-xs">
                          Promo (HAIRLOVE10)
                        </span>
                        <span className="font-black text-primary">−${discount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Shipping</span>
                      <span className="font-black text-foreground">
                        {shipping === 0 ? (
                          <span className="text-primary">Free</span>
                        ) : (
                          `$${shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>

                    <div className="border-t border-border pt-3 flex justify-between">
                      <span className="font-black text-foreground uppercase tracking-wider text-sm">Total</span>
                      <span className="font-black text-foreground text-xl">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => {
                          setPromoCode(e.target.value);
                          setPromoError('');
                        }}
                        placeholder="Enter code"
                        className="flex-1 bg-secondary border border-border rounded-full px-4 py-2.5 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                      <button
                        onClick={handlePromo}
                        disabled={!promoCode.trim() || promoApplied}
                        className="px-4 py-2.5 rounded-full bg-secondary border border-border text-xs font-black uppercase tracking-widest text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-xs text-red-400 font-medium">{promoError}</p>
                    )}
                    {promoApplied && (
                      <p className="text-xs text-primary font-black">10% discount applied!</p>
                    )}
                  </div>

                  {/* Checkout CTA */}
                  <button className="w-full bg-primary text-primary-foreground py-4 rounded-full text-xs font-black uppercase tracking-widest hover:bg-accent transition-colors duration-300 flex items-center justify-center gap-2">
                    <Icon name="LockClosedIcon" size={14} variant="solid" />
                    Proceed to Checkout
                  </button>

                  {/* Trust Signals */}
                  <div className="space-y-2.5 pt-1">
                    {[
                      { icon: 'ShieldCheckIcon', text: 'Secure checkout' },
                      { icon: 'ArrowPathIcon', text: '30-day easy returns' },
                      { icon: 'TruckIcon', text: 'Free shipping over $75' },
                    ].map(({ icon, text }) => (
                      <div key={text} className="flex items-center gap-2.5">
                        <Icon
                          name={icon as Parameters<typeof Icon>[0]['name']}
                          size={14}
                          variant="outline"
                          className="text-muted-foreground flex-shrink-0"
                        />
                        <span className="text-xs text-muted-foreground font-medium">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
