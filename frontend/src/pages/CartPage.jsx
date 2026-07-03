import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Ensure this matches your project directory path

function CartPage() {
  // 1. Consume state and action handlers from the Cart Context hook
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // 2. Calculate the grand total price using an array reducer
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="pt-20 min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        
        {/* Page Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-center text-gray-800 flex-1">Your Cart 🛒</h1>
          <Link to="/" className="text-blue-700 font-semibold hover:underline">
            ← Back to Shopping
          </Link>
        </div>

        {/* 3. Conditional Layout Engine using a Ternary Operator */}
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500 mb-4">Your cart is empty.</p>
            <Link
              to="/"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div>
            {/* 4. Cart Items List Container */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-4"
                >
                  {/* Left Side: Product Specifications */}
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                    <p className="text-gray-600">${parseFloat(item.price).toFixed(2)} each</p>
                  </div>

                  {/* Right Side: Row Action Controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    
                    {/* Quantity Selector Panel */}
                    <div className="flex items-center gap-2 bg-gray-50 border rounded-lg p-1">
                      {/* Decrement Action Button */}
                      <button
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-3 py-1 rounded transition disabled:opacity-40 disabled:cursor-not-allowed"
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>

                      {/* Numeric Label Display */}
                      <span className="font-semibold px-2 min-w-[24px] text-center text-gray-800">
                        {item.quantity}
                      </span>

                      {/* Increment Action Button */}
                      <button
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-3 py-1 rounded transition"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    {/* Hard Destruction Delete Action */}
                    <button
                      className="text-red-500 font-medium hover:text-red-700 transition hover:underline"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 5. Pricing Checkout Summary Section */}
            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-6">
                <span>Total Amount:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              {/* Payment Entry Action Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition transform active:scale-[0.99]">
                Proceed to Checkout
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;