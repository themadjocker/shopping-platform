import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, ArrowRight, TrendingUp, Truck, Award, HeadphonesIcon, CreditCard, Instagram as InstagramIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

// Mock data for trending products
const trendingProducts = [
  {
    id: 1,
    name: 'Buttons tweed blazer',
    price: 59.0,
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop',
    badge: 'NEW',
    category: 'clothing'
  },
  {
    id: 2,
    name: 'Flowy striped skirt',
    price: 49.0,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
    badge: null,
    category: 'clothing'
  },
  {
    id: 3,
    name: 'Cotton T-Shirt',
    price: 39.0,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop',
    badge: 'SALE',
    category: 'accessories'
  },
  {
    id: 4,
    name: 'Slim striped pocket shirt',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop',
    badge: null,
    category: 'accessories'
  },
  {
    id: 5,
    name: 'Leather handbag',
    price: 89.0,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
    badge: 'NEW',
    category: 'shoes'
  },
  {
    id: 6,
    name: 'Classic sneakers',
    price: 65.0,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    badge: null,
    category: 'shoes'
  },
  {
    id: 7,
    name: 'Denim jacket',
    price: 79.0,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    badge: 'SALE',
    category: 'clothing'
  },
  {
    id: 8,
    name: 'Summer dress',
    price: 55.0,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
    badge: null,
    category: 'clothing'
  }
]

// Instagram feed images
const instagramImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=300&fit=crop'
]

export default function Home() {
  const [countdown, setCountdown] = useState({
    days: 29,
    hours: 23,
    minutes: 42,
    seconds: 54
  })

  const [activeTab, setActiveTab] = useState('all')

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else {
          seconds = 59
          if (minutes > 0) {
            minutes--
          } else {
            minutes = 59
            if (hours > 0) {
              hours--
            } else {
              hours = 23
              if (days > 0) {
                days--
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const filteredProducts = activeTab === 'all' 
    ? trendingProducts 
    : trendingProducts.filter(p => p.category === activeTab)

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              <Badge className="bg-red-600 text-white">SUMMER COLLECTION</Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Fall - Winter
                <br />
                Collections 2030
              </h1>
              <p className="text-gray-600 text-lg max-w-md">
                A specialist label creating luxury essentials. Ethically crafted with an unwavering commitment to exceptional quality.
              </p>
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white group">
                SHOP NOW
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              {/* Stats */}
              <div className="flex gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold">200+</div>
                  <div className="text-sm text-gray-600">International Brands</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">2,000+</div>
                  <div className="text-sm text-gray-600">High-Quality Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">30,000+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop" 
                  alt="Fashion model"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">40%</div>
                    <div className="text-sm text-gray-600">Discount Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Women's Fashion", image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=400&fit=crop', link: '/womens' },
              { name: "Men's Fashion", image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=300&h=400&fit=crop', link: '/mens' },
              { name: 'Accessories', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=300&h=400&fit=crop', link: '/accessories' },
              { name: 'Shoes', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=300&h=400&fit=crop', link: '/shoes' }
            ].map((category, index) => (
              <Link 
                key={index}
                to={category.link}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold mb-2">{category.name}</h3>
                  <div className="flex items-center text-white text-sm group-hover:translate-x-2 transition-transform">
                    Shop Now <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">TRENDING THIS WEEK</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the hottest items everyone is talking about. From must-have accessories to statement pieces.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-center mb-8 bg-transparent border-b rounded-none h-auto p-0">
              <TabsTrigger 
                value="all" 
                className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="clothing" 
                className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Clothing
              </TabsTrigger>
              <TabsTrigger 
                value="accessories" 
                className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Accessories
              </TabsTrigger>
              <TabsTrigger 
                value="shoes" 
                className="px-6 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Shoes
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value={activeTab}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      {product.badge && (
                        <Badge 
                          className={`absolute top-4 left-4 z-10 ${
                            product.badge === 'NEW' 
                              ? 'bg-green-500' 
                              : product.badge === 'SALE'
                              ? 'bg-red-600'
                              : 'bg-black'
                          } text-white`}
                        >
                          {product.badge}
                        </Badge>
                      )}
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                      <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Discount Banner */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea9c2f6d?w=1400&h=600&fit=crop" 
              alt="Summer Sale"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white space-y-6">
                <div className="text-sm font-medium tracking-widest">DISCOUNT</div>
                <h2 className="text-5xl md:text-7xl font-bold text-red-600">Summer 2019</h2>
                <div className="text-2xl font-bold">SALE <span className="text-red-600">50%</span></div>
                
                {/* Countdown Timer */}
                <div className="flex gap-4 justify-center pt-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]">
                    <div className="text-3xl font-bold text-black">{countdown.days}</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">Day</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]">
                    <div className="text-3xl font-bold text-black">{countdown.hours}</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">Hour</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]">
                    <div className="text-3xl font-bold text-black">{countdown.minutes}</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">Min</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[80px]">
                    <div className="text-3xl font-bold text-black">{countdown.seconds}</div>
                    <div className="text-xs text-gray-600 uppercase mt-1">Sec</div>
                  </div>
                </div>

                <Button size="lg" className="bg-black hover:bg-gray-800 text-white mt-6 border-2 border-white">
                  SHOP NOW
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: 'Free Shipping',
                description: 'For all oder over $99'
              },
              {
                icon: Award,
                title: 'Money Back Guarantee',
                description: 'If good have Problems'
              },
              {
                icon: HeadphonesIcon,
                title: 'Online Support 24/7',
                description: 'Dedicated support'
              },
              {
                icon: CreditCard,
                title: 'Payment Secure',
                description: '100% secure payment'
              }
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-4 group">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">@ ashion_shop</h2>
            <p className="text-gray-600">Follow us on Instagram for more inspiration</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((image, index) => (
              <a 
                key={index}
                href="https://instagram.com/ashion_shop" 
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <img 
                  src={image} 
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <InstagramIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
