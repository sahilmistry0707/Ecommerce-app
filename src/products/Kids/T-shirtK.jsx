import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";


function TshirtK(){
  const { addToCart } = useCart();
  const [firebase,setFirebaseData]=React.useEffect([])
  const kidsTshirtData = [
  {
    id: 1,
    name: "Kids Cotton T-Shirt",
    brand: "Puma",
    price: 699,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc6c0b68"
  },
  {
    id: 2,
    name: "Kids Printed T-Shirt",
    brand: "UCB Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8"
  },
  {
    id: 3,
    name: "Kids Cartoon T-Shirt",
    brand: "Disney",
    price: 899,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 4,
    name: "Kids Half Sleeve T-Shirt",
    brand: "H&M Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93"
  },
  {
    id: 5,
    name: "Kids Full Sleeve T-Shirt",
    brand: "ZARA Kids",
    price: 1199,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab"
  },
  {
    id: 6,
    name: "Kids Graphic T-Shirt",
    brand: "Gap Kids",
    price: 1099,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
  },
  {
    id: 7,
    name: "Kids Striped T-Shirt",
    brand: "Gini & Jony",
    price: 899,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },
  {
    id: 8,
    name: "Kids Polo T-Shirt",
    brand: "US Polo Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1624378444174-1e0e7d09f6f4"
  },
  {
    id: 9,
    name: "Kids Sports T-Shirt",
    brand: "Nike Kids",
    price: 1499,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 10,
    name: "Kids Casual T-Shirt",
    brand: "Max Kids",
    price: 599,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },

  {
    id: 11,
    name: "Kids Summer T-Shirt",
    brand: "Allen Solly Junior",
    price: 799,
    image: "https://images.unsplash.com/photo-1624378439575-6c7c5b6cf9b1"
  },
  {
    id: 12,
    name: "Kids Winter T-Shirt",
    brand: "Pepe Jeans Kids",
    price: 1099,
    image: "https://images.unsplash.com/photo-1618354691658-2e7bb3b6d0b2"
  },
  {
    id: 13,
    name: "Kids Trendy T-Shirt",
    brand: "Pantaloons Kids",
    price: 899,
    image: "https://images.unsplash.com/photo-1582719478181-df13a55d1e2d"
  },
  {
    id: 14,
    name: "Kids Daily Wear T-Shirt",
    brand: "FirstCry",
    price: 499,
    image: "https://images.unsplash.com/photo-1602810318078-1a7d9d8c12c3"
  },
  {
    id: 15,
    name: "Kids Premium T-Shirt",
    brand: "Tommy Hilfiger Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 16,
    name: "Kids Cartoon Print T-Shirt",
    brand: "Marvel Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1618354692731-1b82a5d7f1a2"
  },
  {
    id: 17,
    name: "Kids Relaxed Fit T-Shirt",
    brand: "Roadster Kids",
    price: 699,
    image: "https://images.unsplash.com/photo-1622290291684-5e6f2f3c6e5b"
  },
  {
    id: 18,
    name: "Kids Stylish T-Shirt",
    brand: "Levi’s Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1598032895307-b9f6a0e6f0b1"
  },
  {
    id: 19,
    name: "Kids Printed Casual T-Shirt",
    brand: "Bewakoof Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1591047139870-2f1c9d9e3a9f"
  },
  {
    id: 20,
    name: "Kids Designer T-Shirt",
    brand: "ZARA Kids",
    price: 1599,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  }
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "kids-tshirt");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allTshirtK = [
    ...kidsTshirtData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Kids T-Shirt</h2>
</center>

<div className="mobile-grid">
  {allTshirtK.map((item) => (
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
export default TshirtK