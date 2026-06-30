import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, CheckCircle2, Factory as FactoryIcon } from 'lucide-react'

const capabilities = [
  { label: '生产车间', value: '2个' },
  { label: '生产设备', value: '18+台' },
  { label: '日产量', value: '10万个' },
  { label: '日出货量', value: '10万件' },
  { label: '仓库面积', value: '2000m²' },
  { label: '现货款式', value: '上千款' },
]

const equipmentList = [
  '海天注塑机 MA2000/700',
  '海天注塑机 MA1600/540',
  '海天注塑机 MA1200/370',
  '全自动组装线',
  '精密模具加工中心',
  '数控车床',
  '激光打标机',
  '全自动检测设备',
]

export default function Factory() {
  useEffect(() => {
    document.title = '工厂介绍 - 国塑橡塑制品（宁波）有限公司'
  }, [])
  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-bg py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <Link to="/" className="hover:text-accent transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium">工厂介绍</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl lg:text-4xl font-bold text-white mb-3"
          >
            工厂介绍
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 tracking-widest uppercase text-sm"
          >
            FACTORY INTRODUCTION
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80"
              alt="工厂生产线"
              className="rounded-xl shadow-xl w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-primary mb-4">关于国塑橡塑</h2>
            <p className="text-text-dark leading-[1.9] mb-4">
              国塑橡塑制品（宁波）有限公司厂址位于浙江省宁波市，是一家拥有近10年橡塑制品生产经验的源头工厂。具有原料优、生产快、加工好、库存足、出货快等优势。
            </p>
            <p className="text-text-dark leading-[1.9] mb-6">
              可以为您提供贴牌、定制LOGO、来图定制、来样定制等定制服务。工厂目前具备2个生产车间、拥有生产设备18台，每日产量高达10万个，仓库面积高达2000平方米，储存有现货上千款，每天可出货10万件。
            </p>
            <div className="flex flex-wrap gap-2">
              {['贴牌定制', 'LOGO定制', '来图定制', '来样定制'].map((tag) => (
                <span key={tag} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Capabilities Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8 mb-16"
        >
          <h3 className="text-xl font-bold text-primary mb-6 text-center">生产能力概览</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {capabilities.map((item) => (
              <div key={item.label} className="text-center p-4 bg-gray-bg rounded-lg">
                <div className="text-2xl lg:text-3xl font-bold text-accent mb-1">{item.value}</div>
                <div className="text-text-gray text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Equipment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
              <FactoryIcon className="w-6 h-6 text-accent" />
              主要设备清单
            </h3>
            <ul className="space-y-3">
              {equipmentList.map((eq) => (
                <li key={eq} className="flex items-center gap-2 text-text-dark">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  {eq}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
              alt="工厂设备"
              className="rounded-xl shadow-xl w-full"
            />
          </motion.div>
        </div>

        {/* Warehouse */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
              alt="仓储物流"
              className="rounded-xl shadow-xl w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">仓储与物流</h3>
            <p className="text-text-dark leading-[1.9] mb-4">
              仓库现货充足，塑料堵头储备量高达100万件，占地2000㎡。我们拥有科学的仓储管理系统，确保货物快速出入库。
            </p>
            <div className="bg-gray-bg rounded-lg p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-gray">现货发货时效</span>
                <span className="text-primary font-bold">48小时内</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-gray">定制出样时效</span>
                <span className="text-primary font-bold">7天内</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-gray">现货库存量</span>
                <span className="text-primary font-bold">100万+件</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="bg-primary rounded-xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">欢迎新老客户实地考察！</h3>
          <p className="text-white/70 mb-6">我们诚挚邀请您来厂参观，亲眼见证我们的生产实力。</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            预约参观
          </Link>
        </div>
      </div>
    </div>
  )
}
