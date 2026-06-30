import { motion } from 'framer-motion'

const stats = [
  { num: '9', unit: '年', label: '行业经验' },
  { num: '2000', unit: 'm²', label: '厂房面积' },
  { num: '1000', unit: '万件', label: '年产量' },
  { num: '18+', unit: '台', label: '生产设备' },
]

export default function FactoryIntro() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-2">工厂介绍</h2>
          <p className="text-sm text-text-light tracking-widest uppercase">FACTORY INTRODUCTION</p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4" />
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl overflow-hidden shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80"
              alt="海天注塑机生产线"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-sm font-medium">海天注塑机生产线</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-text-dark leading-[1.9] text-base mb-6">
              国塑橡塑制品（宁波）有限公司厂址位于浙江省宁波市，是一家拥有近10年橡塑制品生产经验的源头工厂。具有原料优、生产快、加工好、库存足、出货快等优势。可以为您提供贴牌、定制LOGO、来图定制、来样定制等定制服务。
            </p>
            <p className="text-text-dark leading-[1.9] text-base mb-6">
              工厂目前具备2个生产车间、拥有生产设备18台，每日产量高达10万个，仓库面积高达2000平方米，储存有现货上千款，每天可出货10万件。现货支持48小时发货，定制产品7天拿样。
            </p>
            <p className="text-accent font-bold text-lg">欢迎新老客户实地考察！</p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-gray-200">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center px-4"
              >
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-1">
                  {stat.num}
                  <span className="text-xl lg:text-2xl ml-0.5">{stat.unit}</span>
                </div>
                <div className="text-text-gray text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
