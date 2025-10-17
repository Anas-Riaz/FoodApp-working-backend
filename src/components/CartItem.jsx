import { currencyFormatter } from "../util/formatting";

export function CartItem({ name, quantity, price, onIncrease, onDecrease }) {
    // This component represents a single item in the cart.
    // It displays the item's name, quantity, and price,

    return (
        <li className="cart-item" >
            <p>{name} : {quantity} x {currencyFormatter.format(price)}</p>
            <p className = "cart-item-actions">
                <button onClick={onDecrease}>-</button>
                <span>{quantity}</span>
                <button onClick={onIncrease} >+</button>
            </p>
        </li>
    );
}