import React from "react";
import { auth, db } from "../confing/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../css/login.css";

function Loginpage(props) {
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

      if (role === "user") {
        alert("User Login Successful");
        navigate("/Home");
      } else if (role === "admin") {
        alert("You are Admin, use Admin Login");
        navigate("/AdminLogin");
      } else {
        alert("Invalid role");
      }

    } catch (err) {
      console.error(err);
      alert("Unsuccessful login");
    }
  };

  return (
    <>
      <center>
        <section id="auth-section1">
          <div className="auth-wrapper1">
            <div className="container auth-card1">
              <h2>Welcome Back</h2>
              <p className="auth-subtitle1">Login to your account</p>

              <div className="form-floating mb-3">
                <input type="email" className="form-control auth-input" placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label>Email address</label>
              </div>

              <div className="form-floating mb-3">
                <input type="password" className="form-control auth-input" placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label>Password</label>
              </div>

              <button className="btn auth-login-btn" onClick={loginIn}>
                Login
              </button>

              <button className="btn auth-register-btn" onClick={props.checklogin}>
                Create Account
              </button>
            </div>
          </div>
        </section>
      </center>
    </>
  );
}

export default Loginpage;