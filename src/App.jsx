import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Admin from './pages/Admin'
import { OrderProvider } from './context/OrderContext'
import { MenuProvider } from './context/MenuContext'

function App() {
  return (
    <MenuProvider>
      <OrderProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Router>
      </OrderProvider>
    </MenuProvider>
  )
}

export default App
