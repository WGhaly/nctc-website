'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Database, Shield, BarChart3, Users, FolderKanban, GraduationCap, Rocket, Lock } from 'lucide-react'

export default function DigitalPlatform() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const innovationSamples = [
    { title: 'AI-Powered Diagnostics', trl: 7, commercialization: 85, marketReadiness: 78, businessCase: 92 },
    { title: 'Sustainable Water Filter', trl: 6, commercialization: 72, marketReadiness: 68, businessCase: 81 },
    { title: 'IoT Smart Agriculture', trl: 8, commercialization: 90, marketReadiness: 85, businessCase: 88 }
  ]

  const platformFeatures = [
    {
      icon: Database,
      title: 'Innovation Database',
      description: 'Curated catalog of research-ready technologies',
      color: 'from-blue-500 to-cyan-500',
      category: 'Core',
      isDatabase: true
    },
    {
      icon: Shield,
      title: 'IP Management',
      description: 'Track and protect intellectual property portfolios',
      color: 'from-purple-500 to-pink-500',
      category: 'Core'
    },
    {
      icon: Lock,
      title: 'Secure Deal Rooms',
      description: 'Private spaces for negotiations and partnerships',
      color: 'from-green-500 to-emerald-500',
      category: 'Collaboration'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Real-time KPIs and workflow management for OTCs',
      color: 'from-orange-500 to-red-500',
      category: 'Management'
    },
    {
      icon: FolderKanban,
      title: 'Project Tracking',
      description: 'Monitor progress from lab to market',
      color: 'from-indigo-500 to-purple-500',
      category: 'Management'
    },
    {
      icon: Users,
      title: 'Collaboration Tools',
      description: 'Connect researchers, investors, and industry partners',
      color: 'from-teal-500 to-cyan-500',
      category: 'Collaboration'
    },
    {
      icon: GraduationCap,
      title: 'Training Modules',
      description: 'Build commercialization capacity across the ecosystem',
      color: 'from-yellow-500 to-orange-500',
      category: 'Learning'
    },
    {
      icon: Rocket,
      title: 'Launch Support',
      description: 'Resources for spin-outs and product launches',
      color: 'from-pink-500 to-rose-500',
      category: 'Learning'
    }
  ]

  return (
    <section id="platform" className="py-20 bg-gradient-to-b from-white to-[#F7F9FC] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2C5DAA] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#62A7FF] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">The Digital Platform</h2>
          <p className="text-lg text-[#343A40] max-w-3xl mx-auto leading-relaxed">
            A comprehensive ecosystem connecting researchers, universities, industry partners, and investors
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {platformFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative ${index === 0 || index === 3 ? 'lg:col-span-2' : ''} ${index === 0 ? 'lg:row-span-2' : ''}`}
            >
              <div className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full overflow-hidden`}>
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                {/* Category badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-medium text-[#343A40]/60 bg-gray-100 px-2 py-1 rounded-full">
                    {feature.category}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-6 relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  {/* Glow effect */}
                  <div className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-300`}></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#112034] mb-3 group-hover:text-[#2C5DAA] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-[#343A40] leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Innovation Database Records */}
                {feature.isDatabase && (
                  <div className="mt-6 space-y-3">
                    {innovationSamples.map((innovation, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-100">
                        <div className="font-semibold text-sm text-[#112034] mb-2">{innovation.title}</div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-[#343A40]/70">TRL:</span>
                            <span className="font-semibold text-blue-600">{innovation.trl}/9</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#343A40]/70">Comm:</span>
                            <span className="font-semibold text-blue-600">{innovation.commercialization}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#343A40]/70">Market:</span>
                            <span className="font-semibold text-cyan-600">{innovation.marketReadiness}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#343A40]/70">Business:</span>
                            <span className="font-semibold text-cyan-600">{innovation.businessCase}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative bg-gradient-to-r from-[#112034] to-[#2C5DAA] rounded-3xl p-12 overflow-hidden"
        >
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%, white), linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%, white)',
              backgroundSize: '30px 30px',
              backgroundPosition: '0 0, 15px 15px'
            }}></div>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Research?
              </h3>
              <p className="text-white/90 text-lg max-w-2xl">
                Join the NCTC platform today and connect with Egypt's innovation ecosystem
              </p>
            </div>
            <Link
              href="/contact"
              className="group flex-shrink-0 inline-flex items-center gap-3 px-10 py-4 bg-white text-[#2C5DAA] font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Access the Platform Today
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
