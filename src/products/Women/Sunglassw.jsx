import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";

function Sunglassw(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const sunglassesData = [
  {
    id: 1,
    name: "Aviator Sunglasses",
    brand: "Ray-Ban",
    price: 2999,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 2,
    name: "Wayfarer Sunglasses",
    brand: "Ray-Ban",
    price: 3499,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 3,
    name: "Round Frame Sunglasses",
    brand: "Fastrack",
    price: 1499,
    image: "https://images.unsplash.com/photo-1512499617640-c2f999fe9c41"
  },
  {
    id: 4,
    name: "Square Frame Sunglasses",
    brand: "Vogue",
    price: 1999,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 5,
    name: "Oversized Sunglasses",
    brand: "Prada",
    price: 5999,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  },
  {
    id: 6,
    name: "Cat Eye Sunglasses",
    brand: "Guess",
    price: 2799,
    image: "https://images.unsplash.com/photo-1585386959984-a4155223169d"
  },
  {
    id: 7,
    name: "Sports Sunglasses",
    brand: "Oakley",
    price: 4499,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },
  {
    id: 8,
    name: "Polarized Sunglasses",
    brand: "Fastrack",
    price: 2199,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 9,
    name: "UV Protection Sunglasses",
    brand: "Vincent Chase",
    price: 1699,
    image: "https://images.unsplash.com/photo-1516822003754-cca485356ecb"
  },
  {
    id: 10,
    name: "Retro Style Sunglasses",
    brand: "Roadster",
    price: 1299,
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86"
  },

  {
    id: 11,
    name: "Mirrored Sunglasses",
    brand: "Polaroid",
    price: 2599,
    image: "https://images.unsplash.com/photo-1519741491158-0e4d4a6a4d90"
  },
  {
    id: 12,
    name: "Gradient Lens Sunglasses",
    brand: "Vogue",
    price: 2399,
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
  },
  {
    id: 13,
    name: "Metal Frame Sunglasses",
    brand: "Ray-Ban",
    price: 3999,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 14,
    name: "Plastic Frame Sunglasses",
    brand: "Fastrack",
    price: 1399,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 15,
    name: "Classic Black Sunglasses",
    brand: "H&M",
    price: 999,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d"
  },
  {
    id: 16,
    name: "Brown Lens Sunglasses",
    brand: "IDEE",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  },
  {
    id: 17,
    name: "Designer Sunglasses",
    brand: "Gucci",
    price: 8999,
    image: "https://images.unsplash.com/photo-1519741491158-0e4d4a6a4d90"
  },
  {
    id: 18,
    name: "Unisex Sunglasses",
    brand: "Vincent Chase",
    price: 1799,
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86"
  },
  {
    id: 19,
    name: "Daily Wear Sunglasses",
    brand: "Roadster",
    price: 1199,
    image: "https://images.unsplash.com/photo-1512499617640-c2f999fe9c41"
  },
  {
    id: 20,
    name: "Premium Sunglasses",
    brand: "Tommy Hilfiger",
    price: 4999,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  }
];
useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "women-sunglass");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allSunglass = [
    ...sunglassesData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Sunglasses</h2>
</center>

<div className="mobile-grid">
  {allSunglass.map((item) => (
    <div className="mobile-card" key={item.id}>
      <img src={item.image} alt={item.name} />
      <h4>{item.name||item.productName}</h4>
      <p>{item.brand}</p>
      <h5>₹{item.price}</h5>
      <button onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  ))}
</div>

        </>
    )
}
export default Sunglassw;