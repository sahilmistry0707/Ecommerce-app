import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";



function Footwear(){
const { addToCart } = useCart();
const [firebaseData,setFirebaseData]=React.useState([])
const menFootwearData = [
  {
    id: 1,
    name: "Men Sports Shoes",
    brand: "Nike",
    price: 4999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 2,
    name: "Men Running Shoes",
    brand: "Adidas",
    price: 5599,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 3,
    name: "Men Casual Shoes",
    brand: "Puma",
    price: 2999,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1"
  },
  {
    id: 4,
    name: "Men Formal Shoes",
    brand: "Bata",
    price: 2499,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4"
  },
  {
    id: 5,
    name: "Men Leather Shoes",
    brand: "Clarks",
    price: 6499,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2"
  },
  {
    id: 6,
    name: "Men Sneakers",
    brand: "Converse",
    price: 3999,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
  },
  {
    id: 7,
    name: "Men Slip-On Shoes",
    brand: "Skechers",
    price: 3599,
    image: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16"
  },
  {
    id: 8,
    name: "Men Walking Shoes",
    brand: "Reebok",
    price: 3299,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a"
  },
  {
    id: 9,
    name: "Men Loafers",
    brand: "U.S. Polo",
    price: 2799,
    image: "https://images.unsplash.com/photo-1582897085656-c636d006a246"
  },
  {
    id: 10,
    name: "Men Sandals",
    brand: "Woodland",
    price: 2199,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },

  {
    id: 11,
    name: "Men Flip Flops",
    brand: "Sparx",
    price: 999,
    image: "https://images.unsplash.com/photo-1605733160314-0b89c3d4c6fa"
  },
  {
    id: 12,
    name: "Men Trekking Shoes",
    brand: "Columbia",
    price: 6999,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
  },
  {
    id: 13,
    name: "Men High Ankle Shoes",
    brand: "Red Tape",
    price: 4499,
    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de"
  },
  {
    id: 14,
    name: "Men Canvas Shoes",
    brand: "Vans",
    price: 3799,
    image: "https://images.unsplash.com/photo-1525966222134-5e3d7c70bba5"
  },
  {
    id: 15,
    name: "Men Party Wear Shoes",
    brand: "Zara",
    price: 4999,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    id: 16,
    name: "Men Lightweight Shoes",
    brand: "HRX",
    price: 2899,
    image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634"
  },
  {
    id: 17,
    name: "Men Comfort Shoes",
    brand: "Solethreads",
    price: 2599,
    image: "https://images.unsplash.com/photo-1603808033127-6e0b37b7d7f0"
  },
  {
    id: 18,
    name: "Men Office Wear Shoes",
    brand: "Louis Philippe",
    price: 5299,
    image: "https://images.unsplash.com/photo-1582897085656-2e7d1c9a3b1a"
  },
  {
    id: 19,
    name: "Men Daily Use Shoes",
    brand: "Campus",
    price: 1799,
    image: "https://images.unsplash.com/photo-1605733160314-7a37c9c9b2d1"
  },
  {
    id: 20,
    name: "Men Premium Leather Shoes",
    brand: "Tommy Hilfiger",
    price: 7499,
    image: "https://images.unsplash.com/photo-1543163521-7a1b94c0e4d7"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "men-footwear");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allfootwear = [
    ...menFootwearData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Men Footwear</h2>
</center>

<div className="mobile-grid">
  {allfootwear.map((item) => (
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
export default Footwear;