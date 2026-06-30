import { motion } from 'framer-motion'

const advantages = [
  {
    num: '01',
    title: '精良的硬件设备和精干的技术人才',
    en: 'SOPHISTICATED HARDWARE EQUIPMENT AND CAPABLE TECHNICAL PERSONNEL',
    desc: '公司拥有精良的硬件设备和精干的技术人才。凭借科学的企业管理，雄厚的资金能力，在市场竞争中不断发展。具有良好的企业形象，在同行中也赢得良好的口碑。',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
    imgLeft: true,
  },
  {
    num: '02',
    title: '加工定制质量保障',
    en: 'PROCESSING AND CUSTOMIZATION QUALITY ASSURANCE',
    desc: '拥有一套完整的生产工艺，确保产品的品质，生产过程严格控制，做到事前预防，过程受控、事后追溯，严苛质检过程，确保产品的合格率。',
    img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80',
    imgLeft: false,
  },
  {
    num: '03',
    title: '优秀的仓储能力和发货速度',
    en: 'EXCELLENT WAREHOUSING CAPACITY AND DELIVERY SPEED',
    desc: '仓库现货充足，塑料堵头储备量高达100万件，占地2000㎡。现货类产品48小时内发货，定制类产品7天内出样，保证发货时效。',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    imgLeft: true,
  },
]

export default function CoreAdvantages() {
  return (
    <section className="py-16 lg:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {advantages.map((item) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col ${
              item.imgLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } gap-8 lg:gap-16 items-center mb-16 last:mb-0`}
          >
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 sm:h-80 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <div className="flex items-start gap-4 mb-4">
                <span className="text-4xl lg:text-5xl font-bold text-white/20">{item.num}</span>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-white/40 tracking-wider uppercase">{item.en}</p>
                </div>
              </div>
              <p className="text-white/80 leading-[1.9] text-base">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
