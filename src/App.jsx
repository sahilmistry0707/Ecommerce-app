import React, { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import RegisterPage from './pages/Registerpage'
import Loginpage from './pages/Loginpage'
import Profile from './pages/Profile'
import Products from './Admin/Products'
import Cart from './pages/Cart'
import PrivateRoute from './componants/Privateroute'
import Hero from './pages/Hero'
import Navbar from './componants/Navbar'
import Moblies from './products/Moblies'
import Tv from './products/Tv'
import Grocery from './products/Grocery'
import Toys from './products/Toys'
import Furniture from './products/Furniture'
import Electronics from './products/Electronics'
import Fashion from './products/Fashion'
import Tshirt from './products/men/T-shirt'
import Jeans from './products/men/Jeans'
import Footwear from './products/men/Footwear'
import Sunglass from './products/men/Sunglass'
import Nightdress from './products/men/Nightdress'
import TshirtW from './products/Women/T-shirtW'
import JeansW from './products/Women/Jeansw'
import Sunglassw from './products/Women/Sunglassw'
import FootwearW from './products/Women/FootwearW'
import NightdressW from './products/Women/NightdressW'
import TshirtK from './products/Kids/T-shirtK'
import JeansK from './products/Kids/JeansK'
import SunglassK from './products/Kids/SunglassK'
import FootwearK from './products/Kids/FootwearK'
import NightdressK from './products/Kids/NightdressK'
import { CartProvider } from "./context/CartContext";
import Payment from './pages/Payment'
import AdminLogin from './Admin/AdminLogin'
import Userdetail from './Admin/Userdetail'
import Cartdetail from './Admin/Cartdetail'
import AdminRegister from './Admin/AdminRegister'
import AdminDasboard from './Admin/AdminDasboard'
import Adminpayment from './Admin/Adminpayment'
import Paymentcard from './pages/Paymentcard'





function App() {
  const[login,setLogin]=React.useState(true)
  
  const checklogin=()=>{
    setLogin(!login)
  }

  return (
    <>
    <div> 
      <CartProvider>
        <BrowserRouter>
        <Navbar/>
        <Routes>
        <Route path="/" element={<Hero/>}></Route>
        <Route path="/login" element={login?<Loginpage checklogin={checklogin}/>:<RegisterPage checklogin={checklogin}/>}></Route>
        <Route path="/Home" element={<PrivateRoute><Home/></PrivateRoute>}></Route>
        <Route path="/register" element={<RegisterPage checklogin={checklogin}/>}></Route>
        <Route path="/Profile" element={<Profile/>}></Route>
        <Route path="/Products" element={<PrivateRoute><Products/></PrivateRoute>}></Route>
       <Route path="/Cart" element={<PrivateRoute><Cart/></PrivateRoute>}></Route>
        <Route path="/Moblies" element={<PrivateRoute><Moblies/></PrivateRoute>}></Route>
        <Route path="/Tv" element={<PrivateRoute><Tv/></PrivateRoute>}></Route>
        <Route path="/Grocery" element={<PrivateRoute><Grocery/></PrivateRoute>}></Route>
        <Route path="/Toys" element={<PrivateRoute><Toys/></PrivateRoute>}></Route>
        <Route path="/Furniture" element={<PrivateRoute><Furniture/></PrivateRoute>}></Route>
        <Route path="/Electronics" element={<PrivateRoute><Electronics/></PrivateRoute>}></Route>
        <Route path="/Fashion" element={<PrivateRoute><Fashion/></PrivateRoute>}></Route>
        <Route path="/Tshirt" element={<PrivateRoute><Tshirt/></PrivateRoute>}></Route>
        <Route path="/Jeans" element={<PrivateRoute><Jeans/></PrivateRoute>}></Route>
        <Route path="/Footwear" element={<PrivateRoute><Footwear/></PrivateRoute>}></Route>
        <Route path="/Sunglass" element={<PrivateRoute><Sunglass/></PrivateRoute>}></Route>
          <Route path="/Nightdress" element={<PrivateRoute><Nightdress/></PrivateRoute>}></Route>
        <Route path="/TshirtW" element={<PrivateRoute><TshirtW/></PrivateRoute>}></Route>
        <Route path="/JeansW" element={<PrivateRoute><JeansW/></PrivateRoute>}></Route>
        <Route path="/Sunglassw" element={<PrivateRoute><Sunglassw/></PrivateRoute>}></Route>
        <Route path="/FootwearW" element={<PrivateRoute><FootwearW/></PrivateRoute>}></Route>
        <Route path="/NightdressW" element={<PrivateRoute><NightdressW/></PrivateRoute>}></Route>
        <Route path="/TshirtK" element={<PrivateRoute><TshirtK/></PrivateRoute>}></Route>
        <Route path="/JeansK" element={<PrivateRoute><JeansK/></PrivateRoute>}></Route>
        <Route path="/SunglassK" element={<PrivateRoute><SunglassK/></PrivateRoute>}></Route>
        <Route path="/FootwearK" element={<PrivateRoute><FootwearK/></PrivateRoute>}></Route>
        <Route path="/NightdressK" element={<PrivateRoute><NightdressK/></PrivateRoute>}></Route>
        <Route path="/Payment" element={<PrivateRoute><Payment/></PrivateRoute>}></Route>
        <Route path="/AdminLogin" element={login?<AdminLogin checklogin={checklogin}/>:<AdminRegister checklogin={checklogin}/>}></Route>
        <Route path="/AdminRegister" element={<AdminRegister/>}></Route>
         <Route path="/AdminDashboard" element={<AdminDasboard/>}></Route>
        <Route path="/Userdetail" element={<Userdetail/>}></Route>
        <Route path="/Cartdetail" element={<Cartdetail/>}></Route>
        <Route path="/Products" element={<Products/>}></Route>
        <Route path="/Adminpayment" element={<Adminpayment/>}></Route>
        <Route path="/Paymentcard" element={<Paymentcard/>}></Route>
       </Routes>
      </BrowserRouter>
      </CartProvider>
      </div>
    </>
  )
}

export default App
