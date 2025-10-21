'use client';

import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { blogPosts as placeholderPosts } from '@/scripts/placeholder-data'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Breadcrumb Navigation */}
        <section className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/">Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>Blog</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <h1 className="text-center text-4xl font-bold mb-12">Our Blog</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {placeholderPosts.map((post) => (
              <Link href={`/blog/${post.id}`} key={post.id}>
                <article className="bg-white border rounded-lg overflow-hidden hover:shadow-xl transition-shadow group h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 w-full">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">{post.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-3 flex-grow">{post.snippet}</p>
                    <div className="mt-4 text-sm font-semibold text-red-600 group-hover:underline">
                      Read More
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
