'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {Heart,ShoppingCart,ArrowRight,TrendingUp,Truck,Award,Headphones,CreditCard,Instagram,} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: 'women' | 'men' | 'accessories' | 'shoes';
  tag: 'New' | 'Sale' | null;
}

export const products: Product[] = [
  { id: '1', name: 'Buttons tweed blazer', price: 59.0, imageUrl: '/img/product/product-1.jpg', category: 'women', tag: 'New' },
  { id: '2', name: 'Flowy striped skirt', price: 49.0, imageUrl: '/img/product/product-2.jpg', category: 'women', tag: 'Sale' },
  { id: '3', name: 'Cotton T-Shirt', price: 39.0, imageUrl: '/img/product/product-3.jpg', category: 'men', tag: null },
  { id: '4', name: 'Slim striped pocket shirt', price: 45.0, imageUrl: '/img/product/product-4.jpg', category: 'men', tag: null },
  { id: '5', name: 'Dark wash Xavi jeans', price: 89.0, imageUrl: '/img/shop/shop-7.jpg', category: 'men', tag: 'New' },
  { id: '6', name: 'Classic sneakers', price: 65.0, imageUrl: '/img/shop/shop-8.jpg', category: 'shoes', tag: null },
  { id: '7', name: 'denim jacket', price: 79.0, imageUrl: '/img/shop/shop-9.jpg', category: 'women', tag: 'Sale' },
  { id: '8', name: 'Summer dress', price: 55.0, imageUrl: '/img/shop/shop-3.jpg', category: 'women', tag: null },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=300&fit=crop',
];

export default function Home() {
  const [countdown, setCountdown] = useState({ days: 29, hours: 23, minutes: 42, seconds: 54 });
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let s = prev.seconds - 1; let m = prev.minutes; let h = prev.hours; let d = prev.days;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        if (d < 0) { clearInterval(timer); return { days: 0, hours: 0, minutes: 0, seconds: 0 }; }
        return { days: d, hours: h, minutes: m, seconds: s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return products;
    if (activeTab === 'clothing') return products.filter(p => p.category === 'men' || p.category === 'women');
    return products.filter(p => p.category === activeTab);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="relative bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6 animate-fade-in">
                <Badge className="bg-red-600 text-white">SUMMER COLLECTION</Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">Fall - Winter<br />Collections 2030</h1>
                <p className="text-gray-600 text-lg max-w-md">A specialist label creating luxury essentials. Ethically crafted with an unwavering commitment to exceptional quality.</p>
                <Button size="lg" className="bg-black hover:bg-gray-800 text-white group">SHOP NOW <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Button>
                <div className="flex gap-8 pt-8">
                  <div><div className="text-3xl font-bold">200+</div><div className="text-sm text-gray-600">International Brands</div></div>
                  <div><div className="text-3xl font-bold">2,000+</div><div className="text-sm text-gray-600">High-Quality Products</div></div>
                  <div><div className="text-3xl font-bold">30,000+</div><div className="text-sm text-gray-600">Happy Customers</div></div>
                </div>
              </div>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[600px]">
                  <Image src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop" alt="Fashion model" fill className="object-cover" priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center"><TrendingUp className="w-6 h-6 text-white" /></div>
                    <div><div className="text-2xl font-bold">40%</div><div className="text-sm text-gray-600">Discount Available</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Women's Fashion", image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=400&fit=crop', link: '/shop?category=women' },
                { name: "Men's Fashion", image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=300&h=400&fit=crop', link: '/shop?category=men' },
                { name: 'Accessories', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=300&h=400&fit=crop', link: '/shop?category=accessories' },
                { name: 'Shoes', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=300&h=400&fit=crop', link: '/shop?category=shoes' }
              ].map((category) => (
                <Link key={category.name} href={category.link} className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={category.image} alt={category.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 1024px) 50vw, 25vw"/>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-bold mb-2">{category.name}</h3>
                    <div className="flex items-center text-white text-sm group-hover:translate-x-2 transition-transform">Shop Now <ArrowRight className="ml-2 w-4 h-4" /></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold mb-4">TRENDING THIS WEEK</h2><p className="text-gray-600 max-w-2xl mx-auto">Discover the hottest items everyone is talking about.</p></div>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full justify-center mb-8 bg-transparent border-b rounded-none h-auto p-0">
                <TabsTrigger value="all" className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black">All</TabsTrigger>
                <TabsTrigger value="clothing" className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black">Clothing</TabsTrigger>
                <TabsTrigger value="accessories" className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black">Accessories</TabsTrigger>
                <TabsTrigger value="shoes" className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black">Shoes</TabsTrigger>
              </TabsList>
              <TabsContent value={activeTab}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                      <div className="relative aspect-[3/4] overflow-hidden">
                        {product.tag && (<Badge className={`absolute top-4 left-4 z-10 ${product.tag === 'New' ? 'bg-green-500' : 'bg-red-600'} text-white`}>{product.tag}</Badge>)}
                        <Image src={product.imageUrl} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button aria-label="Add to wishlist" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"><Heart className="w-4 h-4" /></button>
                          <button aria-label="Add to cart" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"><ShoppingCart className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <div className="p-4"><h3 className="font-medium mb-2 group-hover:text-primary transition-colors">{product.name}</h3><p className="font-bold text-lg">${product.price.toFixed(2)}</p></div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
              <Image src="https://images.unsplash.com/photo-1558769132-cb1aea9c2f6d?w=1400&h=600&fit=crop" alt="Summer Sale" fill className="object-cover" sizes="100vw"/>
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white space-y-6">
                  <div className="text-sm font-medium tracking-widest">DISCOUNT</div>
                  <h2 className="text-5xl md:text-7xl font-bold text-red-600">Summer 2025</h2>
                  <div className="text-2xl font-bold">SALE <span className="text-red-600">50%</span></div>
                  <div className="flex gap-4 justify-center pt-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]"><div className="text-3xl font-bold text-black">{countdown.days}</div><div className="text-xs text-gray-600 uppercase mt-1">Day</div></div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]"><div className="text-3xl font-bold text-black">{countdown.hours}</div><div className="text-xs text-gray-600 uppercase mt-1">Hour</div></div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]"><div className="text-3xl font-bold text-black">{countdown.minutes}</div><div className="text-xs text-gray-600 uppercase mt-1">Min</div></div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]"><div className="text-3xl font-bold text-black">{countdown.seconds}</div><div className="text-xs text-gray-600 uppercase mt-1">Sec</div></div>
                  </div>
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white mt-6 border-2 border-white">SHOP NOW</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Truck, title: 'Free Shipping', description: 'For all order over $99' },
                { icon: Award, title: 'Money Back Guarantee', description: 'If good have Problems' },
                { icon: Headphones, title: 'Online Support 24/7', description: 'Dedicated support' },
                { icon: CreditCard, title: 'Payment Secure', description: '100% secure payment' }
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"><feature.icon className="w-8 h-8 text-white" /></div>
                  <div><h3 className="font-bold mb-1">{feature.title}</h3><p className="text-sm text-gray-600">{feature.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold mb-4">@ ashion_shop</h2><p className="text-gray-600">Follow us on Instagram for more inspiration</p></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {instagramImages.map((image, index) => (
                <Link key={index} href="https://instagram.com/ashion_shop" target="_blank" rel="noopener noreferrer" className="group relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all" aria-label={`View on Instagram: Image ${index + 1}`}>
                  <Image src={image} alt={`Instagram feed image ${index + 1}`} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 17vw" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center"><Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

