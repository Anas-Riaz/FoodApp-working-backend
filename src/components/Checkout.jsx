import { useContext, useActionState } from "react";
import { currencyFormatter } from "../util/formatting.js";
import CartContext from "../store/CartContext.jsx"; 
import UserProgressContext from "../store/UserProgressContext.jsx";
import Modal from "./UI/Modal";
import Input from "./UI/Input.jsx";
import Button from "./UI/Button.jsx";
import Error from "./Error.jsx";
import useHttp from "../hooks/useHTTP.js";


const requestConfig = {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
}

export default function Checkout(){
    
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const { 
        data, 
        error, 
        sendRequest,
        clearData
    } = useHttp("http://localhost:3000/orders", requestConfig);

    const cartTotal = cartCtx.items.reduce((totalPrice, item) => {
        return totalPrice + (item.quantity * item.price);
    }, 0);

    function handleCloseCheckout() {
        userProgressCtx.hideCheckout();
    }

    function handleFinish(){
        userProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    }

    async function checkoutAction(prevState, fd) {
        const customerData = Object.fromEntries(fd.entries());


        await sendRequest(JSON.stringify({
            order: {
                items: cartCtx.items,
                customer: customerData,                
            }
        }))
    }

    const [formState, formAction, isSending] = useActionState(checkoutAction, null)

    let actions = (
        <>
            <Button type="button" textOnly onClick={handleCloseCheckout} >Close</Button>
            <Button>Submit Order</Button>
        </>
    )

    if(isSending) {
        actions = <span>Sending Order Data...</span>
    }

    if(data && !error){
        return(
            <Modal open={userProgressCtx.progress === "checkout"} onClose={handleFinish}>
                <h2 style={{color : "green"}}>Success</h2>
                <p>Your order is placed successfully.</p>
                <p>we will get back to you with more details via email with in the next few minutes. </p>
                <p className="modal-actions">
                    <Button onClick={handleFinish} >Okay</Button>
                </p>
            </Modal>
        )
    }


    return (
        <Modal open={userProgressCtx.progress === "checkout"} onClose={handleCloseCheckout}>
            <form action={formAction}>
                <h2>Checkout</h2>
                <p>Total Amount : {currencyFormatter.format(cartTotal)}</p>

                <Input label="Full Name" type="text" id="name"/>
                <Input label="Email Address" type="text" id="email"/>
                <Input label="Street" type="text" id="street"/>
                <div className="control-row">
                    <Input label="Postal Code" type="text" id="postal-code" />
                    <Input label="City" type="text" id="city" />
                </div>

                {error && <Error title="failed to submit order." message={error} />}

                <p className="modal-actions">
                    {actions}
                </p>
            </form>
        </Modal>
    )
}