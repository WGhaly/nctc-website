'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Building2, Briefcase, TrendingUp, ArrowRight } from 'lucide-react'

export default function GetInvolved() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stakeholderGroups = [
    {
      icon: GraduationCap,
      title: 'Researchers & Universities',
      description: 'Join the OTC network and showcase your innovations on the platform',
      actions: [
        'Upload research projects',
        'Access training modules',
        'Connect with industry'
      ],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Building2,
      title: 'Corporate Partners',
      description: 'Discover ready-to-market technologies and innovation opportunities',
      actions: [
        'Browse innovation database',
        'Sponsor pilot programs',
        'License technologies'
      ],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      icon: Briefcase,
      title: 'Investors & VCs',
      description: 'Invest in Egypt\'s most promising research-driven ventures',
      actions: [
        'Access deal rooms',
        'Evaluate portfolios',
        'Fund spin-outs'
      ],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    }
  ]

  return (
    <section id="get-involved" className="py-20 bg-gradient-to-b from-[#F7F9FC] to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2C5DAA] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">Get Involved</h2>
          <p className="text-lg text-[#343A40] max-w-3xl mx-auto leading-relaxed">
            Be part of Egypt's national commercialization movement
          </p>
        </motion.div>

        {/* Stakeholder Cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-16">
          {stakeholderGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${group.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${group.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <group.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-[#112034] mb-3 group-hover:text-[#2C5DAA] transition-colors duration-300">
                    {group.title}
                  </h3>
                  <p className="text-[#343A40] mb-6 leading-relaxed">
                    {group.description}
                  </p>

                  {/* Action list */}
                  <ul className="space-y-3 mb-8">
                    {group.actions.map((action, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.15 + idx * 0.1 }}
                        className="flex items-center gap-3 text-[#343A40]"
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${group.color}`}></div>
                        <span className="text-sm">{action}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Card CTA */}
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${group.color} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" style={{ stroke: `url(#gradient-${index})` }} />
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={group.color.includes('blue') ? '#3B82F6' : group.color.includes('purple') ? '#A855F7' : '#10B981'} />
                          <stop offset="100%" stopColor={group.color.includes('cyan') ? '#06B6D4' : group.color.includes('pink') ? '#EC4899' : '#059669'} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </Link>
                </div>

                {/* Bottom accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${group.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative bg-gradient-to-r from-[#2C5DAA] to-[#62A7FF] rounded-3xl p-12 overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative z-10 text-center">
            <TrendingUp className="w-16 h-16 text-white mx-auto mb-6 opacity-90" />
            <h3 className="text-4xl font-bold text-white mb-4">
              Join the Movement Today
            </h3>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Participate in innovation clusters, access the digital platform, 
              or sponsor pilot programs. Your journey starts here.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-12 py-5 bg-white text-[#2C5DAA] font-bold rounded-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 text-lg"
            >
              Get Started Now
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xl"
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
