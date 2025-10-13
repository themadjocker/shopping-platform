import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

function useQuery() {
  const { search } = useLocation()
  return new URLSearchParams(search)
}

export default function OrderSuccess() {
  const q = useQuery()
  const orderId = q.get('orderId')
  const [copied, setCopied] = useState(false)

  const copyId = async () => {
    if (!orderId) return
    await navigator.clipboard.writeText(orderId)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Order Successful</h1>
        <p className="text-gray-600 mb-6">Thank you for your purchase! A confirmation email has been sent.</p>
        {orderId && (
          <div className="inline-flex items-center gap-3 bg-gray-100 rounded px-4 py-2 mb-6">
            <span className="text-sm">Order ID: {orderId}</span>
            <button onClick={copyId} className="text-sm underline">{copied? 'Copied!' : 'Copy'}</button>
          </div>
        )}
        <div className="flex items-center justify-center gap-3">
          <Link to="/shop" className="underline">Continue Shopping</Link>
          <Link to="/" className="underline">Go Home</Link>
        </div>
      </section>
      <Footer />
    </div>
  )
}

