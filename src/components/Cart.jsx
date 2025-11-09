import { X, Minus, Plus, Trash2 } from 'lucide-react'

function Cart({ cart, onClose, onRemove, onClear, onPlaceOrder, total }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-slideUp shadow-2xl">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-50 to-orange-50">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Your Cart</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 hover:rotate-90 transition-all duration-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Your cart is empty. Add some delicious items!
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex items-center gap-3 sm:gap-4 bg-gray-50 p-3 sm:p-4 rounded-lg hover:bg-gray-100 transition-all duration-200 animate-slideIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600">{item.price.toLocaleString('ar-DZ')} DZD each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onRemove(item.id)}
                      className="bg-gray-200 p-1.5 sm:p-2 rounded hover:bg-gray-300 hover:scale-110 transition-all"
                    >
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                    <span className="w-6 sm:w-8 text-center font-semibold text-sm sm:text-base">{item.quantity}</span>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="bg-red-100 p-1.5 sm:p-2 rounded hover:bg-red-200 hover:scale-110 transition-all"
                    >
                      <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" />
                    </button>
                  </div>
                  <div className="font-bold text-gray-800 w-16 sm:w-24 text-right text-sm sm:text-base">
                    {(item.price * item.quantity).toLocaleString('ar-DZ')} DZD
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-red-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg sm:text-xl font-semibold text-gray-800">Total:</span>
              <span className="text-xl sm:text-2xl font-bold text-red-600 animate-pulse">{total} DZD</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClear}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 hover:scale-105 transition-all font-semibold text-sm sm:text-base"
              >
                Clear Cart
              </button>
              <button
                onClick={onPlaceOrder}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 hover:scale-105 transition-all font-semibold shadow-lg text-sm sm:text-base"
              >
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
