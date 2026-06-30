import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/shared/Layout'
import Home from './pages/Home'
import Factory from './pages/Factory'
import Customization from './pages/Customization'
import Contact from './pages/Contact'
import ProductPage from './pages/ProductPage'
import NotFound from './pages/NotFound'

const productCategories = [
  { id: 'luowensai', name: '螺纹塞', desc: '各类规格螺纹塞，适用于管道封堵、设备防护等场景，材质多样，支持定制。' },
  { id: 'luowengai', name: '螺纹盖', desc: '高品质螺纹盖，精密螺纹设计，密封性能优良，广泛应用于机械、液压等领域。' },
  { id: 'tuirusai', name: '推入塞', desc: '便捷推入式塞子，安装快速，牢固可靠，适用于各类孔洞封堵需求。' },
  { id: 'tuirugai', name: '推入盖', desc: '推入式保护盖，操作简便，防护效果出色，适配多种规格尺寸。' },
  { id: 'falanbaohugai', name: '法兰保护盖', desc: '专业法兰端面保护盖，有效防止运输和存储过程中的磕碰损伤。' },
  { id: 'guijiaogaihesai', name: '硅胶盖和塞', desc: '食品级/工业级硅胶盖和塞，耐高温、耐老化，弹性好，密封性能优异。' },
]

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="factory" element={<Factory />} />
          <Route path="customization" element={<Customization />} />
          <Route path="contact" element={<Contact />} />
          {productCategories.map((cat) => (
            <Route
              key={cat.id}
              path={`products/${cat.id}`}
              element={<ProductPage category={cat} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
