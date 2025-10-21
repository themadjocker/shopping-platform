
import { Instagram as InstagramIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const instagramImages = [
  '/img/instagram/insta-1.jpg',
  '/img/instagram/insta-2.jpg',
  '/img/instagram/insta-3.jpg',
  '/img/instagram/insta-4.jpg',
  '/img/instagram/insta-5.jpg',
  '/img/instagram/insta-6.jpg',
];

export default function InstagramSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
            <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Instagram</h2>
                <p className="text-gray-600 max-w-md mx-auto md:mx-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <h3 className="text-2xl font-bold mt-4 font-serif italic text-red-500">#Ashion_shop</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
                {instagramImages.slice(0, 3).map((image, index) => (
                <Link
                    key={index}
                    href="#"
                    className="group relative aspect-square rounded-lg overflow-hidden"
                    aria-label={`View on Instagram: Image ${index + 1}`}
                >
                    <Image
                        src={image}
                        alt={`Instagram image ${index + 1}`}
                        className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <InstagramIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                </Link>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}

