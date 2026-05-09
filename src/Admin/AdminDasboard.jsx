import React, { useEffect, useState } from "react";
import "../css/AdminDasboard.css";
import { useNavigate } from "react-router-dom";

import { db } from "../confing/firebase";
import { collection, getDocs } from "firebase/firestore";

function AdminDashboard() {

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    getCounts();
  }, []);

  const getCounts = async () => {
    try {

      const userSnapshot = await getDocs(collection(db, "users"));
      setTotalUsers(userSnapshot.docs.length);

      const orderSnapshot = await getDocs(collection(db, "carts"));
      setTotalOrders(orderSnapshot.docs.length);

    
      const productSnapshot = await getDocs(collection(db, "products"));
      setTotalProducts(productSnapshot.docs.length);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-layout">

      <aside className="sidebar">
        <h2 className="logo">AdminPanel</h2>

        <ul className="menu">
          <li className="active">Dashboard</li>

          <li onClick={() => navigate("/Userdetail")}>
            Users
          </li>

          <li onClick={() => navigate("/Cartdetail")}>
            Orders
          </li>

          <li onClick={() => navigate("/products")}>
            Products
          </li>

          <li onClick={() => navigate("/Adminpayment")}>
            Payments
          </li>

          <li
            className="logout"
            onClick={() => navigate("/")}
          >
            Logout
          </li>
        </ul>
      </aside>

      <main className="main-content">

        <div className="topbar">
          <h1>Dashboard</h1>
          <div className="admin-profile">Admin</div>
        </div>

        <div className="stats-container">

          <div className="stat-card blue">
            <h3>Total Users</h3>
            <p>{totalUsers}</p>
          </div>

          <div className="stat-card green">
            <h3>Total Orders</h3>
            <p>{totalOrders}</p>
          </div>

          <div className="stat-card orange">
            <h3>Total Products</h3>
            <p>{totalProducts}</p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;