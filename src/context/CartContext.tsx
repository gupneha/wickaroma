import { createContext, useContext, useState } from "react"


export interface CartItem {
    id: number,
    name: string,
    price: number,
    image: string,
    quantity: number
}

interface CartContextType {
    cart: CartItem[],
    addToCart: (item: CartItem) => void,
    removeFromCart: (id: number) => void,
    clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([])

    const addToCart = (item: CartItem) => {
        setCart(prev => [...prev, item])
    }

    const removeFromCart = (id: number) => {
        setCart(prev => prev.filter(item => item.id !== id))
    }

    const clearCart = () => {
        setCart([])
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if(!context){
        throw new Error('')
    }
    return context;
}