'use client'

import { SparklesCore } from './SparklesCore'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-[#112034] via-[#112034] to-[#2C5DAA]">
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          Introducing Egypt's<br />
          <span className="text-[#62A7FF]">National Center for Technology Commercialization</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-4 max-w-4xl"
        >
          Connecting Research, Innovation, and Industry on One National Platform
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-white/75 mb-12 max-w-3xl"
        >
          The NCTC is Egypt's national engine for turning research into real-world technologies. 
          By uniting university and research institute Offices of Technology Commercialization (OTCs), 
          thematic innovation clusters, and a digital platform, we streamline the journey from lab to market.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link 
            href="/#platform" 
            className="px-8 py-4 bg-white text-[#112034] font-semibold rounded-lg hover:bg-[#F7F9FC] transition shadow-lg"
          >
            Explore the Platform
          </Link>
          <Link 
            href="/#otc-network" 
            className="px-8 py-4 bg-[#62A7FF] text-white font-semibold rounded-lg hover:bg-[#2C5DAA] transition shadow-lg"
          >
            Join the OTC Network
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
