import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, Phone, MessageCircle } from 'lucide-react'

interface ProductCategory {
  id: string
  name: string
  desc: string
}

interface Props {
  category: ProductCategory
}

const allCategories = [
  { id: 'luowensai', name: '螺纹塞' },
  { id: 'luowengai', name: '螺纹盖' },
  { id: 'tuirusai', name: '推入塞' },
  { id: 'tuirugai', name: '推入盖' },
  { id: 'falanbaohugai', name: '法兰保护盖' },
  { id: 'guijiaogaihesai', name: '硅胶盖和塞' },
]

// Placeholder products for each category
const generateProducts = (catName: string) => {
  const materials = ['尼龙', 'PP', 'PE', 'PVC', '硅胶', '橡胶']
  const colors = ['黑色', '白色', '红色', '蓝色', '黄色', '透明']
  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `${catName} ${['M6', 'M8', 'M10', 'M12', 'M14', 'M16', 'M20', '1/4"'][i]}`,
    spec: `材质：${materials[i % materials.length]} | 颜色：${colors[i % colors.length]}`,
    desc: `高品质${catName}，精密制造，密封性能优良，支持定制尺寸和颜色。`,
    moq: '1000个起批',
    delivery: '48小时发货',
  }))
}

export default function ProductPage({ category }: Props) {
  useEffect(() => {
    document.title = `${category.name} - 国塑橡塑制品（宁波）有限公司`
  }, [category])

  const products = generateProducts(category.name)

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-bg py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <Link to="/" className="hover:text-accent transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <span>产品中心</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium">{category.name}</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl lg:text-4xl font-bold text-white mb-3"
          >
            {category.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto"
          >
            {category.desc}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="bg-primary text-white px-5 py-3 font-bold">产品分类</div>
              <ul className="divide-y divide-gray-100">
                {allCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/products/${cat.id}`}
                      className={`block px-5 py-3 text-sm transition-colors ${
                        cat.id === category.id
                          ? 'bg-accent/10 text-accent font-medium'
                          : 'text-text-dark hover:bg-gray-50 hover:text-accent'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-primary rounded-xl p-5 text-white">
              <h3 className="font-bold mb-3">需要定制？</h3>
              <p className="text-sm text-white/70 mb-4">我们支持来图定制、来样定制，7天内出样。</p>
              <Link
                to="/customization"
                className="block w-full text-center bg-accent hover:bg-accent-light text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                了解定制服务
              </Link>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="bg-gray-100 h-48 flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-lg">{category.name[0]}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-primary text-lg mb-1">{product.name}</h3>
                    <p className="text-accent text-xs mb-2">{product.spec}</p>
                    <p className="text-text-gray text-sm mb-4 line-clamp-2">{product.desc}</p>
                    <div className="flex items-center justify-between text-xs text-text-light mb-4">
                      <span>{product.moq}</span>
                      <span className="text-green-600">{product.delivery}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-1 bg-primary hover:bg-primary-light text-white py-2 rounded-lg text-sm transition-colors">
                        <Phone className="w-3.5 h-3.5" />
                        咨询
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-1 bg-accent hover:bg-accent-light text-white py-2 rounded-lg text-sm transition-colors">
                        <MessageCircle className="w-3.5 h-3.5" />
                        询价
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 bg-gray-bg rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-primary mb-2">没有找到合适的产品？</h3>
              <p className="text-text-gray mb-6">我们支持来图定制、来样定制，专业团队为您量身打造。</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/customization"
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  发起定制需求
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  联系我们
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
