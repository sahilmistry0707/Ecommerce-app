import React from "react";
import "../css/Hero.css";
import { Link } from "react-router-dom";


function Hero(){
    
    return(
        <>
        
  <section class="hero">
    <div class="hero-content">
      <h1>Welcome to <span>ShopEase</span></h1>
      <p>Your one-stop shop for premium products at the best prices</p>
      <div class="buttons">
       <button className="btn1"><Link to="/login">Login</Link></button> 
      <button className="btn2"><Link to="/register">Registration</Link></button> 
      </div>
    </div>
  </section>

  <section class="features">
    <div class="feature-card">
      <h3>🚚 Fast Delivery</h3>
      <p>Quick & secure shipping worldwide</p>
    </div>
    <div class="feature-card">
      <h3>💳 Secure Payment</h3>
      <p>100% safe payment methods</p>
    </div>
    <div class="feature-card">
      <h3>⭐ Best Quality</h3>
      <p>Premium quality guaranteed</p>
    </div>
  </section>

  <footer>
    <p>© 2025 ShopEase. All rights reserved.</p>
     <button className="btn1"><Link to="/AdminLogin">Admin Login</Link></button> 
  </footer>



        </>
    )
}
export default Hero;