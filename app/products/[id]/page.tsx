import React, { type JSX } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductDetailClient from '@/components/products/ProductDetailClient';
import type { Product } from '@/lib/types';

// This data fetching function runs only on the server.
const getProductDetails = async (id: string): Promise<Product | null> => {
  console.log(`Fetching product details for ID: ${id} on the server...`);
  const staticProduct: Product = {
    id: id,
    name: 'LUXURY TAILORED WOOL BLAZER',
    brand: 'SKMEI High Fashion',
    description: 'A masterpiece of tailoring, this blazer is crafted from 100% sustainably sourced merino wool. It features a modern, structured silhouette, silk lining, and handcrafted genuine horn buttons. Designed for all-day comfort and undeniable sophistication.',
    price: 349.99,
    originalPrice: 499.99,
    rating: 4.8,
    reviewCount: 255,
    inStock: true,
    colors: [
      { name: 'Navy Blue', value: '#1A237E', available: true },
      { name: 'Charcoal Grey', value: '#36454F', available: true },
      { name: 'Deep Olive', value: '#556B2F', available: false },
    ],
    sizes: [
      { name: 'S (36)', available: true },
      { name: 'M (38)', available: true },
      { name: 'L (40)', available: true },
      { name: 'XL (42)', available: false },
    ],
    images: [
      'https://placehold.co/800x1000/1A237E/FFFFFF?text=Navy+Blazer+Front',
      'https://placehold.co/800x1000/1A237E/CCCCCC?text=Navy+Blazer+Side',
      'https://placehold.co/800x1000/1A237E/AAAAAA?text=Fabric+Detail',
      'https://placehold.co/800x1000/1A237E/888888?text=Model+Shot',
    ],
    details: [
      'Fabric Composition: 100% Merino Wool',
      'Lining: 100% Silk',
      'Care Instructions: Professional Dry Clean Only',
      'Manufacturing: Hand-tailored in Milan, Italy',
      'Pockets: Two flap pockets, one chest welt pocket, and two internal pockets',
    ],
    tag: 'New',
  };
  await new Promise(resolve => setTimeout(resolve, 500));
  if (id === 'not-found') return null;
  return staticProduct;
};

interface ProductPageProps {
  params: { id: string };
}

// No 'use client' here. This is a Server Component.
// It CAN be async and it CAN return a Promise<JSX.Element>.
export default async function ProductPage({ params }: ProductPageProps): Promise<JSX.Element> {
  const productId = params.id;
  const product = await getProductDetails(productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center p-8 bg-gray-50">
          <div className="text-center bg-white p-10 rounded-xl shadow-2xl">
            <h1 className="text-4xl font-extrabold text-red-600 mb-4">Product Not Found</h1>
            <p className="text-xl text-gray-700 mb-6">We could not locate the product with ID: **{productId}**.</p>
            <Link href="/shop" className="mt-6 inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
              Explore Our Shop
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* The Server Component renders the Client Component and passes data down as props */}
        <ProductDetailClient product={product} />
      </main>
      <Footer />
    </div>
  );
}

