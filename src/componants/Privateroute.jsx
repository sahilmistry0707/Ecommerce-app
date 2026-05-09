import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../confing/firebase";
import { onAuthStateChanged } from "firebase/auth";

function PrivateRoute({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();

  }, []);


  if (loading) {
    return <h2>Loading...</h2>;
  }

  
  return user ? children : <Navigate to="/Home" />;
}

export default PrivateRoute;