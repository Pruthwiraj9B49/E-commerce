import React, { createContext, useState, useContext } from 'react';

// Initialize the context
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // 1. Add Product to Cart
    const addToCart = (product, qty = 1) => {
        const addQty = Math.max(1, Number(qty) || 1);

        const existing = cartItems.find((item) => item.id === product.id);

        if (existing) {
            // Use functional update to avoid stale cartItems while adding multiple times
            setCartItems((prev) =>
                prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + addQty }
                        : item
                )
            );
        } else {
            setCartItems((prev) => [...prev, { ...product, quantity: addQty }]);
        }
    };

    // 2. Remove Product from Cart
    const removeFromCart = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    // 3. Update Quantity
    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return;
        setCartItems(
            cartItems.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    );
};

// 4. Custom Hook (Added on Line 47)
export const useCart = () => useContext(CartContext);