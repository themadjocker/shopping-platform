import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import blink from '@/blink/client'
import { Button } from '@/components/ui/button'

interface CartItem {
  id?: string
  productId: string
  title: string
  price: string
  imageUrl?: string
  quantity: number
}

export default function Checkout() {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', country: '', zip: ''
  })
  const navigate = useNavigate()

  const subtotal = useMemo(() => items.reduce((sum, it) => sum + Number(it.price||'0')*it.quantity, 0), [items])
  const appliedPromo = (() => { const raw = localStorage.getItem('appliedPromo'); return raw ? JSON.parse(raw) : null })()
  const discountAmt = useMemo(() => {
    if (!appliedPromo) return 0
    return appliedPromo.type === 'percent' ? subtotal * (appliedPromo.value/100) : appliedPromo.value
  }, [subtotal])
  const total = Math.max(0, subtotal - discountAmt)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const me = await blink.auth.me().catch(()=>null)
        if (!me?.id) {
          const raw = localStorage.getItem('cartItems')
          const local: CartItem[] = raw ? JSON.parse(raw) : []
          setItems(local)
        } else {
          const carts = await blink.db.carts.list<{id: string}>({ where: { userId: me.id }, limit: 1 })
          if (!carts[0]) { setItems([]) } else {
            const cartId = carts[0].id
            const dbItems = await blink.db.cartItems.list<any>({ where: { cartId }, limit: 200 })
            const mapped: CartItem[] = dbItems.map(i => ({
              id: i.id, productId: i.productId, title: i.title, price: i.price, imageUrl: i.imageUrl, quantity: Number(i.quantity||'0')
            }))
            setItems(mapped)
          }
        }
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!loading && items.length === 0) {
      navigate('/cart')
    }
  }, [loading, items.length])

  const placeOrder = async () => {
    if (items.length === 0) return
    try {
      const me = await blink.auth.me().catch(()=>null)
      const orderId = `ord_${Date.now()}`
      await blink.db.orders.create({
        id: orderId,
        userId: me?.id || '',
        email: form.email,
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        country: form.country,
        zip: form.zip,
        subtotal: String(subtotal),
        discount: String(discountAmt),
        total: String(total),
        createdAt: String(Date.now())
      })

      await blink.db.orderItems.createMany(
        items.map(it => ({
          id: `oi_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,
          orderId,
          productId: it.productId,
          title: it.title,
          price: it.price,
          quantity: String(it.quantity),
          imageUrl: it.imageUrl || ''
        }))
      )

      // clear cart
      const meNow = await blink.auth.me().catch(()=>null)
      if (meNow?.id) {
        const carts = await blink.db.carts.list<{id: string}>({ where: { userId: meNow.id }, limit: 1 })
        const cartId = carts[0]?.id
        if (cartId) {
          const dbItems = await blink.db.cartItems.list<any>({ where: { cartId }, limit: 500 })
          for (const it of dbItems) await blink.db.cartItems.delete(it.id)
        }
      }
      localStorage.removeItem('cartItems')
      localStorage.removeItem('appliedPromo')

      // send confirmation email
      if (form.email) {
        const lines = items.map(it => `${it.title} x ${it.quantity} — $${(Number(it.price||'0')*it.quantity).toFixed(2)}`).join('<br/>')
        await blink.notifications.email({
          to: form.email,
          subject: `Your Ashion Order ${orderId}`,
          html: `
            <h2>Thanks for your order, ${form.firstName || ''}!</h2>
            <p>Order ID: ${orderId}</p>
            <p>Items:</p>
            <p>${lines}</p>
            <p>Subtotal: $${subtotal.toFixed(2)}<br/>Discount: -$${discountAmt.toFixed(2)}<br/><strong>Total: $${total.toFixed(2)}</strong></p>
          `,
          text: `Order ${orderId}\nTotal: $${total.toFixed(2)}`
        })
      }

      navigate(`/order-success?orderId=${orderId}`)
    } catch (e) {
      console.error('Place order failed', e)
      alert('Failed to place order. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        {loading ? (
          <div className="py-20 text-center text-gray-500">Loading...</div>
        ) : items.length === 0 ? null : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
            {/* Shipping form */}
            <div className="border rounded-lg p-4 space-y-4">
              <h3 className="font-bold">SHIPPING INFORMATION</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input placeholder="First name" className="border rounded px-3 py-2 text-sm" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} />
                <input placeholder="Last name" className="border rounded px-3 py-2 text-sm" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
                <input placeholder="Email" className="border rounded px-3 py-2 text-sm" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
                <input placeholder="Phone" className="border rounded px-3 py-2 text-sm" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
                <input placeholder="Address" className="border rounded px-3 py-2 text-sm md:col-span-2" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
                <input placeholder="City" className="border rounded px-3 py-2 text-sm" value={form.city} onChange={e=>setForm({...form, city:e.target.value})} />
                <input placeholder="Country" className="border rounded px-3 py-2 text-sm" value={form.country} onChange={e=>setForm({...form, country:e.target.value})} />
                <input placeholder="Zip" className="border rounded px-3 py-2 text-sm" value={form.zip} onChange={e=>setForm({...form, zip:e.target.value})} />
              </div>
            </div>

            {/* Summary */}
            <aside className="border rounded-lg p-4">
              <h3 className="font-bold mb-3">ORDER SUMMARY</h3>
              <div className="space-y-3 max-h-[260px] overflow-auto pr-2">
                {items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="truncate pr-2">{it.title} × {it.quantity}</div>
                    <div>${(Number(it.price||'0')*it.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm mt-4"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span>Discount</span><span>-${discountAmt.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-lg border-t pt-3 mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
              <Button onClick={placeOrder} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">PLACE ORDER</Button>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}
