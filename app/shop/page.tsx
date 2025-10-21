'use client'

import { useMemo, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Heart, ShoppingCart, Star, ChevronDown, ListFilter } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { products as placeholderProducts, categories as placeholderCategories } from '@/scripts/placeholder-data';
import { ProductCardType } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Slider } from "@/components/ui/slider";

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

// --- Main Shop Logic Component ---
function ShopPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // State derived from URL for shareability and SSR
  const activeCategory = searchParams.get('category');
  const sortOption = (searchParams.get('sort') as SortOption) || 'default';
  const maxPrice = Number(searchParams.get('price')) || 1000;
  const products: ProductCardType[] = placeholderProducts as ProductCardType[];
  const categories = placeholderCategories;


  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    if (activeCategory) {
      filtered = filtered.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
    }

    filtered = filtered.filter(p => p.price <= maxPrice);

    switch (sortOption) {
      case 'price-asc': return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...filtered].sort((a, b) => b.price - a.price);
      case 'name-asc': return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc': return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
      default: return filtered;
    }
  }, [products, activeCategory, sortOption, maxPrice]);

  const updateQuery = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const sortOptionsMap: { [key in SortOption]: string } = {
    'default': 'Default',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    'name-asc': 'Name: A-Z',
    'name-desc': 'Name: Z-A',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <section className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbPage>Shop</BreadcrumbPage></BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm self-start">
                <h2 className="text-xl font-bold mb-6 border-b pb-4">Categories</h2>
                <ul className="space-y-3 text-gray-700">
                    <li className={`cursor-pointer hover:text-red-600 transition-colors ${!activeCategory ? 'font-bold text-red-600' : ''}`} onClick={() => updateQuery('category', null)}>All</li>
                    {categories.map(cat => (
                        <li key={cat.name} className={`cursor-pointer hover:text-red-600 transition-colors flex justify-between items-center ${activeCategory === cat.name.toLowerCase() ? 'font-bold text-red-600' : ''}`} onClick={() => updateQuery('category', cat.name.toLowerCase())}>
                            <span>{cat.name}</span>
                            <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5">{cat.count}</span>
                        </li>
                    ))}
                </ul>

                <h2 className="text-xl font-bold mt-8 mb-6 border-b pb-4">Filter by Price</h2>
                <div className="space-y-4">
                    <Slider defaultValue={[maxPrice]} max={1000} step={10} onValueChange={(value: number[]) => updateQuery('price', value[0].toString())} />
                    <div className="text-sm text-gray-600">Price: $0 - ${maxPrice}</div>
                </div>
            </aside>

            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-gray-600">Showing {filteredAndSortedProducts.length} of {products.length} results</p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center gap-2">
                        <ListFilter className="w-4 h-4" />
                        Sort by: {sortOptionsMap[sortOption]}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {Object.entries(sortOptionsMap).map(([key, value]) => (
                        <DropdownMenuItem key={key} onSelect={() => updateQuery('sort', key === 'default' ? null : key)}>
                          {value}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map(product => (
                  <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                    <Link href={`/products/${product.id}`} className="block">
                      <div className="relative aspect-[3/4] overflow-hidden">
                        {product.tag && (
                          <Badge className={`absolute top-4 left-4 z-10 ${product.tag === 'New' ? 'bg-green-500' : 'bg-red-600'} text-white`}>{product.tag}</Badge>
                        )}
                        {/* Use the correct 'imageUrl' property here */}
                        <Image src={product.imageUrl} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </div>
                    </Link>
                    <div className="p-4 text-center flex flex-col flex-grow">
                      <div className="flex justify-center items-center mb-2">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                      </div>
                      <h3 className="font-medium mb-2 group-hover:text-red-600 transition-colors h-12 line-clamp-2">{product.name}</h3>
                      <p className="font-bold text-lg mt-auto">${product.price.toFixed(2)}</p>
                    </div>
                     <div className="p-4 border-t opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                        <Button variant="outline" className="w-full" aria-label="Add to wishlist"><Heart className="w-4 h-4" /></Button>
                        <Button className="w-full flex items-center gap-2 bg-black text-white hover:bg-gray-800" aria-label="Add to cart"><ShoppingCart className="w-4 h-4" /> Add to cart</Button>
                      </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function ShopPageWrapper() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading...</div>}>
            <ShopPageContent />
        </Suspense>
    )
}