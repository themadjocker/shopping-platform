import Image from "next/image";

const categories = [
    { name: "Men's fashion", items: 358, image: '/img/categories/category-2.jpg', link: '/shop?category=men' },
    { name: "Kid's fashion", items: 273, image: '/img/categories/category-3.jpg', link: '/shop?category=kids' },
    { name: 'Cosmetics', items: 159, image: '/img/categories/category-4.jpg', link: '/shop?category=cosmetics' },
    { name: 'Accessories', items: 792, image: '/img/categories/category-5.jpg', link: '/shop?category=accessories' },
];

export default function HeroSection() {
  return (
    <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Main Banner */}
            <div className="lg:col-span-1 relative rounded-lg overflow-hidden group aspect-[0.78] md:aspect-auto h-[560px]">
                <a href="/shop?category=women" className="block h-full">
                    <Image
                        src="/img/banner/banner-1.jpg"
                        alt="Women's Fashion"
                        className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent flex flex-col justify-end p-8">
                        <h2 className="text-4xl font-bold text-white">Women’s fashion</h2>
                        <p className="text-white mt-2 max-w-xs">Sitamet, consectetur adipiscing elit, sed do eiusmod tempor incidid-unt labore edolore magna aliquapendisse ultrices gravida.</p>
                        <div className="mt-4 text-white font-bold inline-flex items-center group-hover:underline">
                            SHOP NOW
                        </div>
                    </div>
                </a>
            </div>

            {/* Side Grid */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-8">
                {categories.map((category) => (
                    <div key={category.name} className="relative rounded-lg overflow-hidden group aspect-square md:aspect-[1.2]">
                        <a href={category.link} className="block h-full">
                            <Image
                                src={category.image}
                                alt={category.name}
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col items-center justify-center text-center p-4">
                                <h3 className="text-2xl font-bold text-white shadow-lg">{category.name}</h3>
                                <p className="text-white text-sm font-semibold shadow-md">{category.items} items</p>
                                <div className="mt-2 text-white text-sm font-bold group-hover:underline border-b-2 border-red-500 pb-1">
                                    SHOP NOW
                                </div>
                            </div>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}

