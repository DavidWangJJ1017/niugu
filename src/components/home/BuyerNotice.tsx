import { motion } from 'framer-motion'
import { Palette, Ruler, Package, FileText, Clock, Truck, ClipboardCheck, RotateCcw } from 'lucide-react'

const notices = [
  {
    icon: Palette,
    title: '关于色差',
    desc: '产品均为实物拍摄，但是由于灯光显示器色差偏差会存在很小的误差，最终颜色以实际商品为准',
  },
  {
    icon: Ruler,
    title: '关于尺寸',
    desc: '尺寸均乃人工测量可能存在少量误差请以实物为准介意慎拍',
  },
  {
    icon: Package,
    title: '保存方式',
    desc: '请避免暴晒强灯光长时间照射长时间浸水等，尽量密封保存，防阴凉处可存放多年',
  },
  {
    icon: FileText,
    title: '关于发票',
    desc: '本店所有产品均可开发票，具体请联系客户',
  },
  {
    icon: Clock,
    title: '关于发货',
    desc: '我们以所拍时间72小时内发货，由于天气或者物流等所造成影响我们也无法控制，请谅解',
  },
  {
    icon: Truck,
    title: '关于快递',
    desc: '快递方式我们默认三通一达，如需加急需要发顺丰请联系客服',
  },
  {
    icon: ClipboardCheck,
    title: '关于签收',
    desc: '收到货后请先不要签收，如有质量包装等质量问题请联系客服',
  },
  {
    icon: RotateCcw,
    title: '关于退货',
    desc: '本店商品可在签收后7天内享受退货服务，15天内可申请退换货服务，退货时请备注ID、订单编号、联系方式、退货原因等',
  },
]

export default function BuyerNotice() {
  return (
    <section className="py-16 lg:py-24 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ribbon Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="relative bg-primary text-white px-10 py-3 text-xl sm:text-2xl font-bold shadow-lg"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%, 5% 50%)',
            }}
          >
            买家须知 & 发货说明
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {notices.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-lg p-5 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 border-2 border-primary/20 rounded-lg flex items-center justify-center mb-3">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-primary font-bold text-base mb-2">{item.title}</h3>
              <p className="text-text-gray text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
