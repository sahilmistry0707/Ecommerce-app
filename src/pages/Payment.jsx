import React from "react";
import { auth } from "../confing/firebase"
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../css/Payment.css";

function Payment(){
    const navigate = useNavigate()
    const { cartItems,Payment,clearcart} = useCart();
    const[email,setEmail]=React.useState("")
    const[password,setPassword]=React.useState("")
    const[name,setName]=React.useState("")
    const[number,setNumber]=React.useState("")
    const[date,setDate]=React.useState("")
    
    const detail = async (e) => {
        e.preventDefault();
            try {
                await signInWithEmailAndPassword(auth, email, password)
                clearcart()
                alert("Payment is sucessfull")
                navigate("/Paymentcard")
            } catch (err) {
                console.error(err)
                alert("Payment is unsucessfull")
                navigate("/Payment")
            }
        }
    return(
        <>
<center>
  <div class="payment-container">
    <h2>Payment Details</h2>

    <form class="payment-form">
      <input
      onChange={((e)=>{
        setEmail(e.target.value)
      })}
       type="email" placeholder="Email" required />

      <input 
      onChange={((e)=>{
        setPassword(e.target.value)
      })}
      type="password" placeholder="Password" required />

      <input 
      onChange={((e)=>{
        setName(e.target.value)
      })}
      type="text" placeholder="Cardholder Name" required />

      <input
      onChange={((e)=>{
        setNumber(e.target.value)
      })}
        type="text"
        placeholder="Card Number"
        maxLength="16"
        required
      />

      <input
        type="month"
        placeholder="Expiry Date"
        required
        onChange={((e)=>{
            setDate(e.target.value)
        })}
      />       
      <button 
      onClick={detail}
      type="submit">Pay Now</button>
    </form>
  </div>  
  </center>
        </>
    )
}
export default Payment; 