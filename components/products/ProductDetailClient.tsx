'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Minus, Plus, ShoppingBag, Truck, CheckCircle } from 'lucide-react';
import type { Product, Color, Size } from '@/lib/types';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {

  const [selectedColor, setSelectedColor] = useState<Color>(product.colors.find(c => c.available) || product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes.find(s => s.available) || product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [mainImage, setMainImage] = useState<string>(product.images[0]);
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [cartNotification, setCartNotification] = useState<string | null>(null);

  const handleQuantityChange = useCallback((change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!product.inStock || !selectedColor.available || !selectedSize.available) {
      setCartNotification("Cannot add item: selection is out of stock.");
      setTimeout(() => setCartNotification(null), 3000);
      return;
    }
    const itemToAdd = { productId: product.id, name: product.name, color: selectedColor.name, size: selectedSize.name, quantity, price: product.price };
    console.log("--- Item Dispatched to Global Cart State ---", itemToAdd);
    setCartNotification(`Added ${quantity} x ${product.name} to cart!`);
    setTimeout(() => setCartNotification(null), 3000);
  }, [product, selectedColor, selectedSize, quantity]);

  return (
    <>
      {cartNotification && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-xl text-white shadow-2xl transition-all duration-500 transform ${cartNotification.includes('Cannot') ? 'bg-red-600' : 'bg-green-600'}`}>
              <CheckCircle className="inline w-5 h-5 mr-2" />
              {cartNotification}
          </div>
      )}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-1/2 flex flex-col-reverse lg:flex-row gap-4">
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto w-full lg:w-20 lg:max-h-[600px] pb-2 lg:pb-0">
              {product.images.map((image, index) => (
                <div key={index} className={`w-20 h-20 min-w-[5rem] relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${mainImage === image ? 'border-indigo-600 shadow-lg scale-[1.05]' : 'border-gray-200 hover:border-indigo-400'}`} onClick={() => setMainImage(image)}>
                  <Image src={image} alt={`Product thumbnail ${index + 1}`} fill style={{ objectFit: 'cover' }} sizes="80px" />
                </div>
              ))}
            </div>
            <div className="flex-grow w-full h-[500px] sm:h-[600px] relative rounded-xl overflow-hidden shadow-2xl">
              <Image src={mainImage} alt={product.name} priority fill style={{ objectFit: 'cover' }} sizes="(max-width: 1024px) 100vw, 50vw" />
              {product.originalPrice > product.price && (
                  <Badge className="absolute top-4 left-4 bg-red-600 text-white text-md py-1 px-3 rounded-full font-extrabold transform rotate-[-5deg]">
                      SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </Badge>
              )}
            </div>
          </div>
          <div className="lg:w-1/2 space-y-7">
            <div className="flex items-center gap-3">
              <Badge className={`px-3 py-1 text-sm font-bold ${product.inStock ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'} transition`}>
                {product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
              </Badge>
              <p className="text-sm text-gray-500 font-medium tracking-wider">{product.brand}</p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tighter">{product.name}</h1>
            <div className="flex items-center gap-4">
              <span className="text-5xl font-bold text-indigo-700">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="text-2xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <div className="flex items-center gap-3 text-yellow-500">
              {Array(5).fill(0).map((_, i) => (
                <svg key={i} className={`w-6 h-6 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.916 1.48-8.279L.0 9.306l8.332-1.151L12 .587z"/></svg>
              ))}
              <span className="text-base text-gray-700 font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-base text-gray-500">({product.reviewCount} Reviews)</span>
            </div>
            <p className="text-gray-700 leading-relaxed pt-2 border-t border-gray-100">{product.description}</p>
            <div className="pt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Color: <span className="font-normal text-indigo-600">{selectedColor.name}</span></h3>
              <div className="flex gap-4">
                {product.colors.map(color => (
                  <div key={color.name} className={`w-10 h-10 rounded-full border-2 cursor-pointer transition-all duration-150 relative flex items-center justify-center ${color.available ? (selectedColor.name === color.name ? 'border-indigo-600 ring-2 ring-indigo-300 scale-110' : 'hover:border-indigo-400') : 'border-gray-200 opacity-50 cursor-not-allowed'}`} style={{ backgroundColor: color.value }} onClick={() => color.available && setSelectedColor(color)} title={color.available ? color.name : `${color.name} (Out of stock)`} aria-label={`Select color ${color.name}`}>
                    {!color.available && <span className="absolute inset-0 block transform rotate-45 border-t-2 border-red-500"></span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Size: <span className="font-normal text-indigo-600">{selectedSize.name}</span></h3>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <Button key={size.name} variant="outline" className={`w-14 h-11 text-base font-medium transition-all duration-200 ${selectedSize.name === size.name ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 shadow-md' : 'text-gray-800 hover:bg-gray-100 border-gray-300'} ${!size.available && 'opacity-40 line-through cursor-not-allowed hover:bg-white'}`} onClick={() => size.available && setSelectedSize(size)} disabled={!size.available}>
                    {size.name.split(' ')[0]}
                  </Button>
                ))}
              </div>
            </div>
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-full sm:w-36 h-12 shadow-sm">
                <Button variant="ghost" className="p-0 w-1/3 h-full rounded-none hover:bg-gray-100" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}><Minus className="h-5 w-5" /></Button>
                <span className="w-1/3 text-center text-xl font-bold text-gray-800 border-x border-gray-300">{quantity}</span>
                <Button variant="ghost" className="p-0 w-1/3 h-full rounded-none hover:bg-gray-100" onClick={() => handleQuantityChange(1)}><Plus className="h-5 w-5" /></Button>
              </div>
              <Button className="flex-1 h-12 bg-indigo-600 text-white text-lg font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-400/50 transition-all duration-300 transform hover:scale-[1.01] disabled:opacity-50" onClick={handleAddToCart} disabled={!product.inStock || !selectedColor.available || !selectedSize.available}>
                <ShoppingBag className="h-6 w-6 mr-2" />
                Add to Cart - ${ (product.price * quantity).toFixed(2) }
              </Button>
              <Button variant="outline" className={`w-12 h-12 rounded-full p-0 transition-colors ${isWishlisted ? 'border-red-500 text-red-500 bg-red-50' : 'border-gray-300 text-gray-600 hover:bg-gray-100'}`} onClick={() => setIsWishlisted(!isWishlisted)} title="Add to Wishlist">
                <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-red-500' : ''}`} />
              </Button>
            </div>
            <div className="pt-4 space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 text-sm text-gray-700"><Truck className="h-5 w-5 text-indigo-600" /> <span className="font-semibold">FREE SHIPPING</span> on orders over $100. Estimated delivery: 3-5 days.</div>
                <div className="flex items-center gap-3 text-sm text-gray-700"><CheckCircle className="h-5 w-5 text-indigo-600" /> <span className="font-semibold">EASY RETURNS</span>: 30-day money-back guarantee.</div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-t-lg p-0 h-auto">
              <TabsTrigger value="description" className="py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-colors duration-200 text-base font-semibold">Description</TabsTrigger>
              <TabsTrigger value="details" className="py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-colors duration-200 text-base font-semibold">Specifications</TabsTrigger>
              <TabsTrigger value="reviews" className="py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-colors duration-200 text-base font-semibold">Customer Reviews ({product.reviewCount})</TabsTrigger>
            </TabsList>
            <div className="bg-white p-8 border border-t-0 rounded-b-xl shadow-lg">
              <TabsContent value="description">
                <p className="text-gray-700 leading-relaxed text-base">{product.description} The tailored fit ensures a sharp profile without being restrictive. This blazer transitions seamlessly from the boardroom to an evening event, making it an indispensable piece in your collection. Its luxurious feel and attention to detail reflect its premium craftsmanship.</p>
              </TabsContent>
              <TabsContent value="details">
                <ul className="list-disc list-inside space-y-3 text-gray-700 text-base ml-4">
                  {product.details.map((detail, index) => (<li key={index} className="pl-2">{detail}</li>))}
                </ul>
              </TabsContent>
              <TabsContent value="reviews">
                <p className="text-gray-500">Reviews for **{product.name}** are currently being loaded. This section would typically display aggregated star ratings, filters, and individual customer comments.</p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 pb-2 border-indigo-100">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {[1, 2, 3, 4, 5].map(i => (
                  <Link href={`/products/related-${i}`} key={i} className="group block bg-white rounded-xl shadow-md p-4 text-center overflow-hidden hover:shadow-xl transition-all duration-300">
                      <div className="w-full h-40 bg-gray-100 mb-3 rounded-lg relative overflow-hidden">
                          <Image src={`https://placehold.co/400x400/F5F5F5/333333?text=Related+${i}`} alt={`Related Item ${i}`} fill style={{ objectFit: 'cover' }} className="group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <p className="text-base font-semibold text-gray-800 group-hover:text-indigo-600 transition">Related Item Name</p>
                      <span className="text-sm text-gray-500 font-bold">$129.99</span>
                  </Link>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

