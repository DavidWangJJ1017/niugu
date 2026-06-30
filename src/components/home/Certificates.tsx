import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

const certificates = [
  { name: 'GRATITUDE感谢证书', color: 'bg-blue-50' },
  { name: 'CE认证合规证书', color: 'bg-gray-50' },
  { name: '营业执照', color: 'bg-amber-50', featured: true },
  { name: 'GTS检测报告', color: 'bg-sky-50' },
  { name: 'SGS检测报告', color: 'bg-gray-50' },
]

export default function Certificates() {
  return (
    <section className="py-16 lg:py-24 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-2">雄厚实力 证书展示</h2>
          <p className="text-sm text-text-light tracking-widest uppercase">CERTIFICATE OF STRENGTH</p>
        </motion.div>

        <div className="relative flex flex-wrap justify-center items-end gap-4 lg:gap-6">
          {/* Trophy decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-lg">
              <Award className="w-8 h-8 text-white" />
            </div>
          </div>

          {certificates.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ${cert.featured ? 'w-48 sm:w-56 lg:w-64' : 'w-32 sm:w-40 lg:w-44'} ${
                cert.featured ? '-mt-4' : ''
              }`}
            >
              <div
                className={`${cert.color} border-2 border-amber-200/60 rounded-lg shadow-md p-4 ${
                  cert.featured ? 'p-6 shadow-xl' : ''
                } hover:shadow-lg transition-shadow`}
              >
                <div className={`bg-white rounded border border-gray-200 flex items-center justify-center ${
                  cert.featured ? 'h-36 sm:h-44' : 'h-24 sm:h-32'
                }`}>
                  <div className="text-center px-2">
                    {cert.featured && (
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white text-xs font-bold">国</span>
                      </div>
                    )}
                    <p className={`text-primary font-bold ${cert.featured ? 'text-lg' : 'text-sm'} leading-tight`}>
                      {cert.name}
                    </p>
                    {cert.featured && (
                      <div className="mt-3 space-y-1">
                        <div className="h-2 bg-gray-100 rounded w-full" />
                        <div className="h-2 bg-gray-100 rounded w-3/4 mx-auto" />
                        <div className="h-2 bg-gray-100 rounded w-1/2 mx-auto" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
