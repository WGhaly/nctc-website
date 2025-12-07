'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Network, Shield, Workflow, Globe, Users, Zap } from 'lucide-react'

export default function OTCNetwork() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: Network,
      title: 'Connected Network',
      description: 'All OTCs unified in a single coordinated ecosystem'
    },
    {
      icon: Workflow,
      title: 'Standardized Workflows',
      description: 'Consistent processes across all institutions'
    },
    {
      icon: Shield,
      title: 'IP Protection',
      description: 'Robust scouting and protection mechanisms'
    },
    {
      icon: Globe,
      title: 'National Coverage',
      description: 'Universities and research centers across Egypt'
    },
    {
      icon: Users,
      title: 'Easy Integration',
      description: 'Join the network and integrate your labs seamlessly'
    },
    {
      icon: Zap,
      title: 'Fast Access',
      description: 'Industry-ready innovations at your fingertips'
    }
  ]

  return (
    <section id="otc-network" className="py-20 bg-gradient-to-b from-[#F7F9FC] to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-10 w-80 h-80 bg-[#2C5DAA] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#62A7FF] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">National OTC Network</h2>
          <p className="text-lg text-[#343A40] max-w-3xl mx-auto leading-relaxed">
            Egypt's Offices of Technology Commercialization (OTCs) are now connected into a single, 
            coordinated national network.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                {/* Icon container */}
                <div className="mb-6 relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2C5DAA] to-[#62A7FF] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2C5DAA] to-[#62A7FF] opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#112034] mb-3 group-hover:text-[#2C5DAA] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-[#343A40] leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C5DAA] to-[#62A7FF] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Network Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#112034] to-[#2C5DAA] rounded-3xl p-12 mb-12 overflow-hidden"
        >
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}></div>
          </div>

          <div className="relative z-10 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 mx-auto mb-6 relative"
            >
              <Network className="w-24 h-24 text-white opacity-80" />
            </motion.div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Join Egypt's Innovation Network
            </h3>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Standardized workflows, IP scouting, and commercialization pipelines ensure 
              that research outputs are visible, accessible, and ready for industry adoption.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-[#2C5DAA] font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Join the OTC Network
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-16 h-16 border-2 border-white/20 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  )
}
