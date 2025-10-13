import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Home, ChevronRight, Minus, Plus, ShoppingBag, ListIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock product data
const product = {
  id: 1,
  name: 'ESSENTIAL STRUCTURED BLAZER',
  brand: 'Brand: SKMEI',
  description: 'More Men Watches from SKMEI',
  price: 75.0,
  originalPrice: 83.0,
  rating: 5,
  reviewCount: 138,
  inStock: true,
  colors: [
    { name: 'Orange', value: '#D2691E', available: true },
    { name: 'Black', value: '#000000', available: true },
    { name: 'Peach', value: '#FFDAB9', available: true }
  ],
  sizes: ['XS', 'S', 'M', 'L'],
  images: [
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop'
  ],
  fullDescription: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut loret fugit, sed quia consequuntur magni lores eos qui ratione voluptatem sequi nesciunt. Neque porro lorem quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  specifications: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.'
}

const relatedProducts = [
  {
    id: 2,
    name: 'Buttons tweed blazer',
    price: 59.0,
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=300&h=400&fit=crop',
    badge: 'NEW'
  },
  {
    id: 3,
    name: 'Flowy striped skirt',
    price: 49.0,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop',
    badge: null
  },
  {
    id: 4,
    name: 'Cotton T-Shirt',
    price: 39.0,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300&h=400&fit=crop',
    badge: 'OUT OF STOCK'
  },
  {
    id: 5,
    name: 'Slim striped pocket shirt',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=300&h=400&fit=crop',
    badge: null
  }
]

export default function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name)
  const [selectedSize, setSelectedSize] = useState('M')

  const handleQuantityChange = (type: 'increment' | 'decrement') => {
    if (type === 'increment') {
      setQuantity(prev => prev + 1)
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-serif italic">
              Ashion
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-primary">HOME</Link>
              <Link to="/womens" className="text-sm font-medium hover:text-primary">WOMEN'S</Link>
              <Link to="/mens" className="text-sm font-medium hover:text-primary">MEN'S</Link>
              <Link to="/shop" className="text-sm font-medium hover:text-primary border-b-2 border-black pb-1">SHOP</Link>
              <Link to="/blog" className="text-sm font-medium hover:text-primary">BLOG</Link>
              <Link to="/contact" className="text-sm font-medium hover:text-primary">CONTACT</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="hover:text-primary">
                <Search className="w-5 h-5" />
              </button>
              <button className="hover:text-primary">
                <Heart className="w-5 h-5" />
              </button>
              <button className="hover:text-primary flex items-center">
                <ShoppingCart className="w-5 h-5" />
                <span className="ml-2 text-sm">$0.00</span>
              </button>
              <Link to="/login" className="text-sm hover:text-primary">
                Login / Register
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="border-b bg-gray-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <Link to="/" className="flex items-center hover:text-primary">
              <Home className="w-4 h-4 mr-1" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link to="/womens" className="hover:text-primary">
              Women's
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-400">Essential structured blazer</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="flex gap-4">
            <div className="flex flex-col space-y-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-24 border-2 rounded overflow-hidden ${
                    selectedImage === index ? 'border-black' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden relative group">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-sm text-gray-600 mb-3">{product.brand}</p>
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">({product.reviewCount} reviews )</span>
              </div>
            </div>

            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold text-red-600">${product.price.toFixed(1)}</span>
              <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(1)}</span>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.fullDescription.substring(0, 200)}...
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium w-32">Quantity:</span>
                <div className="flex items-center border rounded">
                  <button 
                    onClick={() => handleQuantityChange('decrement')}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-2 border-x">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange('increment')}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  ADD TO CART
                </Button>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">
                  <Heart className="w-4 h-4 mr-2" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" className="flex-1">
                  <ListIcon className="w-4 h-4 mr-2" />
                  Compare
                </Button>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center">
                <span className="text-sm font-medium w-32">Availability:</span>
                <Badge variant={product.inStock ? "default" : "secondary"} className="bg-green-500">
                  In Stock
                </Badge>
              </div>
              
              <div className="flex items-start">
                <span className="text-sm font-medium w-32">Available color:</span>
                <div className="flex space-x-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-6 h-6 rounded-full border-2 ${
                        selectedColor === color.name ? 'border-black' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-sm font-medium w-32">Available size:</span>
                <div className="flex space-x-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-1 border rounded ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <span className="text-sm font-medium w-32">Promotions:</span>
                <span className="text-sm text-gray-600">Free shipping</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-center border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger 
                value="description" 
                className="px-8 py-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Description
              </TabsTrigger>
              <TabsTrigger 
                value="specification" 
                className="px-8 py-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Specification
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="px-8 py-4 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
              >
                Reviews ( 2 )
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="py-8">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-xl font-bold mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {product.fullDescription}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="specification" className="py-8">
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-600 leading-relaxed">
                  {product.specifications}
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="py-8">
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">RELATED PRODUCTS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div key={relatedProduct.id} className="group">
                <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-4 aspect-[3/4]">
                  {relatedProduct.badge && (
                    <Badge 
                      className={`absolute top-4 left-4 z-10 ${
                        relatedProduct.badge === 'NEW' 
                          ? 'bg-green-500' 
                          : 'bg-black'
                      }`}
                    >
                      {relatedProduct.badge}
                    </Badge>
                  )}
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100">
                      <Search className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h3 className="font-medium mb-2">{relatedProduct.name}</h3>
                <p className="font-bold">${relatedProduct.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">About Us</h3>
              <p className="text-sm text-gray-600 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                  <span className="text-xs">f</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                  <span className="text-xs">t</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                  <span className="text-xs">in</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Shop</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">New Arrivals</a></li>
                <li><a href="#" className="hover:text-primary">Accessories</a></li>
                <li><a href="#" className="hover:text-primary">Men</a></li>
                <li><a href="#" className="hover:text-primary">Women</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Information</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Newsletter</h3>
              <p className="text-sm text-gray-600 mb-4">
                Subscribe to receive updates, access to exclusive deals, and more.
              </p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border rounded-l focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="rounded-l-none bg-black hover:bg-gray-800">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 Ashion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
