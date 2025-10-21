'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Minus, Plus, X } from 'lucide-react'
import { products } from '@/scripts/placeholder-data'
import { Input } from '@/components/ui/input'

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

// Custom hook to manage cart state with localStorage
const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This code runs only on the client side
    setLoading(true);
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart && JSON.parse(storedCart).length > 0) {
      setItems(JSON.parse(storedCart));
    } else {
      // Initialize with sample data if cart is empty
      const sampleItems = products.slice(0, 3).map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.imageUrl,
        quantity: 1
      }));
      setItems(sampleItems);
      localStorage.setItem('cartItems', JSON.stringify(sampleItems));
    }
    setLoading(false);
  }, []);

  const updateCart = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };

  const updateQty = (id: string, delta: number) => {
    const newItems = items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    updateCart(newItems);
  };

  const removeItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    updateCart(newItems);
  };

  return { items, loading, updateQty, removeItem, updateCart };
};


export default function Cart() {
  const { items, loading, updateQty, removeItem, updateCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const router = useRouter();

  const subtotal = useMemo(() => items.reduce((sum, it) => sum + it.price * it.quantity, 0), [items]);
  const discountAmt = appliedPromo ? subtotal * (appliedPromo.discount / 100) : 0;
  const total = subtotal - discountAmt;

  const applyCode = () => {
    if (promoCode.toUpperCase() === 'SALE50') {
      setAppliedPromo({ code: 'SALE50', discount: 50 });
    } else {
      alert('Invalid promo code');
      setPromoCode('');
    }
  };

  const proceedToCheckout = () => {
    if (items.length === 0) return;
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

        {loading ? (
          <div className="py-20 text-center text-gray-500">Loading cart...</div>
        ) : items.length === 0 ? (
          <div className="py-20 text-center text-gray-500">Your cart is empty.</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
            <div className="overflow-x-auto border rounded-lg">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4">Product</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-left p-4">Quantity</th>
                    <th className="text-left p-4">Total</th>
                    <th className="p-4" aria-label="Remove item"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.id} className="border-t">
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden relative">
                            <Image src={it.image} alt={it.name} fill className="object-cover" />
                          </div>
                          <div className="font-medium">{it.name}</div>
                        </div>
                      </td>
                      <td className="p-4">${it.price.toFixed(2)}</td>
                      <td className="p-4">
                        <div className="inline-flex items-center border rounded">
                          <button onClick={() => updateQty(it.id, -1)} className="px-3 py-2 hover:bg-gray-100" aria-label="Decrease quantity"><Minus className="w-4 h-4"/></button>
                          <span className="px-5 border-x py-2">{it.quantity}</span>
                          <button onClick={() => updateQty(it.id, 1)} className="px-3 py-2 hover:bg-gray-100" aria-label="Increase quantity"><Plus className="w-4 h-4"/></button>
                        </div>
                      </td>
                      <td className="p-4 font-semibold">${(it.price * it.quantity).toFixed(2)}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => removeItem(it.id)} className="text-gray-500 hover:text-red-600" aria-label={`Remove ${it.name}`}><X className="w-5 h-5"/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                <Link href="/shop" className="text-sm underline">CONTINUE SHOPPING</Link>
                <Button variant="outline" className="text-sm" onClick={() => updateCart(items)}>UPDATE CART</Button>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">DISCOUNT CODES</h3>
                <p className="text-sm text-gray-600 mb-3">Enter your coupon code if you have one</p>
                <form onSubmit={(e: React.FormEvent) => { e.preventDefault(); applyCode(); }} className="flex gap-2">
                  <label htmlFor="promo-code" className="sr-only">Coupon code</label>
                  <Input id="promo-code" value={promoCode} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPromoCode(e.target.value)} placeholder="Coupon code" className="flex-1" />
                  <Button type="submit" className="bg-black hover:bg-gray-800 text-white">Apply</Button>
                </form>
                {appliedPromo && (
                  <p className="text-xs text-green-600 mt-2">Applied {appliedPromo.code} ({appliedPromo.discount}%)</p>
                )}
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-3">CART TOTAL</h3>
                <div className="flex justify-between text-sm mb-2"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm mb-2"><span>Discount</span><span>-${discountAmt.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-lg border-t pt-3"><span>Total</span><span>${total.toFixed(2)}</span></div>
                <Button onClick={proceedToCheckout} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">PROCEED TO CHECKOUT</Button>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}

