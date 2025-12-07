'use client'

import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center">
            <Image 
              src="/nctc-logo.png" 
              alt="NCTC" 
              width={150} 
              height={40}
              className="h-10 w-auto"
            />
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/#about" className="text-[#343A40] hover:text-[#2C5DAA] transition">
              About
            </Link>
            <Link href="/#how-it-works" className="text-[#343A40] hover:text-[#2C5DAA] transition">
              How It Works
            </Link>
            <Link href="/#clusters" className="text-[#343A40] hover:text-[#2C5DAA] transition">
              Clusters
            </Link>
            <Link href="/#platform" className="text-[#343A40] hover:text-[#2C5DAA] transition">
              Platform
            </Link>
            <Link href="/contact" className="text-[#343A40] hover:text-[#2C5DAA] transition">
              Contact
            </Link>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/#about" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              About
            </Link>
            <Link href="/#how-it-works" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              How It Works
            </Link>
            <Link href="/#clusters" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Clusters
            </Link>
            <Link href="/#platform" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Platform
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
