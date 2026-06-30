import { motion } from 'framer-motion'

const partners = [
  '佳创液压', 'SANY', '中联重科', 'Whirlpool', 'TESLA', 'GM',
  'CAT', 'TEMAC', 'SPIROL', 'Breville', '正力液压', 'RR DONNELLEY',
  '法思特', '朝日液压', '徐工液压', 'TUCKER', 'Panasonic', '',
  'DICEM', 'BSF', 'POP', 'Parker', '', '',
  'TOHATSU', '宏铭液压', 'VLIER', 'STANLEY', 'NELSON', 'KCD',
  '旭丰液压', 'NOK', 'ANSER', 'EagleBurgmann', 'Electrolux', '博格曼',
  'GROUPE ATLANTIC', 'KWO', 'HL', 'NAK', '蒂森液压', '华德液压',
]

export default function Partners() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-3">我们的合作伙伴</h2>
          <div className="w-12 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 lg:gap-4">
          {partners.map((name, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className={`border border-gray-200 rounded-lg p-4 flex items-center justify-center h-16 sm:h-20 hover:shadow-md hover:border-accent/30 transition-all ${
                name === '' ? 'invisible' : ''
              } ${name === '徐工液压' ? 'md:col-span-2' : ''}`}
            >
              <span className={`text-primary font-bold text-center text-xs sm:text-sm ${
                name === '徐工液压' ? 'text-lg' : ''
              }`}>
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
