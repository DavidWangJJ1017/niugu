import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const navLinks = [
  { name: '首页', path: '/' },
  {
    name: '产品中心',
    path: '#',
    children: [
      { name: '螺纹塞', path: '/products/luowensai' },
      { name: '螺纹盖', path: '/products/luowengai' },
      { name: '推入塞', path: '/products/tuirusai' },
      { name: '推入盖', path: '/products/tuirugai' },
      { name: '法兰保护盖', path: '/products/falanbaohugai' },
      { name: '硅胶盖和塞', path: '/products/guijiaogaihesai' },
    ],
  },
  { name: '工厂介绍', path: '/factory' },
  { name: '定制服务', path: '/customization' },
  { name: '联系我们', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? 'bg-primary/95 shadow-lg backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-sm">
              GS
            </div>
            <span className="font-bold text-lg hidden sm:inline">国塑橡塑制品</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1 px-4 py-2 text-white/90 hover:text-white transition-colors">
                    {link.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl overflow-hidden py-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2.5 text-sm text-text-dark hover:bg-gray-bg hover:text-accent transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 transition-colors ${
                    location.pathname === link.path
                      ? 'text-accent font-medium'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:"
              className="hidden md:flex items-center gap-2 bg-accent hover:bg-accent-light text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4" />
              立即咨询
            </a>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary border-t border-white/10">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name} className="py-1">
                  <div className="text-white/70 text-sm font-medium px-3 py-2">{link.name}</div>
                  <div className="pl-4 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-3 py-2 text-white/80 hover:text-accent text-sm"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-2.5 rounded ${
                    location.pathname === link.path
                      ? 'text-accent font-medium'
                      : 'text-white/90'
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
