import { motion } from 'framer-motion'
import { MessageCircle, Clock } from 'lucide-react'

export default function CustomerService() {
  return (
    <section className="bg-primary py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <MessageCircle className="w-6 h-6 text-white" />
            <div>
              <span className="text-white font-bold">客服中心</span>
              <span className="text-white/60 text-xs ml-2 uppercase">CUSTOMER SERVICE</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {['客服1号', '客服2号', '客服3号'].map((name) => (
              <button
                key={name}
                className="flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">{name}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-white/80">
            <Clock className="w-4 h-4" />
            <span className="text-sm">在线时间 AM 8:30 - PM 8:00</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
