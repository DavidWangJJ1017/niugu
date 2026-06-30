import { motion } from 'framer-motion'
import { Building2, ShieldCheck, Wrench, MessageCircle, CheckSquare, ShoppingCart, Copy, Truck, Smile, Headset } from 'lucide-react'

const topFeatures = [
  { icon: Building2, title: '厂家供应', desc: '集开发、生产、销售为一体' },
  { icon: ShieldCheck, title: '行业经验丰富', desc: '丰富的生产服务经验' },
  { icon: Wrench, title: '加工定制', desc: '按客户需求定制，交期准时' },
]

const steps = [
  { icon: MessageCircle, name: '沟通定制需求', step: '步骤1' },
  { icon: CheckSquare, name: '确认款式', step: '步骤2' },
  { icon: ShoppingCart, name: '下单付款', step: '步骤3' },
  { icon: Copy, name: '批量生产', step: '步骤4' },
  { icon: Truck, name: '日期交货', step: '步骤5' },
  { icon: Smile, name: '收货好评', step: '步骤6' },
  { icon: Headset, name: '售后服务', step: '步骤7' },
]

export default function CustomizationProcess() {
  return (
    <section>
      {/* Top Features Bar */}
      <div className="bg-primary py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0">
            {topFeatures.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className={`flex items-center gap-4 px-4 lg:px-8 ${
                  index < topFeatures.length - 1 ? 'lg:border-r lg:border-white/20' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-0.5">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Steps */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-3">按需定制 把控做工细节</h2>
            <div className="w-16 h-1.5 bg-accent mx-auto rounded-full" />
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {steps.map((s, index) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col items-center relative"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-primary rounded-xl flex items-center justify-center mb-3 hover:bg-primary-light transition-colors">
                  <s.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <p className="text-white text-xs sm:text-sm font-medium bg-primary px-3 py-1 rounded mb-1">{s.name}</p>
                <p className="text-text-light text-xs">{s.step}</p>
                {/* Connector - only visible between items on same row in desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden xl:block absolute -right-3 top-10">
                    <div className="w-6 h-0.5 bg-accent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
