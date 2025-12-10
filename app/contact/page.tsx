'use client'

import Footer from '@/components/Footer'
import ContactForm from '@/app/contact/form'

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-16 bg-[#F7F9FC]">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Contact Form via Tally */}
        <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
          <div className="w-full">
            <h1 className="text-4xl font-bold text-[#112034] mb-4">Contact Us</h1>
            <p className="text-[#343A40] mb-8">
              Get in touch with NCTC for inquiries, platform access, partnerships, or media requests.
            </p>

            <ContactForm />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}
