import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where} from "firebase/firestore";
import { db } from "../confing/firebase";
import "../css/Adminpayment.css";

function AdminPayment() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const getPayments = async () => {
      try {
        const q = query(
          collection(db, "carts"), 
          where("paymentStatus", "==", "success"),
        );

        const snapshot = await getDocs(q);

        const paymentList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setPayments(paymentList);
      } catch (error) {
        console.error(error);
      }
    };

    getPayments();
  }, []);
  const downloadReceipt = (payment) => {
    const receiptContent = `
      PAYMENT RECEIPT
      -------------------------
      Receipt ID: ${payment.id}
      Email: ${payment.userEmail}
      Amount: ₹${payment.price}
      Date: ${payment.createdAt?.toDate().toLocaleString()}
      Status: ${payment.paymentStatus}
    `;

    const blob = new Blob([receiptContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Receipt_${payment.id}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mt-5">
      <h2>💰 Successful Payments</h2>

      <table className="table table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Email</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Receipt</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment, index) => (
            <tr key={payment.id}>
              <td>{index + 1}</td>
              <td>{payment.userEmail}</td>
              <td>₹{payment.price}</td>
              <td>
                {payment.createdAt?.toDate
                  ? payment.createdAt.toDate().toLocaleString()
                  : "-"}
              </td>
              <td>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => downloadReceipt(payment)}
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPayment;