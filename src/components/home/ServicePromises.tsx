import { motion } from 'framer-motion'
import { CalendarClock, FlaskConical, PencilRuler } from 'lucide-react'

const services = [
  {
    icon: CalendarClock,
    title: '快速交期',
    desc: '我们备有30000多颗物料现货库存，24小时内发货，满足客户实时需求',
  },
  {
    icon: FlaskConical,
    title: '免费样品',
    desc: '我们可以在24小时内为客户提供免费样品',
  },
  {
    icon: PencilRuler,
    title: '定制方案',
    desc: '我们专业的设计团队，可以根据客户的设计要求提供定制化产品服务',
  },
]

export default function ServicePromises() {
  return (
    <section className="bg-primary py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`flex items-start gap-4 px-4 lg:px-8 ${
                index < services.length - 1 ? 'lg:border-r lg:border-white/20' : ''
              }`}
            >
              <div className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1.5">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
