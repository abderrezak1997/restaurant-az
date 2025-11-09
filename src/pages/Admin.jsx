import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, LogOut, Clock, CheckCircle, XCircle, Trash2, Home as HomeIcon, Store, Package, Plus, UtensilsCrossed } from 'lucide-react'
import { useOrders } from '../context/OrderContext'
import { useMenu } from '../context/MenuContext'
import AnimatedBackground from '../components/AnimatedBackground'

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState('orders') // 'orders' or 'menu'
  const [filter, setFilter] = useState('all') // 'all', 'pending', 'preparing', 'ready', 'completed'
  const [menuCategory, setMenuCategory] = useState('pizzas')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({ name: '', description: '', price: '', image: '' })
  const { orders, updateOrderStatus, deleteOrder } = useOrders()
  const { menuItems, addMenuItem, deleteMenuItem } = useMenu()
  const navigate = useNavigate()

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    // Simple password check (in production, use proper authentication)
    if (password === 'admin123') {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuth', 'true')
      setPassword('')
    } else {
      alert('Incorrect password!')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuth')
    navigate('/')
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      preparing: 'bg-blue-100 text-blue-800',
      ready: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />
      case 'preparing':
        return <Clock className="w-4 h-4" />
      case 'ready':
        return <CheckCircle className="w-4 h-4" />
      case 'completed':
        return <CheckCircle className="w-4 h-4" />
      case 'cancelled':
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter)

  const handleAddMenuItem = (e) => {
    e.preventDefault()
    if (!newItem.name || !newItem.description || !newItem.price || !newItem.image) {
      alert('Please fill all fields!')
      return
    }
    addMenuItem(menuCategory, {
      name: newItem.name,
      description: newItem.description,
      price: parseFloat(newItem.price),
      image: newItem.image
    })
    setNewItem({ name: '', description: '', price: '', image: '' })
    setShowAddForm(false)
    alert('Menu item added successfully! 🎉')
  }

  const handleDeleteMenuItem = (category, itemId, itemName) => {
    if (window.confirm(`Are you sure you want to delete "${itemName}"?`)) {
      deleteMenuItem(category, itemId)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 animate-fadeIn">
        <AnimatedBackground />
        <div className="absolute inset-0 bg-gray-900/70 -z-10"></div>
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-md animate-slideUp">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
              <Lock className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 mb-4"
              autoFocus
            />
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-semibold"
            >
              Login
            </button>
            <p className="text-sm text-gray-500 text-center mt-4">
              Demo password: admin123
            </p>
          </form>
          <button
            onClick={() => navigate('/')}
            className="w-full mt-4 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative animate-fadeIn">
      <AnimatedBackground />
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40 animate-slideUp">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => navigate('/')}
                className="bg-gray-200 text-gray-700 px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-gray-300 hover:scale-105 transition-all text-sm sm:text-base"
              >
                Customer View
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-red-700 hover:scale-105 transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-2 mt-4 border-b">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 font-semibold flex items-center gap-2 border-b-2 transition ${
                activeTab === 'orders'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              <Package className="w-5 h-5" />
              Orders
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 font-semibold flex items-center gap-2 border-b-2 transition ${
                activeTab === 'menu'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              <UtensilsCrossed className="w-5 h-5" />
              Menu
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {activeTab === 'orders' ? (
        <>
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow p-4 sm:p-6 hover:shadow-lg transition-all animate-slideUp">
            <div className="text-2xl sm:text-3xl font-bold text-gray-800">{orders.length}</div>
            <div className="text-sm sm:text-base text-gray-600">Total Orders</div>
          </div>
          <div className="bg-yellow-50 rounded-xl shadow p-4 sm:p-6 hover:shadow-lg transition-all animate-slideUp" style={{animationDelay: '0.1s'}}>
            <div className="text-2xl sm:text-3xl font-bold text-yellow-800">
              {orders.filter(o => o.status === 'pending').length}
            </div>
            <div className="text-sm sm:text-base text-yellow-700">Pending</div>
          </div>
          <div className="bg-blue-50 rounded-xl shadow p-4 sm:p-6 hover:shadow-lg transition-all animate-slideUp" style={{animationDelay: '0.2s'}}>
            <div className="text-2xl sm:text-3xl font-bold text-blue-800">
              {orders.filter(o => o.status === 'preparing').length}
            </div>
            <div className="text-sm sm:text-base text-blue-700">Preparing</div>
          </div>
          <div className="bg-green-50 rounded-xl shadow p-4 sm:p-6 hover:shadow-lg transition-all animate-slideUp" style={{animationDelay: '0.3s'}}>
            <div className="text-2xl sm:text-3xl font-bold text-green-800">
              {orders.filter(o => o.status === 'ready').length}
            </div>
            <div className="text-sm sm:text-base text-green-700">Ready</div>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'preparing', 'ready', 'completed'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold capitalize transition ${
                  filter === status
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Orders */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center text-gray-500">
              No orders found
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{order.customerName}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        {order.orderType === 'home' ? (
                          <>
                            <HomeIcon className="w-4 h-4" />
                            Home Delivery
                          </>
                        ) : (
                          <>
                            <Store className="w-4 h-4" />
                            Table {order.tableNumber}
                          </>
                        )}
                      </span>
                      <span>
                        {new Date(order.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl sm:text-2xl font-bold text-red-600">
                      {parseFloat(order.total.toString().replace(/,/g, '')).toLocaleString('ar-DZ')} DZD
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Order Items:</h4>
                  <div className="space-y-2">
                    {order.items.map(item => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700 flex items-center gap-2">
                          <img src={item.image} alt={item.name} className="w-6 h-6 rounded" />
                          {item.name} x{item.quantity}
                        </span>
                        <span className="font-semibold text-gray-800 text-sm sm:text-base">
                          {(item.price * item.quantity).toLocaleString('ar-DZ')} DZD
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'preparing')}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
                    >
                      Start Preparing
                    </button>
                  )}
                  {order.status === 'preparing' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'ready')}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-semibold"
                    >
                      Mark as Ready
                    </button>
                  )}
                  {order.status === 'ready' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'completed')}
                      className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition text-sm font-semibold"
                    >
                      Complete Order
                    </button>
                  )}
                  {order.status !== 'cancelled' && order.status !== 'completed' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'cancelled')}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this order?')) {
                        deleteOrder(order.id)
                      }
                    }}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition text-sm font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        </>
        ) : (
          <>
            {/* Menu Category Selection */}
            <div className="bg-white rounded-xl shadow p-4 mb-6">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={() => setMenuCategory('pizzas')}
                    className={`px-4 py-2 rounded-lg font-semibold capitalize transition ${
                      menuCategory === 'pizzas'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    🍕 Pizzas
                  </button>
                  <button
                    onClick={() => setMenuCategory('tacos')}
                    className={`px-4 py-2 rounded-lg font-semibold capitalize transition ${
                      menuCategory === 'tacos'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    🌮 Tacos
                  </button>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  Add Item
                </button>
              </div>
            </div>

            {/* Add Item Form */}
            {showAddForm && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6 animate-slideUp">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Add New {menuCategory.slice(0, -1)}</h3>
                <form onSubmit={handleAddMenuItem} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={newItem.name}
                      onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="e.g., Margherita"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <input
                      type="text"
                      value={newItem.description}
                      onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="e.g., Fresh tomato sauce, mozzarella, basil"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Price (DZD)</label>
                    <input
                      type="number"
                      value={newItem.price}
                      onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="e.g., 1740"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
                    <input
                      type="text"
                      value={newItem.image}
                      onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-semibold"
                    >
                      Add Item
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false)
                        setNewItem({ name: '', description: '', price: '', image: '' })
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Menu Items Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems[menuCategory].map((item, index) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-red-600">
                        {item.price.toLocaleString('ar-DZ')} DZD
                      </span>
                      <button
                        onClick={() => handleDeleteMenuItem(menuCategory, item.id, item.name)}
                        className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {menuItems[menuCategory].length === 0 && (
              <div className="bg-white rounded-xl shadow p-12 text-center text-gray-500">
                No {menuCategory} in the menu yet. Add your first item!
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Admin
