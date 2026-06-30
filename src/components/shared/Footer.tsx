import { Link } from 'react-router-dom'
import { MapPin, Phone, Star, Factory, Wrench, Users, Mail } from 'lucide-react'

const quickLinks = [
  { name: '首页', path: '/' },
  { name: '产品中心', path: '/products/luowensai' },
  { name: '工厂介绍', path: '/factory' },
  { name: '定制服务', path: '/customization' },
  { name: '联系我们', path: '/contact' },
]

const productLinks = [
  { name: '螺纹塞', path: '/products/luowensai' },
  { name: '螺纹盖', path: '/products/luowengai' },
  { name: '推入塞', path: '/products/tuirusai' },
  { name: '推入盖', path: '/products/tuirugai' },
  { name: '法兰保护盖', path: '/products/falanbaohugai' },
  { name: '硅胶盖和塞', path: '/products/guijiaogaihesai' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-sm">
                GS
              </div>
              <span className="font-bold text-lg">国塑橡塑制品</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              国塑橡塑制品（宁波）有限公司是塑料堵头、螺纹塞、法兰盖、硅胶盖和塞等产品专业生产加工的源头工厂。
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span>浙江省宁波市鄞州区邱隘镇沈家村西王工业区1幢158号</span>
              </div>
              <div className="flex items-center gap-2">
                <Factory className="w-4 h-4 text-accent shrink-0" />
                <span>主营：橡塑制品</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-accent shrink-0" />
                <span>成立时间：2022年06月16日</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-accent" />
              快速链接
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Factory className="w-4 h-4 text-accent" />
              产品中心
            </h3>
            <ul className="space-y-2.5 text-sm">
              {productLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Ratings */}
          <div>
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent" />
              联系我们
            </h3>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>在线咨询 / 电话联系</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>请通过网站留言联系</span>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-medium">综合服务</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-1 text-xs text-gray-400">
                <span>咨询体验 5.0</span>
                <span>物流体验 3.7</span>
                <span>商品体验 5.0</span>
                <span>售后体验 3.7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-gray-500">
          © 2026 国塑橡塑制品（宁波）有限公司 版权所有
        </div>
      </div>
    </footer>
  )
}
