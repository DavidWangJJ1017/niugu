import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, MessageCircle, CheckSquare, ShoppingCart, Copy, Truck, Smile, Headset, PencilRuler, ShieldCheck, Clock } from 'lucide-react'

const steps = [
  { icon: MessageCircle, name: '沟通定制需求', desc: '与我们的业务团队沟通您的具体需求，包括材质、规格、数量、用途等。' },
  { icon: CheckSquare, name: '确认款式', desc: '我们提供样品或设计图供您确认，确保产品符合您的要求。' },
  { icon: ShoppingCart, name: '下单付款', desc: '确认款式后签订合同并支付定金，我们立即安排生产计划。' },
  { icon: Copy, name: '批量生产', desc: '严格按照确认的款式和质量标准进行批量生产，全程品质管控。' },
  { icon: Truck, name: '日期交货', desc: '按约定时间完成生产并安排发货，确保准时交付。' },
  { icon: Smile, name: '收货好评', desc: '收到货物后验收，满意后完成交易。' },
  { icon: Headset, name: '售后服务', desc: '提供完善的售后服务，有任何问题随时联系我们的客服团队。' },
]

const services = [
  { icon: PencilRuler, title: '贴牌定制', desc: '根据您的品牌需求，在产品上印制您的品牌LOGO和标识。' },
  { icon: ShieldCheck, title: '来图定制', desc: '提供您的设计图纸，我们按图精确生产加工。' },
  { icon: Copy, title: '来样定制', desc: '提供实物样品，我们根据样品进行1:1复制或优化改进。' },
  { icon: Clock, title: '加急服务', desc: '针对紧急订单，提供加急生产和发货服务。' },
]

export default function Customization() {
  useEffect(() => {
    document.title = '定制服务 - 国塑橡塑制品（宁波）有限公司'
  }, [])

  const [form, setForm] = useState({ name: '', contact: '', product: '', spec: '', quantity: '', remark: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('感谢您的留言！我们会尽快与您联系。')
    setForm({ name: '', contact: '', product: '', spec: '', quantity: '', remark: '' })
  }

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-bg py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <Link to="/" className="hover:text-accent transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium">定制服务</span>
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
            按需定制 把控做工细节
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto"
          >
            按客户需求定制，交期准时。我们专业的设计团队，可以根据您的设计要求提供定制化产品服务。
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {services.map((s) => (
            <div key={s.title} className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-primary mb-2">{s.title}</h3>
              <p className="text-text-gray text-sm">{s.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Process */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-primary text-center mb-10">定制流程</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white border border-gray-200 rounded-xl p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs text-text-light font-medium">步骤 {index + 1}</span>
                  </div>
                  <h3 className="font-bold text-primary mb-2">{step.name}</h3>
                  <p className="text-text-gray text-sm">{step.desc}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 z-10">
                    <ChevronRight className="w-6 h-6 text-accent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-primary mb-4">定制需求表单</h2>
            <p className="text-text-gray mb-6">填写以下信息，我们将在24小时内与您联系，为您提供专业的定制方案。</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">您的称呼</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="请输入您的称呼"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">联系方式</label>
                  <input
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="手机或微信"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">产品类型</label>
                <select
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
                >
                  <option value="">请选择产品类型</option>
                  <option value="螺纹塞">螺纹塞</option>
                  <option value="螺纹盖">螺纹盖</option>
                  <option value="推入塞">推入塞</option>
                  <option value="推入盖">推入盖</option>
                  <option value="法兰保护盖">法兰保护盖</option>
                  <option value="硅胶盖和塞">硅胶盖和塞</option>
                  <option value="其他">其他</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">规格要求</label>
                <input
                  type="text"
                  value={form.spec}
                  onChange={(e) => setForm({ ...form, spec: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="材质、尺寸、颜色等"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">预计数量</label>
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="例如：10000个"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">备注说明</label>
                <textarea
                  rows={3}
                  value={form.remark}
                  onChange={(e) => setForm({ ...form, remark: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="其他需要说明的内容"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-light text-white py-3 rounded-lg font-medium transition-colors"
              >
                提交定制需求
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-primary rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">定制服务承诺</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  7天内出样，快速响应定制需求
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  免费提供样品确认
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  支持OEM/ODM全链条服务
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  严格的品质管控体系
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  灵活的订单量，支持小批量试单
                </li>
              </ul>
            </div>

            <div className="bg-gray-bg rounded-xl p-6">
              <h3 className="font-bold text-primary mb-4">常见问题</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-text-dark mb-1">定制需要提供什么资料？</p>
                  <p className="text-text-gray">提供产品图纸、样品照片或实物样品均可，我们的工程师会与您确认细节。</p>
                </div>
                <div>
                  <p className="font-medium text-text-dark mb-1">最小起订量是多少？</p>
                  <p className="text-text-gray">根据产品不同，一般1000个起订，具体可协商。</p>
                </div>
                <div>
                  <p className="font-medium text-text-dark mb-1">定制产品的交货周期？</p>
                  <p className="text-text-gray">样品确认后，常规订单7-15天交货，大批量订单另行协商。</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
