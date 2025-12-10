'use client'

import { useState, FormEvent } from 'react'

export default function ContactForm() {
  const [result, setResult] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult("")

    const formData = new FormData(event.currentTarget)
    formData.append("access_key", "fe544ceb-3f48-4081-a2d8-b449a022c623")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()
      setResult(data.success ? "Message sent successfully!" : "Failed to send message. Please try again.")
    } catch (_error) {
      setResult("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name"
          required
          className="w-full px-6 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>
      <div className="space-y-2">
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email"
          required
          className="w-full px-6 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>
      <div className="space-y-2">
        <textarea 
          name="message" 
          placeholder="Your Message"
          rows={6}
          required
          className="w-full px-6 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
        />
      </div>
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
      {result && (
        <p className="text-center text-sm text-gray-900 bg-gray-100 border border-gray-300 rounded-lg py-3 px-4">
          {result}
        </p>
      )}
    </form>
  )
}