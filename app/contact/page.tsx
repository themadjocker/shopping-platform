'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { toast } from 'sonner'

const ContactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(1, 'Message is required'),
})

type ContactForm = z.infer<typeof ContactSchema>

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: '', email: '', message: '' }
  })

  const onSubmit = async (data: ContactForm) => {
    await new Promise(r => setTimeout(r, 700)) // simulated submission
    reset()
    toast.success('Thank you! Your message has been sent.')
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info */}
          <div>
            <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>
            <p className="text-gray-600 mb-8 max-w-prose">We love hearing from you. Send us a message and our team will get back within 1–2 business days.</p>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-gray-600">123 Fashion Ave, Suite 200, New York, NY 10001</p>
              </div>
              <div className="grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-600">support@ashion.example</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Send Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input 
                  type="text" 
                  {...register('name')} 
                  className={`w-full border rounded px-3 py-2 text-sm ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input 
                  type="email" 
                  {...register('email')}
                  className={`w-full border rounded px-3 py-2 text-sm ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea 
                  rows={6}
                  {...register('message')}
                  className={`w-full border rounded px-3 py-2 text-sm ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-black text-white px-5 py-2.5 rounded hover:bg-gray-900 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
