import { motion } from 'framer-motion'

const crossBorder = [
  { name: '速卖通', en: 'AliExpress' },
  { name: 'WISH', en: 'WISH' },
  { name: '来赞达', en: 'Lazada' },
  { name: '亚马逊', en: 'Amazon' },
  { name: 'EBAY', en: 'eBay' },
  { name: '乐天', en: 'ICHIBA' },
]

const domestic = [
  { name: '微信', en: 'WeChat' },
  { name: 'Shopee', en: 'Shopee' },
  { name: '淘宝', en: 'Taobao' },
  { name: '拼多多', en: 'Pinduoduo' },
  { name: '京东', en: 'JD' },
  { name: '天猫', en: 'Tmall' },
]

export default function CrossBorder() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-3">支持跨境 各类平台拿货</h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Cross-border platforms */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {crossBorder.map((p) => (
              <div
                key={p.en}
                className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
              >
                <p className="text-accent font-bold text-sm">{p.en}</p>
                <p className="text-text-gray text-xs mt-1">{p.name}</p>
              </div>
            ))}
          </motion.div>

          {/* Center Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&q=80"
                alt="跨境供应"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/70 flex flex-col items-center justify-center text-white text-center p-4">
                <p className="text-xl sm:text-2xl font-bold mb-1">跨境金牌供应商</p>
                <p className="text-[10px] tracking-wider uppercase leading-tight">CROSS-BORDER GOLD<br/>MEDAL SUPPLIER</p>
              </div>
            </div>
          </motion.div>

          {/* Domestic platforms */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {domestic.map((p) => (
              <div
                key={p.en}
                className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
              >
                <p className="text-accent font-bold text-sm">{p.name}</p>
                <p className="text-text-gray text-xs mt-1">{p.en}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
