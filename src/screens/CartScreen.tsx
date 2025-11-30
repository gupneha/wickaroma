import { useCart, type CartItem } from "../context/CartContext"

const CartScreen : React.FC = () => {

    const { cart } = useCart()

    return(
        <>
        <h1>Your Cart</h1>

        {cart.length === 0 && (<h3>Your cart is empty.</h3>)}

        {cart.map((item : CartItem) => (
            <div key={item.id}>
                
            </div>
        ))}
        </>
    )
}

export default CartScreen