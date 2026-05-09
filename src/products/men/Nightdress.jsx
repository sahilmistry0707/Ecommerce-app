import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";


function Nightdress(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const menNightDressData = [
  {
    id: 1,
    name: "Men Cotton Night Suit",
    brand: "Jockey",
    price: 1499,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },
  {
    id: 2,
    name: "Men Printed Night Suit",
    brand: "HRX",
    price: 1299,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 3,
    name: "Men Pyjama Set",
    brand: "Van Heusen",
    price: 1799,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 4,
    name: "Men Checkered Night Wear",
    brand: "Roadster",
    price: 1399,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a1b30"
  },
  {
    id: 5,
    name: "Men Full Sleeve Night Suit",
    brand: "H&M",
    price: 1899,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013"
  },
  {
    id: 6,
    name: "Men Half Sleeve Night Dress",
    brand: "Clovia",
    price: 1199,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267b7"
  },
  {
    id: 7,
    name: "Men Comfortable Sleepwear",
    brand: "Zara",
    price: 2099,
    image: "https://images.unsplash.com/photo-1618354691438-25bc04584c23"
  },
  {
    id: 8,
    name: "Men Solid Night Suit",
    brand: "Allen Solly",
    price: 1699,
    image: "https://images.unsplash.com/photo-1616627453607-33d3f7ed540a"
  },
  {
    id: 9,
    name: "Men Lounge Wear Set",
    brand: "Calvin Klein",
    price: 3499,
    image: "https://images.unsplash.com/photo-1616627981515-8c5a5b4a5f9b"
  },
  {
    id: 10,
    name: "Men Soft Fabric Night Wear",
    brand: "Peter England",
    price: 1599,
    image: "https://images.unsplash.com/photo-1602810319018-9c3d6e6a4e3a"
  },

  {
    id: 11,
    name: "Men Striped Night Suit",
    brand: "U.S. Polo",
    price: 1999,
    image: "https://images.unsplash.com/photo-1616627453763-8a77c2a3f8c4"
  },
  {
    id: 12,
    name: "Men Casual Pyjama Set",
    brand: "Mufti",
    price: 1499,
    image: "https://images.unsplash.com/photo-1602810317465-4c8a8c6cfd88"
  },
  {
    id: 13,
    name: "Men Daily Wear Night Dress",
    brand: "Wrogn",
    price: 1399,
    image: "https://images.unsplash.com/photo-1618354691203-39c2b8b4b31e"
  },
  {
    id: 14,
    name: "Men Premium Night Wear",
    brand: "Tommy Hilfiger",
    price: 4299,
    image: "https://images.unsplash.com/photo-1616627982477-1c1a88b9a2f1"
  },
  {
    id: 15,
    name: "Men Relaxed Fit Night Suit",
    brand: "Jockey",
    price: 1799,
    image: "https://images.unsplash.com/photo-1602810317929-0f1a1b89d6c5"
  },
  {
    id: 16,
    name: "Men Cotton Lounge Set",
    brand: "Marks & Spencer",
    price: 2299,
    image: "https://images.unsplash.com/photo-1588776814621-42c6db6e2f9b"
  },
  {
    id: 17,
    name: "Men Stylish Night Wear",
    brand: "Flying Machine",
    price: 1899,
    image: "https://images.unsplash.com/photo-1618354691894-ef7d5d9c5c13"
  },
  {
    id: 18,
    name: "Men Comfortable Pyjama",
    brand: "Denizen",
    price: 1299,
    image: "https://images.unsplash.com/photo-1602810318723-94a6f6d99d91"
  },
  {
    id: 19,
    name: "Men Modern Night Dress",
    brand: "Pepe Jeans",
    price: 2199,
    image: "https://images.unsplash.com/photo-1616627453277-29c6b9b18f1d"
  },
  {
    id: 20,
    name: "Men Classic Night Suit",
    brand: "Louis Philippe",
    price: 2499,
    image: "https://images.unsplash.com/photo-1616627983361-8d52e1c7dbf6"
  }
];
useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "men-nightdress");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allnightdress = [
    ...menNightDressData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Men Night Dress</h2>
</center>

<div className="mobile-grid">
  {allnightdress.map((item) => (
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
export default Nightdress;