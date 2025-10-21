'use client'

import { useEffect, useMemo, useState, Suspense } from 'react';
import { useRouter} from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {Breadcrumb,BreadcrumbItem,BreadcrumbLink,BreadcrumbList,BreadcrumbPage,BreadcrumbSeparator,} from "@/components/ui/breadcrumb";

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

interface OrderDetails {
    firstName: string; lastName: string; email: string; phone: string; address: string; city: string; country: string; zip: string;
}

// In a real app, this would use a state management library
function useCheckoutCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      setItems(JSON.parse(storedCart));
    }
    setLoading(false);
  }, []);

  const clearCart = () => {
      setItems([]);
      localStorage.removeItem('cartItems');
      localStorage.removeItem('appliedPromo');
  }

  return { items, loading, clearCart };
}


function CheckoutPageContent() {
  const { items, loading, clearCart } = useCheckoutCart();
  const [form, setForm] = useState<OrderDetails>({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', country: '', zip: ''
  });
  const router = useRouter();

  const subtotal = useMemo(() => items.reduce((sum, it) => sum + it.price * it.quantity, 0), [items]);
  const appliedPromo = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem('appliedPromo'); 
    return raw ? JSON.parse(raw) : null 
  }, []);

  const discountAmt = useMemo(() => {
    if (!appliedPromo) return 0;
    return appliedPromo.discount ? subtotal * (appliedPromo.discount / 100) : 0;
  }, [subtotal, appliedPromo]);

  const total = Math.max(0, subtotal - discountAmt);

  useEffect(() => {
    if (!loading && items.length === 0) {
      router.push('/cart');
    }
  }, [loading, items, router]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
  }

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    try {
      console.log('Placing order with:', { form, items, total });
      // In a real app, you would send this to your backend
      // await blink.db.orders.create(...);
      // await blink.db.orderItems.createMany(...);
      
      clearCart();
      
      // Navigate to a success page
      router.push(`/order-success?orderId=ord_${Date.now()}`);
    } catch (err) {
      console.error('Place order failed', err);
      alert('Failed to place order. Please try again.');
    }
  }

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading checkout...</div>;
  }
  
  if(items.length === 0 && !loading) return null;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbLink href="/cart">Cart</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbPage>Checkout</BreadcrumbPage></BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
        </section>
        <section className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Checkout</h1>
            <form onSubmit={placeOrder}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
                    <div className="border rounded-lg p-6 space-y-4">
                        <h3 className="font-bold text-lg">SHIPPING INFORMATION</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input name="firstName" placeholder="First name" value={form.firstName} onChange={handleInputChange} required />
                            <Input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleInputChange} required />
                            <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleInputChange} required />
                            <Input name="phone" type="tel" placeholder="Phone" value={form.phone} onChange={handleInputChange} />
                            <Input name="address" placeholder="Address" className="md:col-span-2" value={form.address} onChange={handleInputChange} required />
                            <Input name="city" placeholder="City" value={form.city} onChange={handleInputChange} required />
                            <Input name="country" placeholder="Country" value={form.country} onChange={handleInputChange} required />
                            <Input name="zip" placeholder="Zip" value={form.zip} onChange={handleInputChange} required />
                        </div>
                    </div>
                    <aside className="border rounded-lg p-6 self-start">
                        <h3 className="font-bold text-lg mb-4">ORDER SUMMARY</h3>
                        <div className="space-y-3 max-h-[260px] overflow-auto pr-2 mb-4 border-b pb-4">
                            {items.map((it) => (
                            <div key={it.id} className="flex items-center justify-between text-sm">
                                <div className="truncate pr-2">{it.name} × {it.quantity}</div>
                                <div className="font-medium">${(it.price * it.quantity).toFixed(2)}</div>
                            </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-sm mb-2"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                        {discountAmt > 0 && <div className="flex justify-between text-sm mb-2"><span>Discount</span><span>-${discountAmt.toFixed(2)}</span></div>}
                        <div className="flex justify-between font-bold text-lg border-t pt-3 mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
                        <Button type="submit" className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">PLACE ORDER</Button>
                    </aside>
                </div>
            </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default function CheckoutPage() {
  return (
      <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading Checkout...</div>}>
          <CheckoutPageContent/>
      </Suspense>
  )
}
