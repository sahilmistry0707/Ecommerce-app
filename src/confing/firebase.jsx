import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth,GoogleAuthProvider} from 'firebase/auth'
import {getFirestore} from "firebase/firestore"



const firebaseConfig = {
  apiKey: "AIzaSyDiPxsR1WPNB7Ut9CToYu_qHwQZIcOJ8Jg",
  authDomain: "ecommerce-app-2aba3.firebaseapp.com",
  projectId: "ecommerce-app-2aba3",
  storageBucket: "ecommerce-app-2aba3.firebasestorage.app",
  messagingSenderId: "955361455100",
  appId: "1:955361455100:web:33fefee463515ea21ba079",
  measurementId: "G-T5V11S86DM"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const googleProvider = new GoogleAuthProvider()
export const auth = getAuth(app)
export const db = getFirestore(app)
