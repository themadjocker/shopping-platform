import { Truck, Award, Headphones, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'For all oder over $99'
  },
  {
    icon: Award,
    title: 'Money Back Guarantee',
    description: 'If good have Problems'
  },
  {
    icon: Headphones,
    title: 'Online Support 24/7',
    description: 'Dedicated support'
  },
  {
    icon: CreditCard,
    title: 'Payment Secure',
    description: '100% secure payment'
  }
];

export default function FeaturesSection() {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-4 group">
                            <div className="text-red-500">
                                <feature.icon className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                                <p className="text-sm text-gray-600">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}