import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, MapPin, Clock, Mail, MessageCircle } from 'lucide-react'

export default function Contact() {
  useEffect(() => {
    document.title = '联系我们 - 国塑橡塑制品（宁波）有限公司'
  }, [])

  const [form, setForm] = useState({ name: '', contact: '', content: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('感谢您的留言！我们会尽快与您联系。')
    setForm({ name: '', contact: '', content: '' })
  }

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-bg py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <Link to="/" className="hover:text-accent transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium">联系我们</span>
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
            联系我们
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto"
          >
            欢迎随时联系我们，我们将竭诚为您服务。
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-primary mb-6">联系方式</h2>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">公司地址</h3>
                  <p className="text-text-gray text-sm">浙江省宁波市鄞州区邱隘镇沈家村西王工业区1幢158号</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">工作时间</h3>
                  <p className="text-text-gray text-sm">周一至周日 AM 8:30 - PM 8:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">在线咨询</h3>
                  <p className="text-text-gray text-sm">请通过右侧表单留言，或点击在线客服咨询</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center border border-gray-200">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-accent mx-auto mb-2" />
                <p className="text-text-gray text-sm">浙江省宁波市鄞州区</p>
                <p className="text-text-light text-xs mt-1">地图加载区域</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-primary mb-6">在线留言</h2>
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8 shadow-sm">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">您的称呼 *</label>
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
                  <label className="block text-sm font-medium text-text-dark mb-1">联系方式 *</label>
                  <input
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="手机号码或微信"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">留言内容 *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="请描述您的需求，如产品类型、规格、数量等"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-light text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  提交留言
                </button>
              </div>
            </form>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {['客服1号', '客服2号', '客服3号'].map((name) => (
                <button
                  key={name}
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white py-2.5 rounded-lg text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
