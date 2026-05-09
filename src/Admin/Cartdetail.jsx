import React, { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../confing/firebase";
import "../css/Userdetail.css";

function Cartdetail() {
  const [carts, setCarts] = useState([]);

  const getAllCarts = async () => {
    try {
      const q = query(collection(db, "carts"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);

      const cartList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setCarts(cartList);
    } catch (err) {
      console.error("Error fetching carts:", err);
    }
  };

  useEffect(() => {
    getAllCarts();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card admin-card shadow-lg">

        <div className="card-header admin-header">
          <h4>🛒 Admin Panel - Cart Details</h4>
        </div>

        <div className="card-body">
          <table className="table table-bordered table-hover text-center">
            <thead>
              <tr>
                <th>#</th>
                <th>User Email</th>
                <th>Product</th>
                <th>Image</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Added At</th>
              </tr>
            </thead>

            <tbody>
              {carts.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.userEmail}</td>
                  <td>{item.productName}</td>
                   <td>
        <img
          src={item.image}
          alt={item.productName}
          style={{
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />
      </td> 
                  <td>₹{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price * item.quantity}</td>
                  <td>
                    {item.createdAt?.toDate
                      ? item.createdAt.toDate().toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default Cartdetail;
