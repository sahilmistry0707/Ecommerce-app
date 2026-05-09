import React from "react";
import { auth, googleProvider, db } from "../confing/firebase";
import {createUserWithEmailAndPassword,signInWithPopup} from "firebase/auth";
import { doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";
import "../css/register.css";

function RegisterPage(props) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  
  const register = async () => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      const user = result.user;

      await setDoc(doc(db, "users", user.uid), {
        name: "",
        email: user.email,
        role: "user",
        createdAt: serverTimestamp(),
      });

      alert("Registration successful");

    } catch (err) {
      console.error(err);
      alert("Registration unsuccessful");
    }
  };

  
  const RegisterWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;

    
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          name: user.displayName || "",
          email: user.email,
          role: "user",
          createdAt: serverTimestamp(),
        });
      }

      alert("Registration successful");

    } catch (err) {
      console.error(err);
      alert("Registration unsuccessful");
    }
  };

  return (
    <div className="auth-wrapper2">
      <div className="auth-card2">

        <h2 className="auth-title2">Registration</h2>
        <p className="auth-subtitle2">Create your account</p>

        <input type="email" className="auth-input" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input type="password" className="auth-input" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={register}>
          Register
        </button>

        <button className="auth-outline-btn" onClick={props.checklogin}>
          Login
        </button>

        <button className="google-btn" onClick={RegisterWithGoogle}>
          Signup With Google
        </button>

      </div>
    </div>
  );
}

export default RegisterPage;