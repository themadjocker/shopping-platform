'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Header from '@/components/layout/Header' 
import Footer from '@/components/layout/Footer' 
import { toast } from 'sonner'

// --- ZOD Schema for form validation ---
const ContactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(1, 'Message is required'),
})

type ContactForm = z.infer<typeof ContactSchema>

export default function Contact() {
  const { 
    register, 
    handleSubmit, 
    reset, 
    formState: { errors, isSubmitting } 
  } = useForm<ContactForm>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: '', email: '', message: '' }
  })

  // --- Form Submission Handler ---
  const onSubmit = async (data: ContactForm) => {
    // Simulated API call delay for demonstration
    await new Promise(r => setTimeout(r, 700)) 
    
    // In a real application, you would make an actual POST request here
    console.log('Form Submitted:', data)

    reset()
    toast.success('Thank you! Your message has been sent successfully.')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-['Inter']">
      <Header /> 
      <main className="flex-grow">
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start bg-white shadow-2xl rounded-2xl p-8 md:p-12 border border-gray-100">

            {/* Contact Information Section */}
            <div className="space-y-8">
              <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight leading-snug">
                Lets Build Something Great Together
              </h1>
              <p className="text-lg text-gray-600">
                We are always looking for new challenges. Reach out to discuss your project, or just say hello!
              </p>

              <div className="space-y-8 pt-6">
                <ContactDetail 
                  // Placeholder icon for 'Location'
                  icon="M9 12.75a3 3 0 116 0 3 3 0 01-6 0zM12 18a7.5 7.5 0 007.5-7.5c0-4.142-3.358-7.5-7.5-7.5S4.5 6.358 4.5 10.5A7.5 7.5 0 0012 18z"
                  title="Visit Us" 
                  value="123 Commerce St, Suite 400, Digital City, CA 90210"
                />
                <ContactDetail 
                  // Placeholder icon for 'Mail'
                  icon="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75M21.75 6.75a2.25 2.25 0 00-2.25-2.25H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.902l-3.208 2.139a.75.75 0 01-.886 0l-3.208-2.139a2.25 2.25 0 01-1.07-1.902V6.75"
                  title="Email" 
                  value="hello@yourcompany.com"
                />
                <ContactDetail 
                  // Placeholder icon for 'Phone'
                  icon="M2.25 6.75l10.5 5.25L21 6.75M1.5 18V5.25a2.25 2.25 0 012.25-2.25h16.5a2.25 2.25 0 012.25 2.25V18"
                  title="Phone" 
                  value="+1 (555) 555-1234"
                />
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="p-6 md:p-8 bg-white rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-8 text-gray-800">Send Us a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    id="name"
                    type="text"
                    {...register('name')}
                    className={`w-full border rounded-xl px-4 py-3 text-base transition duration-200 focus:ring-2 focus:ring-black focus:border-black ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    id="email"
                    type="email" 
                    {...register('email')}
                    className={`w-full border rounded-xl px-4 py-3 text-base transition duration-200 focus:ring-2 focus:ring-black focus:border-black ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    id="message"
                    rows={6}
                    {...register('message')}
                    className={`w-full border rounded-xl px-4 py-3 text-base transition duration-200 focus:ring-2 focus:ring-black focus:border-black ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-black text-white font-semibold tracking-wide uppercase px-6 py-3 rounded-xl shadow-lg hover:bg-gray-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {isSubmitting ? 'Sending...' : 'SEND MESSAGE'}
                </button>
              </form>
            </div>

          </div>
        </section>
      </main>
      <Footer /> 
    </div>
  )
}

// Helper component for clean display of contact details
function ContactDetail({ icon, title, value }: { icon: string, title: string, value: string }) {
  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 p-4 bg-gray-900 text-white rounded-full shadow-lg">
        {/* Simple SVG icon using the passed path */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="text-gray-600">{value}</p>
      </div>
    </div>
  )
}
