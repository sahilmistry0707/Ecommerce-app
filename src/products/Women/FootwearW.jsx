import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";



function FootwearW(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const womenFootwearData = [
  {
    id: 1,
    name: "Women Casual Sandals",
    brand: "Bata",
    price: 1299,
    image: "https://images.unsplash.com/photo-1582582494700-7f27d64b9c6a"
  },
  {
    id: 2,
    name: "Women Flat Sandals",
    brand: "Metro",
    price: 1499,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 3,
    name: "Women Heels",
    brand: "Catwalk",
    price: 2199,
    image: "https://images.unsplash.com/photo-1581101767113-1677fc2beaa8"
  },
  {
    id: 4,
    name: "Women Wedges",
    brand: "DressBerry",
    price: 1899,
    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de"
  },
  {
    id: 5,
    name: "Women Block Heels",
    brand: "Carlton London",
    price: 2499,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 6,
    name: "Women Slippers",
    brand: "Relaxo",
    price: 699,
    image: "https://images.unsplash.com/photo-1628253747717-8bfae34dbe79"
  },
  {
    id: 7,
    name: "Women Flip Flops",
    brand: "Solethreads",
    price: 899,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
  },
  {
    id: 8,
    name: "Women Sports Shoes",
    brand: "Puma",
    price: 3499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 9,
    name: "Women Sneakers",
    brand: "Nike",
    price: 3999,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
  },
  {
    id: 10,
    name: "Women Running Shoes",
    brand: "Adidas",
    price: 4599,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a"
  },

  {
    id: 11,
    name: "Women Formal Shoes",
    brand: "Van Heusen",
    price: 2899,
    image: "https://images.unsplash.com/photo-1595341888016-b1b98c61a2c3"
  },
  {
    id: 12,
    name: "Women Loafers",
    brand: "Clarks",
    price: 3199,
    image: "https://images.unsplash.com/photo-1584735174914-6d7ef3b1f4bb"
  },
  {
    id: 13,
    name: "Women Bellies",
    brand: "Liberty",
    price: 1799,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"
  },
  {
    id: 14,
    name: "Women Ethnic Sandals",
    brand: "Mochi",
    price: 1599,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231691"
  },
  {
    id: 15,
    name: "Women Kolhapuri Chappal",
    brand: "Metro",
    price: 1399,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1"
  },
  {
    id: 16,
    name: "Women Ankle Boots",
    brand: "H&M",
    price: 4299,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    id: 17,
    name: "Women High Heel Boots",
    brand: "ZARA",
    price: 5499,
    image: "https://images.unsplash.com/photo-1519744346363-dc6a7a1f0f0f"
  },
  {
    id: 18,
    name: "Women Party Wear Heels",
    brand: "Forever New",
    price: 3799,
    image: "https://images.unsplash.com/photo-1618354691214-8fca07e8cfd9"
  },
  {
    id: 19,
    name: "Women Daily Wear Sandals",
    brand: "Bata",
    price: 999,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 20,
    name: "Women Premium Heels",
    brand: "Aldo",
    price: 5999,
    image: "https://images.unsplash.com/photo-1581101767113-9c7b5b69e4de"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "women-footwear");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allFootwear = [
    ...womenFootwearData,
    ...firebaseData
  ];




    return(
        <>
        <center>
  <h2 className="moblie-title">Women Footwear</h2>
</center>

<div className="mobile-grid">
  {allFootwear.map((item) => (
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
export default FootwearW;