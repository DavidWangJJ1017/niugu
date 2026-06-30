import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const products = [
  { name: '螺纹塞', path: '/products/luowensai' },
  { name: '螺纹盖', path: '/products/luowengai' },
  { name: '推入塞', path: '/products/tuirusai' },
  { name: '推入盖', path: '/products/tuirugai' },
  { name: '法兰保护盖', path: '/products/falanbaohugai' },
  { name: '硅胶盖和塞', path: '/products/guijiaogaihesai' },
]

export default function ProductNav() {
  return (
    <section className="py-16 lg:py-24 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-2">产品快速导航</h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-8 h-0.5 bg-primary" />
            <div className="w-2 h-2 bg-primary rotate-45" />
            <div className="w-8 h-0.5 bg-primary" />
          </div>
        </motion.div>

        <div className="bg-primary rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link
                  to={product.path}
                  className="group block bg-gradient-to-br from-accent-light to-accent rounded-xl p-6 sm:p-8 text-center text-white hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                >
                  <h3 className="text-xl sm:text-2xl font-bold mb-4">{product.name}</h3>
                  <div className="inline-flex items-center gap-1 text-sm border border-white/40 rounded px-3 py-1 group-hover:bg-white/10 transition-colors">
                    点击进入
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
