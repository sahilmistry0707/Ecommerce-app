import React from "react";
import "../css/Navbar.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";




      

function Navbar(){
    const { count } = useCart();
    const navigate = useNavigate()
return(
  <>
  

<header class="navbar">
    <div class="nav-container">

      
        <div class="logon">
            <i class="fa-solid fa-store"></i>
            <span>ShopEase</span>
        </div>

        
        <div class="search-box">
            <input type="text" placeholder="Search products..."/>
            <button><i class="fa fa-search"></i></button>
        </div>

        <div 
        onClick={(()=>{
            navigate("/Home")
        })}
        class="Home-box">
                <i class="fa-solid fa-house"></i>
        </div>

        <div class="nav-actions">
            <div class="cart"
            onClick={(()=>{
                navigate("/Cart")
            })}
            >
                <i class="fa-solid fa-cart-shopping"></i>
                <span class="count">{count}</span>
            </div>

            <div class="profile" onClick={(()=>{
                navigate("/Profile")
            })}>
                <i class="fa-solid fa-user"></i>
                
               <span>Account</span>
                
            </div>
        </div>

    </div>
</header>


  </>
)
}

export default Navbar