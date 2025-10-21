"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from '@/components/products/ProductCard';
import { products as allProducts } from '@/scripts/placeholder-data';
import { ProductCardType } from '@/lib/types';


const ProductGrid = ({ products }: { products: ProductCardType[] }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
);

export default function NewProducts() {
    const [activeTab, setActiveTab] = useState('all');
    const allTabProducts = allProducts.slice(0, 8) as ProductCardType[];
    const womenTabProducts = allProducts.filter(p => p.category === 'women') as ProductCardType[];
    const menTabProducts = allProducts.filter(p => p.category === 'men') as ProductCardType[];
    const accessoriesTabProducts = allProducts.filter(p => p.category === 'accessories') as ProductCardType[];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">NEW PRODUCTS</h2>
                    <p className="text-lg text-gray-500 mt-2">Discover the latest additions to our collection</p>
                </div>  
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mx-auto h-auto max-w-md">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="women">Womens</TabsTrigger>
                        <TabsTrigger value="men">Mens</TabsTrigger>
                        <TabsTrigger value="accessories">Accessories</TabsTrigger>
                    </TabsList> 
                    <TabsContent value="all">
                        <ProductGrid products={allTabProducts} />
                    </TabsContent>
                    <TabsContent value="women">
                         <ProductGrid products={womenTabProducts} />
                    </TabsContent>
                    <TabsContent value="men">
                         <ProductGrid products={menTabProducts} />
                    </TabsContent>
                    <TabsContent value="accessories">
                         <ProductGrid products={accessoriesTabProducts} />
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
}
