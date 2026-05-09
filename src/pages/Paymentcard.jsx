import React from "react";
import "../css/Paymentcard.css";
import { FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Paymentcard() {
    let navigate = useNavigate()
  return (
    <div className="payment-wrapper">
      <div className="payment-card">
        <div className="icon-circle">
          <FaCheck className="check-icon" />
        </div>

        <h2>Payment Successful!</h2>
        <p className="sub-text">Thank you for your purchase.</p>
        <button 
        onClick={(()=>{
            navigate("/Home")
        })}
        className="home-btn">Back to Home</button>
      </div>
    </div>
  );
}

export default Paymentcard;
