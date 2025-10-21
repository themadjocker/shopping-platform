"use client";

import { Heart, Layers, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { ProductCardType } from "@/lib/types";
import Link from 'next/link';

type ProductCardProps = {
  product: ProductCardType;
};

export default function ProductCard({ product }: ProductCardProps) {
  if (!product) {
    return null; // Or a loading skeleton
  }

  return (
    <div className="group relative">
      <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-gray-200">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.imageUrl} // This now correctly matches the type
            alt={product.name}
            fill
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={false}
          />
        </Link>

        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
          <Button variant="outline" size="icon" className="bg-white hover:bg-white" aria-label="Compare">
            <Layers className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-white hover:bg-white" aria-label="Add to Wishlist">
            <Heart className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-white hover:bg-white" aria-label="Add to Cart">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
        {product.tag && (
            <div className={`absolute top-4 left-4 text-xs font-semibold text-white px-2 py-1 rounded ${
                product.tag === 'New' ? 'bg-green-500'
                : product.tag === 'Sale' ? 'bg-red-500'
                : 'bg-gray-500'
            }`}>
                {product.tag}
            </div>
        )}
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <a href={`/products/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
        </div>
        <p className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

