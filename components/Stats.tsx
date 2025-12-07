'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { TrendingUp, Users, Lightbulb, Award } from 'lucide-react'

export default function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  })

  const stats = [
    {
      icon: Users,
      value: 500,
      suffix: '+',
      label: 'Active Researchers',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lightbulb,
      value: 250,
      suffix: '+',
      label: 'Innovations Registered',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: TrendingUp,
      value: 100,
      suffix: '+',
      label: 'Industry Partners',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Award,
      value: 50,
      suffix: '+',
      label: 'Technologies Licensed',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-[#112034] via-[#2C5DAA] to-[#62A7FF]">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-white/80">
            Driving innovation across Egypt's research ecosystem
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -2, 2, 0],
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Glass morphism card */}
              <div className="relative h-full bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 overflow-hidden">
                {/* Gradient glow on hover */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <div className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                    <stat.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>

                  {/* Number */}
                  <div className="text-5xl font-bold text-white mb-3">
                    {inView ? (
                      <>
                        <CountUp
                          end={stat.value}
                          duration={2.5}
                          delay={index * 0.2}
                        />
                        <span>{stat.suffix}</span>
                      </>
                    ) : (
                      <span>0{stat.suffix}</span>
                    )}
                  </div>

                  {/* Label */}
                  <p className="text-white/80 text-lg font-medium">
                    {stat.label}
                  </p>
                </div>

                {/* Decorative elements */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full transform translate-x-16 -translate-y-16`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        ></motion.div>
      </div>
    </section>
  )
}
