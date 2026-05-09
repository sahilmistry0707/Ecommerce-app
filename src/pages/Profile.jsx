import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../confing/firebase";
import { useNavigate } from "react-router-dom";
import "../css/Proflie.css";

function Profile() {
    const navigate = useNavigate()

   const handleLogout = async () => {
    await signOut(auth);
    navigate("/"); 
  };
  return (
    <center>
        <div class="Proflie-container">
      <h1>Profile</h1>
      <h2>Email:<br/>
        {auth?.currentUser?.email}</h2>
      <button id="p1" onClick={() => handleLogout()}>
        Logout
      </button>
      </div>
    </center>
  );
}

export default Profile;
