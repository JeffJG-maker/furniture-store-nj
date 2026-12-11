import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CART_STORAGE_KEY = "jg-furniture-cart-v2";

const getProductId = (product) => product._id || product.id;

const getAvailableStock = (product) => {
    const stock = Number(product.stock);

    return Number.isFinite(stock) ? Math.max(0, stock) : Infinity;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        const productId = getProductId(product);
        const availableStock = getAvailableStock(product);

        if (!productId || availableStock < 1 || quantity < 1) return;

        setCartItems((currentItems) => {
            const existingItem = currentItems.find(
                (item) => getProductId(item) === productId
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    getProductId(item) === productId
                        ? {
                            ...item,
                            ...product,
                            id: productId,
                            quantity: Math.min(
                                item.quantity + quantity,
                                availableStock
                            ),
                        }
                        : item
                );
            }

            return [
                ...currentItems,
                {
                    ...product,
                    id: productId,
                    quantity: Math.min(quantity, availableStock),
                },
            ];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((currentItems) =>
            currentItems.filter(
                (item) => getProductId(item) !== productId
            )
        );
    };

    const updateQuantity = (productId, quantity) => {
        if (!Number.isInteger(quantity) || quantity < 1) return;

        setCartItems((currentItems) =>
            currentItems.map((item) =>
                getProductId(item) === productId
                    ? {
                        ...item,
                        quantity: Math.min(
                            quantity,
                            getAvailableStock(item)
                        ),
                    }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};