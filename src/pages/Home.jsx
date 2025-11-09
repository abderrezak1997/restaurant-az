import { useState } from 'react'
import { ShoppingCart, Pizza, Store, Home as HomeIcon } from 'lucide-react'
import { useOrders } from '../context/OrderContext'
import { useMenu } from '../context/MenuContext'
import Cart from '../components/Cart'
import MenuItem from '../components/MenuItem'
import AnimatedBackground from '../components/AnimatedBackground'

function Home() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [orderType, setOrderType] = useState('home') // 'home' or 'table'
  const [tableNumber, setTableNumber] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [activeCategory, setActiveCategory] = useState('pizzas')
  const { addOrder } = useOrders()
  const { menuItems } = useMenu()

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId)
      if (existing && existing.quantity > 1) {
        return prev.map(i => 
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        )
      }
      return prev.filter(i => i.id !== itemId)
    })
  }

  const clearCart = () => {
    setCart([])
  }

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString('ar-DZ')
  }

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    if (!customerName.trim()) {
      alert('Please enter your name!')
      return
    }

    if (orderType === 'table' && !tableNumber.trim()) {
      alert('Please enter your table number!')
      return
    }

    const order = {
      customerName: customerName.trim(),
      orderType,
      tableNumber: orderType === 'table' ? tableNumber.trim() : null,
      items: cart,
      total: getTotalPrice()
    }

    addOrder(order)
    setCart([])
    setShowCart(false)
    setCustomerName('')
    setTableNumber('')
    alert('Order placed successfully! 🎉')
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40 animate-slideUp">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Pizza className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 animate-bounce-slow" />
              <h1 className="text-lg sm:text-2xl font-bold text-gray-800">resturand AZ</h1>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="relative bg-red-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-red-700 hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Order Type Selection */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 animate-fadeIn">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">Order Information</h2>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
            <button
              onClick={() => setOrderType('home')}
              className={`flex items-center gap-3 p-3 sm:p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                orderType === 'home'
                  ? 'border-red-600 bg-red-50 shadow-md'
                  : 'border-gray-200 hover:border-red-300'
              }`}
            >
              <HomeIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${orderType === 'home' ? 'text-red-600' : 'text-gray-400'}`} />
              <div className="text-left">
                <div className="font-semibold text-sm sm:text-base">Home Delivery</div>
                <div className="text-xs sm:text-sm text-gray-500">Get it delivered to your door</div>
              </div>
            </button>
            <button
              onClick={() => setOrderType('table')}
              className={`flex items-center gap-3 p-3 sm:p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                orderType === 'table'
                  ? 'border-red-600 bg-red-50 shadow-md'
                  : 'border-gray-200 hover:border-red-300'
              }`}
            >
              <Store className={`w-5 h-5 sm:w-6 sm:h-6 ${orderType === 'table' ? 'text-red-600' : 'text-gray-400'}`} />
              <div className="text-left">
                <div className="font-semibold text-sm sm:text-base">Dine In</div>
                <div className="text-xs sm:text-sm text-gray-500">Order from your table</div>
              </div>
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            {orderType === 'table' && (
              <input
                type="text"
                placeholder="Table Number *"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            )}
          </div>
        </div>

        {/* Menu Categories */}
        <div className="flex gap-3 sm:gap-4 mb-6 animate-slideIn">
          <button
            onClick={() => setActiveCategory('pizzas')}
            className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-md ${
              activeCategory === 'pizzas'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🍕 Pizzas
          </button>
          <button
            onClick={() => setActiveCategory('tacos')}
            className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-md ${
              activeCategory === 'tacos'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🌮 Tacos
          </button>
        </div>

        {/* Menu Items */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {menuItems[activeCategory].map((item, index) => (
            <div 
              key={item.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MenuItem item={item} onAdd={addToCart} />
            </div>
          ))}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onRemove={removeFromCart}
          onClear={clearCart}
          onPlaceOrder={handlePlaceOrder}
          total={getTotalPrice()}
        />
      )}

      {/* Admin Link */}
      <div className="fixed bottom-4 right-4 z-30">
        <a
          href="/admin"
          className="bg-gray-800 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-gray-700 hover:scale-110 transition-all shadow-lg text-xs sm:text-sm"
        >
          Admin Panel
        </a>
      </div>
    </div>
  )
}

export default Home
