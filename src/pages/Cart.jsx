import { useCart } from "../context/CartContext";
import "../css/Cart.css";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate()
  const { cartItems, increaseQty, decreaseQty } = useCart();

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

     <center> <h2>Cart</h2></center>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Product</th>
            <th>Image</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            
          </tr>
        </thead>

        <tbody>
          {cartItems.length === 0 ? (
            <tr>
              <td colSpan="4">Cart Empty</td>
            </tr>
          ) : (
            cartItems.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td><img src={item.image} style={{height:"100px",width:"100px"}}/></td>
                <td>₹{item.price}</td>
                
                <td>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span style={{ margin: "0 10px" }}>
                    {item.quantity}
                  </span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </td>

                <td>₹{item.price * item.quantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h3>Grand Total: ₹{grandTotal}</h3>
      <button
      onClick={(()=>{
        navigate("/Payment")
      })}
      >Pay Now</button>
    </div>
  );
}

export default Cart;