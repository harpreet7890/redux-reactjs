import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItem, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

function CartList() {
    const cartSelector = useSelector((state) => state.Cart.item);
    console.log(cartSelector);

    const [cartItem, setCartItem] = useState(cartSelector);

   useEffect(() => {
      setCartItem (cartSelector);
}, [cartSelector]);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const manageQuantity=(id,q) =>{

        let quantity = parseInt(q) > 1 ? parseInt(q) : 1

        const cartTempItem = cartSelector.map((item) => {
            return item.id==id?
                {...item, quantity }:item
        })
        setCartItem(cartTempItem)
    }

    const handlePlaceOrder=()=>{
      localStorage.clear();
      dispatch(clearAllItem());
      alert("order placed")
      navigate("/")
    }
    return (
        <>
            <div className="cart-container">
                <div className="cart-header">
                    <h2> Your Cart Item</h2>
                    <span>{cartItem.length} items</span>
                </div>
                {
                    cartItem.length > 0 ? cartItem.map((item) => (
                        <div key={item.id} className="cart-item">
                            <div className="item-info">
                                <img src={item.thumbnail} />
                                <div>
                                    <h4>{item.title}</h4>
                                    <p>{item.brand}</p>
                                </div>
                            </div>
                            <div className="item-action">
                                <div style={{ display: 'flex' }}>
                                    <input onChange={(e) => manageQuantity(item.id, e.target.value)} value={item.quantity?item.quantity:1} style={{ margin: '15px' }} type="number" placeholder="enter quantity" />
                                </div>
                                <span>
                                    ${(item.quantity?item.price*item.quantity:item.price).toFixed(2)}
                                    </span>
                                <button onClick={()=>dispatch(removeItem(item))} className="btn">remove</button>
                            </div>
                        </div>
                    ))
                        : null
                }
                <div className="cart-footer">
                    Total $:{cartItem.reduce(( sum, item) =>item.quantity? sum + item.price*item.quantity:sum+ item.price, 0).toFixed(2)}
                </div>
                <button onClick={handlePlaceOrder} className="btn"> Place Order</button>
            </div>
        </>
    );
}

export default CartList;
