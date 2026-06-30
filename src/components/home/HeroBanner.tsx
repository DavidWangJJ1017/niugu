import { motion } from 'framer-motion'

export default function HeroBanner() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 tracking-wide"
        >
          国塑橡塑制品(宁波)有限公司
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm sm:text-base text-white/80 mb-4 tracking-widest uppercase"
        >
          GUOSU RUBBER AND PLASTIC PRODUCTS (NINGBO CO., LTD.)
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-16 h-0.5 bg-accent" />
          <div className="w-3 h-3 bg-accent rotate-45" />
          <div className="w-16 h-0.5 bg-accent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8"
        >
          {['量大价优', '快速发货'].map((tag) => (
            <span
              key={tag}
              className="bg-accent hover:bg-accent-light text-white px-6 py-2.5 rounded-full text-base sm:text-lg font-medium transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10"
        >
          {['厂家直供', '专业定制'].map((tag) => (
            <span
              key={tag}
              className="bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-full text-base sm:text-lg font-medium transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed"
        >
          丰富的品类，多种材质，上千种规格库存，专业技术支持，自有工厂满足您的各种需求！
        </motion.p>
      </div>
    </section>
  )
}
