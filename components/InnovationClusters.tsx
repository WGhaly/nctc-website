'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Heart, Sprout, Zap, Atom, Cpu, Landmark } from 'lucide-react'

export default function InnovationClusters() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const clusters = [
    { 
      name: 'HealthTech', 
      icon: Heart,
      description: 'Medical innovation & biotechnology',
      color: 'from-red-500 to-pink-500'
    },
    { 
      name: 'Agri-Tech', 
      icon: Sprout,
      description: 'Smart agriculture & food security',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'Climate & Energy', 
      icon: Zap,
      description: 'Renewable energy solutions',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      name: 'Advanced Materials', 
      icon: Atom,
      description: 'Nanotechnology & materials science',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Deep Tech', 
      icon: Cpu,
      description: 'AI, quantum & advanced computing',
      color: 'from-purple-500 to-indigo-500'
    },
    { 
      name: 'Cultural Heritage Tech', 
      icon: Landmark,
      description: 'Digital preservation & archaeology',
      color: 'from-amber-600 to-yellow-600'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="clusters" className="py-20 bg-white relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F7F9FC] via-white to-[#F7F9FC]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">
            Innovation Clusters
          </h2>
          <p className="text-lg text-[#343A40] max-w-4xl mx-auto leading-relaxed">
            NCTC's innovation clusters organize research around Egypt's priority sectors. 
            Clusters provide mentorship, access to prototyping facilities, and curated industry 
            problem briefs. By participating, researchers and innovators accelerate the translation 
            of ideas into pilot projects, licenses, and commercial applications.
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {clusters.map((cluster, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              style={{ perspective: 1000 }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cluster.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${cluster.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}></div>
              
              <div className="relative p-8 text-center">
                {/* Icon with animated gradient background */}
                <div className="mb-6 flex justify-center">
                  <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${cluster.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                    <cluster.icon className="w-10 h-10 text-white" strokeWidth={2} />
                    
                    {/* Pulse effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cluster.color} animate-ping opacity-20`}></div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#112034] mb-3 group-hover:text-[#2C5DAA] transition-colors duration-300">
                  {cluster.name}
                </h3>
                
                {/* Description */}
                <p className="text-[#343A40] text-sm">
                  {cluster.description}
                </p>

                {/* Bottom accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cluster.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center"
        >
          <Link 
            href="/contact" 
            className="group relative px-10 py-4 bg-gradient-to-r from-[#2C5DAA] to-[#62A7FF] text-white font-semibold rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Explore Our Clusters</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#62A7FF] to-[#2C5DAA] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
