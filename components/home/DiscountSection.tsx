"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DiscountSection() {
    const calculateTimeLeft = () => {
        const difference = +new Date("2026-01-01") - +new Date();
        let timeLeft: { [key: string]: number } = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }
        return timeLeft;
    }

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="relative rounded-lg overflow-hidden h-[400px] flex items-center justify-center text-center text-white p-4">
                    <Image 
                        src="/img/discount.jpg"
                        alt="Summer Sale"
                        fill
                        className="object-cover"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative space-y-4">
                        <div className="text-sm font-medium tracking-widest text-red-500">DISCOUNT</div>
                        <h2 className="text-5xl md:text-7xl font-bold">Summer 2024</h2>
                        <div className="text-2xl font-bold">SALE <span className="text-red-500">50%</span></div>
                        
                        <div className="flex gap-4 justify-center pt-4">
                            {Object.entries(timeLeft).map(([interval, value]) => (
                                <div key={interval} className="bg-white/90 backdrop-blur-sm rounded-lg p-4 min-w-[70px]">
                                    <div className="text-3xl font-bold text-black">{value}</div>
                                    <div className="text-xs text-gray-600 uppercase mt-1">{interval}</div>
                                </div>
                            ))}
                        </div>

                        <Link href="/shop">
                            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white mt-6">
                                SHOP NOW
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

