import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
    const {cartItems}=useCart();
    // Calculates total item quantity inside the cart
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <nav className='bg-white shadow-md px-6 py-4 flex justify-between items-center'>
            {/* Logo / Brand Name Link */}
            <Link to='/' className='text-2xl font-bold text-gray-800 flex items-center gap-2'>
                <span aria-hidden>🏠</span>
                <span>Cart App</span>
            </Link>
            
            {/* Shopping Cart Link with Notification Badge */}
            <Link to='/cart' className='relative text-gray-800 hover:text-gray-600 flex items-center gap-2'>
                <span aria-hidden>🛒</span>
                <span>Cart</span>
                {cartCount > 0 && (
                    <span className='absolute -top-2 -right-3 bg-red-600 text-white rounded-full px-2 text-xs'>
                        {cartCount}
                    </span>
                )}
            </Link>
        </nav>
    );
}

export default Navbar;