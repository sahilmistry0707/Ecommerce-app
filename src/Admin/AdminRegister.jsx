import React from "react";
import { auth, googleProvider, db } from "../confing/firebase";
import {createUserWithEmailAndPassword,signInWithPopup} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

function AdminRegister(props) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  
  const register = async () => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

    
      await setDoc(doc(db, "users", res.user.uid), {
        email: res.user.email,
        role: "admin"
      });

      alert("Admin Registration Successful");

    } catch (err) {
      console.error(err);
      alert("Registration Unsuccessful");
    }
  };

  
  const RegisterWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);

    
      await setDoc(doc(db, "users", res.user.uid), {
        email: res.user.email,
        role: "admin"
      });

      alert("Admin Registration Successful (Google)");

    } catch (err) {
      console.error(err);
      alert("Registration Unsuccessful");
    }
  };

  return (
    <>
      <div className="login-wrapper">
        <div className="container login-card">
          <h2>Admin Registration</h2>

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

          <button className="btn login-btn" onClick={register}>
            Register Admin
          </button>

          <br />

          <button className="btn register-btn" onClick={props.checklogin}>
            Login
          </button>

          <button id="google" className="btn register-btn"
            onClick={RegisterWithGoogle}
          >
            Signup With Google
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminRegister;