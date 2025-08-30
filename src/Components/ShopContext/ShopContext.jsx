import React, { createContext, useEffect, useState } from "react";
import { productsData } from "../../data";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
    const [filteredProducts, setFilteredProducts] = useState(productsData);
    const [heroVisible, setHeroVisible] = useState(true);
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [itemAmount, setItemAmount] = useState(0);

    // Search for products
    const searchProduct = (query) => {
        const filtered = query
            ? productsData.filter((product) =>
                  product.title.toLowerCase().includes(query.toLowerCase())
              )
            : productsData;
        setFilteredProducts(filtered); // Use the correct state setter
    };

    // Add product to cart
    const addToCart = (product, id) => {
        setCart((prevCart) => {
            const existingCartItem = prevCart.find((item) => item.id === id);
            if (existingCartItem) {
                return prevCart.map((item) =>
                    item.id === id ? { ...item, amount: item.amount + 1 } : item
                );
            }
            return [...prevCart, { ...product, amount: 1 }];
        });
    };

    // Remove product from cart
    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    // Clear cart
    const clearCart = () => {
        setCart([]);
    };

    // Update total amount
    useEffect(() => {
        const newTotal = cart.reduce((acc, item) => {
            const price = parseFloat(item.price);
            return acc + (isNaN(price) ? 0 : price * item.amount);
        }, 0);
        setTotal(newTotal.toFixed(2)); // Ensuring a fixed format for total
    }, [cart]);

    // Update item amount
    useEffect(() => {
        const newItemAmount = cart.reduce((acc, item) => acc + item.amount, 0);
        setItemAmount(newItemAmount);
    }, [cart]);

    // Function to increase the quantity of a specific item
    const increaseAmount = (id) => {
        const cartItem = cart.find((item) => item.id === id);
        addToCart(cartItem, id);
    };

    // Function to decrease the quantity of a specific item
    const decreaseAmount = (id) => {
        const cartItem = cart.find((item) => item.id === id);
        if (cartItem) {
            const newCart = cart.map((item) => {
                if (item.id === id) {
                    return { ...item, amount: item.amount - 1 };
                }
                return item;
            }).filter((item) => item.amount > 0); // Remove item if amount < 1
            setCart(newCart);
        }
    };

    return (
        <ShopContext.Provider
            value={{
                filteredProducts,
                searchProduct,
                heroVisible,
                setHeroVisible,
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                increaseAmount,
                decreaseAmount,
                total,
                itemAmount,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
