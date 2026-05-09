import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";

function FootwearK(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const kidsFootwearData = [
  {
    id: 1,
    name: "Kids Casual Shoes",
    brand: "Bata Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 2,
    name: "Kids Sports Shoes",
    brand: "Puma Kids",
    price: 1999,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782"
  },
  {
    id: 3,
    name: "Kids Running Shoes",
    brand: "Nike Kids",
    price: 2499,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1"
  },
  {
    id: 4,
    name: "Kids Sneakers",
    brand: "Adidas Kids",
    price: 2299,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a"
  },
  {
    id: 5,
    name: "Kids Sandals",
    brand: "Liberty",
    price: 999,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"
  },
  {
    id: 6,
    name: "Kids Flip Flops",
    brand: "Relaxo",
    price: 499,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 7,
    name: "Kids School Shoes",
    brand: "Action",
    price: 899,
    image: "https://images.unsplash.com/photo-1606813902914-7b3c3d8d98b2"
  },
  {
    id: 8,
    name: "Kids Velcro Shoes",
    brand: "Skechers Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 9,
    name: "Kids Party Wear Shoes",
    brand: "Khadim's Kids",
    price: 1599,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86"
  },
  {
    id: 10,
    name: "Kids Outdoor Shoes",
    brand: "Decathlon",
    price: 1499,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
  },

  {
    id: 11,
    name: "Kids Casual Sandals",
    brand: "Crocs Kids",
    price: 1899,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa"
  },
  {
    id: 12,
    name: "Kids Light-Up Shoes",
    brand: "Puma Kids",
    price: 2199,
    image: "https://images.unsplash.com/photo-1605405748313-a416a1b84491"
  },
  {
    id: 13,
    name: "Kids Slip-On Shoes",
    brand: "Red Tape Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
  },
  {
    id: 14,
    name: "Kids Ethnic Footwear",
    brand: "Mochi",
    price: 1299,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 15,
    name: "Kids Premium Shoes",
    brand: "Tommy Hilfiger Kids",
    price: 2999,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    id: 16,
    name: "Kids Comfortable Shoes",
    brand: "FirstCry",
    price: 999,
    image: "https://images.unsplash.com/photo-1584735175097-719d848f8449"
  },
  {
    id: 17,
    name: "Kids Daily Wear Shoes",
    brand: "Max Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1606107557474-0a5f3c9b6c1a"
  },
  {
    id: 18,
    name: "Kids Trendy Shoes",
    brand: "ZARA Kids",
    price: 1899,
    image: "https://images.unsplash.com/photo-1606813902779-94fdfd3c27fa"
  },
  {
    id: 19,
    name: "Kids Lightweight Shoes",
    brand: "Allen Solly Junior",
    price: 1499,
    image: "https://images.unsplash.com/photo-1593032465171-8a8a0bdb6c7f"
  },
  {
    id: 20,
    name: "Kids Designer Shoes",
    brand: "H&M Kids",
    price: 2199,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "kids-footwear");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allFootweark= [
    ...kidsFootwearData,
    ...firebaseData
  ];




    return(
        <>
        <center>
  <h2 className="moblie-title">Kids Footwear</h2>
</center>

<div className="mobile-grid">
  {allFootweark.map((item) => (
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
export default FootwearK