import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { posts as placeholderPosts } from '@/lib/placeholder-data'

export default function Blog() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placeholderPosts.map((post) => (
            <article key={post.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">{post.snippet}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
