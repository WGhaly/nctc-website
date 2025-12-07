'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Upload, Search, Handshake, TrendingUp, Check } from 'lucide-react'

export default function HowItWorks() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const steps = [
    {
      number: '01',
      title: 'Upload Research',
      description: 'Universities and OTCs identify promising technologies and upload them to the platform',
      icon: Upload,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'Get Matched',
      description: 'AI-powered algorithms match innovations with industry partners and investors',
      icon: Search,
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: '03',
      title: 'Collaborate',
      description: 'Manage projects, develop prototypes, and negotiate licensing agreements',
      icon: Handshake,
      color: 'from-green-500 to-emerald-500'
    },
    {
      number: '04',
      title: 'Commercialize',
      description: 'Launch products, spin-out companies, and bring innovations to market',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-white to-[#F7F9FC] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#2C5DAA] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">How It Works</h2>
          <p className="text-lg text-[#343A40] max-w-3xl mx-auto leading-relaxed">
            The NCTC connects research, innovation, and industry through a single, unified system
          </p>
        </motion.div>

        {/* Timeline Steps */}
        <div ref={ref} className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Card */}
                <div className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent">
                  {/* Number Badge */}
                  <div className={`absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="mb-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-md`}>
                      <step.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#112034] mb-3 group-hover:text-[#2C5DAA] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#343A40] text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Check icon */}
                  <div className="mt-4 flex items-center gap-2 text-sm text-[#2C5DAA] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Check className="w-4 h-4" />
                    <span className="font-medium">Learn more</span>
                  </div>

                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center mt-16"
        >
          <Link 
            href="/#platform" 
            className="group relative px-10 py-4 bg-gradient-to-r from-[#2C5DAA] to-[#62A7FF] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Discover How the Platform Works
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#62A7FF] to-[#2C5DAA] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
