import { createContext, useContext, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../confing/firebase";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [count, setCount] = useState(0);

  const addToCart = async (product) => {
    setCount((prev) => prev + 1);

  
    const select = cartItems.find((item) => item.id === product.id);

    if (select) {
      let update = cartItems.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      setCartItems(update);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    
    try {
      console.log("Saving cart:", product);
      console.log("User:", auth.currentUser);

      await addDoc(collection(db, "carts"), {
        userId: auth.currentUser?.uid || "guest",
        userEmail: auth.currentUser?.email || "guest",
        productId: product.id,
        productName: product.title || product.name || "No Name",
        price: product.price || 0,
        quantity: 1,
        createdAt: serverTimestamp(),
        image: product.image || "",
       paymentStatus: "success",
      });

      console.log(" Cart saved to Firestore");
    } catch (err) {
      console.error("Error saving cart:", err);
    }
  };

  const increaseQty = (id) => {
    let increse = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCartItems(increse);
  };

  const decreaseQty = (id) => {
    setCount((prev) => prev - 1);

    const updatecart = cartItems
      .map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCartItems(updatecart);
  };

  const clearcart = () => {
    setCartItems([]);
    setCount(0);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, increaseQty, decreaseQty, count, clearcart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
