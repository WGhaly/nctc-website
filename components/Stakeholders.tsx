'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Building2, Briefcase } from 'lucide-react'

export default function Stakeholders() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stakeholderGroups = [
    {
      title: 'Researchers & Universities',
      description: 'Turn your innovations into market-ready technologies. Access resources, mentorship, and funding opportunities to accelerate your inventions.',
      icon: GraduationCap,
      color: 'from-blue-500 to-indigo-600',
      stats: '500+ Researchers'
    },
    {
      title: 'Industry & Corporates',
      description: 'Discover Egypt\'s innovation pipeline, license technologies, co-develop solutions, and pilot new ideas directly from leading research institutions.',
      icon: Building2,
      color: 'from-emerald-500 to-teal-600',
      stats: '100+ Partners'
    },
    {
      title: 'Investors & Partners',
      description: 'Explore IP-backed opportunities, pilots, and spin-outs, with secure access to vetted, high-potential technologies.',
      icon: Briefcase,
      color: 'from-purple-500 to-pink-600',
      stats: '50+ Investors'
    }
  ]

  return (
    <section id="stakeholders" className="py-20 bg-gradient-to-b from-[#F7F9FC] to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#2C5DAA] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-[#62A7FF] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6">
            For Stakeholders
          </h2>
          <p className="text-xl text-[#343A40] max-w-3xl mx-auto">
            Join Egypt's innovation ecosystem and transform research into impact
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-12">
          {stakeholderGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${group.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <group.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  
                  {/* Stats badge */}
                  <div className={`mt-4 inline-block px-4 py-1 rounded-full bg-gradient-to-r ${group.color} text-white text-sm font-semibold shadow-md`}>
                    {group.stats}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#112034] mb-4 relative group-hover:text-[#2C5DAA] transition-colors duration-300">
                  {group.title}
                </h3>
                <p className="text-[#343A40] leading-relaxed relative">
                  {group.description}
                </p>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${group.color} opacity-5 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <Link 
            href="/contact" 
            className="group relative px-10 py-4 bg-gradient-to-r from-[#2C5DAA] to-[#62A7FF] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Involved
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
