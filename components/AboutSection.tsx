'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Target, Eye, Zap } from 'lucide-react'

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  }

  const cards = [
    {
      icon: Target,
      title: "Mission",
      description: "To accelerate the commercialization of research outputs nationally and internationally, ensuring every innovation has a path to industry adoption and impact.",
      gradient: "from-[#2C5DAA] to-[#62A7FF]"
    },
    {
      icon: Eye,
      title: "Vision",
      description: "Position Egypt as a regional leader in IP-driven innovation, bridging universities, researchers, entrepreneurs, and global industry partners.",
      gradient: "from-[#62A7FF] to-[#2C5DAA]"
    },
    {
      icon: Zap,
      title: "Why Now",
      description: "Innovation is the backbone of economic growth. By providing structured commercialization pipelines and digital tools, NCTC enables Egypt's research ecosystem to compete globally.",
      gradient: "from-[#2C5DAA] to-[#112034]"
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-[#F7F9FC] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2C5DAA] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#62A7FF] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#112034] mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#112034] to-[#2C5DAA]">
            About NCTC
          </h2>
          <p className="text-xl text-[#343A40] max-w-4xl mx-auto leading-relaxed">
            The National Center for Technology Commercialization (NCTC) is officially live. 
            As Egypt's unified commercialization hub, we provide the infrastructure, processes, 
            and networks needed to transform research outputs into market-ready technologies.
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 20px 40px rgba(44, 93, 170, 0.2)",
                transition: { duration: 0.3 }
              }}
              className="group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 hover:border-[#2C5DAA]/30 transition-all duration-300"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-[#112034] mb-4 relative">
                {card.title}
              </h3>
              <p className="text-[#343A40] leading-relaxed relative">
                {card.description}
              </p>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
