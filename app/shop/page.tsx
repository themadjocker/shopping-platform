import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart, ShoppingCart, X } from 'lucide-react'
import blink from '@/blink/client'
import { products as placeholderProducts } from '@/lib/placeholder-data'

interface Product {
  id: string
  title: string
  price: string // stored as TEXT in DB
  category?: string
  imageUrl?: string
  createdAt?: string
}

const categories = [
  { key: 'women', label: "Women's" },
  { key: 'men', label: "Men's" },
  { key: 'accessories', label: 'Accessories' },
  { key: 'shoes', label: 'Shoes' },
]

const sortOptions = [
  { key: 'popularity', label: 'Popularity' },
  { key: 'newest', label: 'Newest' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc', label: 'Price: High to Low' },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  const activeCategory = searchParams.get('category') || ''
  const activeSort = searchParams.get('sort') || 'popularity'

  useEffect(() => {
    setLoading(true)
    try {
      const base: Product[] = placeholderProducts.map((p: any, idx: number) => ({
        id: p.id,
        title: p.name,
        price: String(p.price),
        category: p.category,
        imageUrl: p.image_url,
        createdAt: String(Date.now() - idx * 100000),
      }))

      let result = activeCategory ? base.filter((b) => b.category === activeCategory) : base

      if (activeSort === 'price_asc' || activeSort === 'price_desc') {
        result = [...result].sort((a, b) => {
          const pa = Number(a.price || '0')
          const pb = Number(b.price || '0')
          return activeSort === 'price_asc' ? pa - pb : pb - pa
        })
      } else if (activeSort === 'newest') {
        result = [...result].sort((a, b) => Number(b.createdAt || '0') - Number(a.createdAt || '0'))
      }

      setProducts(result)
    } catch (e) {
      console.error('Failed to load products', e)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [activeCategory, activeSort])

  const handleCategoryClick = (key: string) => {
    const next = new URLSearchParams(searchParams)
    if (key === activeCategory) next.delete('category')
    else next.set('category', key)
    setSearchParams(next, { replace: true })
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = new URLSearchParams(searchParams)
    next.set('sort', e.target.value)
    setSearchParams(next, { replace: true })
  }

  const removeTag = (type: 'category' | 'sort') => {
    const next = new URLSearchParams(searchParams)
    if (type === 'category') next.delete('category')
    if (type === 'sort') next.delete('sort')
    setSearchParams(next, { replace: true })
  }

  const addToCart = async (p: Product) => {
    try {
      const me = await blink.auth.me().catch(() => null)
      const price = String(p.price ?? '0')
      if (!me?.id) {
        // guest cart in localStorage
        const raw = localStorage.getItem('cartItems')
        const items = raw ? JSON.parse(raw) : []
        const idx = items.findIndex((it: any) => it.productId === p.id)
        if (idx >= 0) items[idx].quantity += 1
        else items.push({ productId: p.id, title: p.title, price, imageUrl: p.imageUrl, quantity: 1 })
        localStorage.setItem('cartItems', JSON.stringify(items))
        return
      }

      // user cart in DB
      const carts = await blink.db.carts.list<{ id: string }>({ where: { userId: me.id }, limit: 1 })
      const cartId = carts[0]?.id || `cart_${Date.now()}`
      if (!carts[0]) {
        await blink.db.carts.create({ id: cartId, userId: me.id, createdAt: String(Date.now()) })
      }
      const existing = await blink.db.cartItems.list<{ id: string; quantity: string }>({ where: { cartId, productId: p.id }, limit: 1 })
      if (existing[0]) {
        const qty = Number(existing[0].quantity || '0') + 1
        await blink.db.cartItems.update(existing[0].id, { quantity: String(qty) })
      } else {
        await blink.db.cartItems.create({
          id: `ci_${Date.now()}`,
          cartId,
          productId: p.id,
          title: p.title,
          price,
          imageUrl: p.imageUrl || '',
          quantity: '1'
        })
      }
    } catch (e) {
      console.error('Add to cart failed', e)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="border rounded-lg p-4 h-fit sticky top-24">
            <h3 className="font-bold mb-4">CATEGORIES</h3>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat.key}>
                  <button
                    onClick={() => handleCategoryClick(cat.key)}
                    className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 ${activeCategory===cat.key ? 'bg-black text-white' : ''}`}
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h3 className="font-bold mb-2">SORT BY</h3>
              <select 
                value={activeSort}
                onChange={handleSortChange}
                className="w-full border rounded px-3 py-2 text-sm"
              >
                {sortOptions.map(o => (
                  <option key={o.key} value={o.key}>{o.label}</option>
                ))}
              </select>
            </div>
          </aside>

          {/* Products area */}
          <div>
            {/* Active tags */}
            <div className="flex flex-wrap items-center gap-2 mb-4 min-h-[40px]">
              {activeCategory && (
                <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Category: {categories.find(c=>c.key===activeCategory)?.label}
                  <button onClick={() => removeTag('category')} aria-label="Remove category"><X className="w-4 h-4"/></button>
                </span>
              )}
              {activeSort && (
                <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Sort: {sortOptions.find(s=>s.key===activeSort)?.label}
                  <button onClick={() => removeTag('sort')} aria-label="Remove sort"><X className="w-4 h-4"/></button>
                </span>
              )}
            </div>

            {loading ? (
              <div className="py-20 text-center text-gray-500">Loading products...</div>
            ) : products.length === 0 ? (
              <div className="py-20 text-center text-gray-500">No products found.</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(p => (
                  <div key={p.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-[3/4] bg-gray-100">
                      {p.imageUrl && (
                        <Link to={`/product/${p.id}`}>
                          <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </Link>
                      )}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); e.preventDefault(); addToCart(p) }} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <Link to={`/product/${p.id}`} className="block">
                        <h3 className="font-medium mb-2 group-hover:text-primary transition-colors truncate" title={p.title}>{p.title}</h3>
                      </Link>
                      <p className="font-bold text-lg">${Number(p.price||'0').toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
