import React from "react";
import { auth, db } from "../confing/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../css/Adminlogin.css";

function AdminLogin(props) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigate = useNavigate();

  const loginIn = async () => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);

    
      const userRef = doc(db, "users", res.user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        alert("User data not found");
        return;
      }

      const role = userSnap.data().role;

    
      if (role === "admin") {
        alert("Admin Login Successful");
        navigate("/AdminDashboard");
      } else {
        alert("Access Denied! Not Admin");
        navigate("/");
      }

    } catch (err) {
      console.error(err);
      alert("Unsuccessful Login");
    }
  };

  return (
    <>
      <center>
        <section id="login">
          <div className="login-wrapper">
            <div className="container login-card">
              <h2>Admin Login</h2>
              <p className="subtitle">Login to admin account</p>

              <div className="form-floating mb-3">
                <input type="email" className="form-control" placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label>Email address</label>
              </div>

              <div className="form-floating mb-3">
                <input type="password" className="form-control" placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label>Password</label>
              </div>

              <button className="btn login-btn" onClick={loginIn}>
                Login
              </button>

              <button className="btn register-btn" onClick={props.checklogin}>
                Create Account
              </button>
            </div>
          </div>
        </section>
      </center>
    </>
  );
}

export default AdminLogin;