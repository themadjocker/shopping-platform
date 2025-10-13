import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import blink from '@/blink/client'
import { Button } from '@/components/ui/button'
import { Minus, Plus, X } from 'lucide-react'

interface CartItem {
  id?: string // db id
  productId: string
  title: string
  price: string // TEXT
  imageUrl?: string
  quantity: number
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; type: 'percent'|'amount'; value: number }|null>(null)
  const navigate = useNavigate()

  const loadCart = async () => {
    setLoading(true)
    try {
      const me = await blink.auth.me().catch(()=>null)
      if (!me?.id) {
        const raw = localStorage.getItem('cartItems')
        const local: CartItem[] = raw ? JSON.parse(raw) : []
        setItems(local)
      } else {
        const carts = await blink.db.carts.list<{ id: string }>({ where: { userId: me.id }, limit: 1 })
        if (!carts[0]) { setItems([]); return }
        const cartId = carts[0].id
        const dbItems = await blink.db.cartItems.list<CartItem>({ where: { cartId }, limit: 200 })
        const mapped = dbItems.map(i => ({
          id: (i as any).id,
          productId: (i as any).productId,
          title: (i as any).title,
          price: (i as any).price,
          imageUrl: (i as any).imageUrl,
          quantity: Number((i as any).quantity || '0')
        }))
        setItems(mapped)
      }
    } finally {
      setLoading(false)
    }
  }

  // Sync guest cart to user cart on login
  useEffect(() => {
    const unsub = blink.auth.onAuthStateChanged(async (state) => {
      if (state.user?.id) {
        const raw = localStorage.getItem('cartItems')
        const local: CartItem[] = raw ? JSON.parse(raw) : []
        if (local.length) {
          // ensure cart exists
          const carts = await blink.db.carts.list<{ id: string }>({ where: { userId: state.user.id }, limit: 1 })
          const cartId = carts[0]?.id || `cart_${Date.now()}`
          if (!carts[0]) await blink.db.carts.create({ id: cartId, userId: state.user.id, createdAt: String(Date.now()) })
          // upsert items
          for (const it of local) {
            const existing = await blink.db.cartItems.list<{ id: string; quantity: string }>({ where: { cartId, productId: it.productId }, limit: 1 })
            if (existing[0]) {
              const qty = Number(existing[0].quantity||'0') + it.quantity
              await blink.db.cartItems.update(existing[0].id, { quantity: String(qty) })
            } else {
              await blink.db.cartItems.create({
                id: `ci_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,
                cartId,
                productId: it.productId,
                title: it.title,
                price: it.price,
                imageUrl: it.imageUrl||'',
                quantity: String(it.quantity)
              })
            }
          }
          localStorage.removeItem('cartItems')
          await loadCart()
        }
      }
    })
    return unsub
  }, [])

  useEffect(() => { loadCart() }, [])

  const saveGuest = (next: CartItem[]) => {
    localStorage.setItem('cartItems', JSON.stringify(next))
    setItems(next)
  }

  const updateQty = async (index: number, delta: number) => {
    const me = await blink.auth.me().catch(()=>null)
    const next = [...items]
    const target = next[index]
    const newQty = Math.max(1, target.quantity + delta)
    target.quantity = newQty

    if (!me?.id) {
      saveGuest(next)
    } else {
      if (target.id) await blink.db.cartItems.update(target.id, { quantity: String(newQty) })
      setItems(next)
    }
  }

  const removeItem = async (index: number) => {
    const me = await blink.auth.me().catch(()=>null)
    const next = [...items]
    const [removed] = next.splice(index, 1)
    if (!me?.id) {
      saveGuest(next)
    } else {
      if (removed?.id) await blink.db.cartItems.delete(removed.id)
      setItems(next)
    }
  }

  const subtotal = useMemo(() => items.reduce((sum, it) => sum + Number(it.price||'0') * it.quantity, 0), [items])
  const discountAmt = useMemo(() => {
    if (!appliedPromo) return 0
    return appliedPromo.type === 'percent' ? subtotal * (appliedPromo.value/100) : appliedPromo.value
  }, [appliedPromo, subtotal])
  const total = Math.max(0, subtotal - discountAmt)

  const applyCode = async () => {
    if (!promoCode.trim()) return
    const promos = await blink.db.promotions.list<{ code: string; discountType: string; discountValue: string; isActive: string }>({
      where: { code: promoCode.trim() }, limit: 1
    })
    const p = promos[0]
    if (p && Number((p as any).isActive || '0') > 0) {
      const type = ((p as any).discountType || 'percent') as 'percent'|'amount'
      const value = Number((p as any).discountValue || '0')
      setAppliedPromo({ code: (p as any).code, type, value })
      localStorage.setItem('appliedPromo', JSON.stringify({ code: (p as any).code, type, value }))
    } else {
      setAppliedPromo(null)
      localStorage.removeItem('appliedPromo')
      alert('Invalid or inactive code')
    }
  }

  useEffect(() => {
    const raw = localStorage.getItem('appliedPromo')
    if (raw) setAppliedPromo(JSON.parse(raw))
  }, [])

  const proceedToCheckout = () => {
    if (items.length === 0) return
    navigate('/checkout')
  }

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
            {/* Cart table */}
            <div className="overflow-x-auto border rounded-lg">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4">Product</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-left p-4">Quantity</th>
                    <th className="text-left p-4">Total</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden">
                            {it.imageUrl && <img src={it.imageUrl} alt={it.title} className="w-full h-full object-cover" />}
                          </div>
                          <div className="font-medium">{it.title}</div>
                        </div>
                      </td>
                      <td className="p-4">${Number(it.price||'0').toFixed(2)}</td>
                      <td className="p-4">
                        <div className="inline-flex items-center border rounded">
                          <button onClick={() => updateQty(idx, -1)} className="px-3 py-2 hover:bg-gray-100"><Minus className="w-4 h-4"/></button>
                          <span className="px-5 border-x py-2">{it.quantity}</span>
                          <button onClick={() => updateQty(idx, 1)} className="px-3 py-2 hover:bg-gray-100"><Plus className="w-4 h-4"/></button>
                        </div>
                      </td>
                      <td className="p-4 font-semibold">${(Number(it.price||'0')*it.quantity).toFixed(2)}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => removeItem(idx)} className="text-gray-500 hover:text-red-600"><X className="w-5 h-5"/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                <Link to="/shop" className="text-sm underline">CONTINUE SHOPPING</Link>
                <Button variant="outline" className="text-sm">UPDATE CART</Button>
              </div>
            </div>

            {/* Summary */}
            <aside className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">DISCOUNT CODES</h3>
                <p className="text-sm text-gray-600 mb-3">Enter your coupon code if you have one</p>
                <div className="flex gap-2">
                  <input value={promoCode} onChange={(e)=>setPromoCode(e.target.value)} placeholder="Coupon code" className="flex-1 border rounded px-3 py-2 text-sm" />
                  <Button onClick={applyCode} className="bg-black hover:bg-gray-800 text-white">Apply</Button>
                </div>
                {appliedPromo && (
                  <p className="text-xs text-green-600 mt-2">Applied {appliedPromo.code} ({appliedPromo.type==='percent'?appliedPromo.value+'%':'-$'+appliedPromo.value})</p>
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
