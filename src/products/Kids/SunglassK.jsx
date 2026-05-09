import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";
function SunglassK(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
const kidsSunglassesData = [
  {
    id: 1,
    name: "Kids UV Protection Sunglasses",
    brand: "Fastrack Kids",
    price: 699,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 2,
    name: "Kids Cartoon Sunglasses",
    brand: "Disney",
    price: 899,
    image: "https://images.unsplash.com/photo-1585386959984-a4155228c13a"
  },
  {
    id: 3,
    name: "Kids Round Frame Sunglasses",
    brand: "Babyhug",
    price: 599,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 4,
    name: "Kids Square Sunglasses",
    brand: "FirstCry",
    price: 649,
    image: "https://images.unsplash.com/photo-1556306535-38febf6782e7"
  },
  {
    id: 5,
    name: "Kids Sports Sunglasses",
    brand: "Nike Kids",
    price: 1499,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 6,
    name: "Kids Polarized Sunglasses",
    brand: "Puma Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1516822003754-cca485356ecb"
  },
  {
    id: 7,
    name: "Kids Stylish Sunglasses",
    brand: "ZARA Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1556304044-7bbf6a3d5a41"
  },
  {
    id: 8,
    name: "Kids Flexible Frame Sunglasses",
    brand: "Hopscotch",
    price: 799,
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f4016d"
  },
  {
    id: 9,
    name: "Kids Outdoor Sunglasses",
    brand: "Decathlon",
    price: 699,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  {
    id: 10,
    name: "Kids Casual Sunglasses",
    brand: "Max Kids",
    price: 499,
    image: "https://images.unsplash.com/photo-1589834390005-5d4fb9bf3d32"
  },

  {
    id: 11,
    name: "Kids Premium Sunglasses",
    brand: "Tommy Hilfiger Kids",
    price: 1999,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 12,
    name: "Kids Trendy Sunglasses",
    brand: "UCB Kids",
    price: 899,
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f"
  },
  {
    id: 13,
    name: "Kids Soft Frame Sunglasses",
    brand: "Mothercare",
    price: 749,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },
  {
    id: 14,
    name: "Kids Designer Sunglasses",
    brand: "Zivame Kids",
    price: 1099,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 15,
    name: "Kids Summer Sunglasses",
    brand: "Pantaloons Kids",
    price: 599,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 16,
    name: "Kids Fashion Sunglasses",
    brand: "Roadster Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a"
  },
  {
    id: 17,
    name: "Kids Lightweight Sunglasses",
    brand: "Allen Solly Junior",
    price: 699,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 18,
    name: "Kids Party Wear Sunglasses",
    brand: "ZARA Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716b"
  },
  {
    id: 19,
    name: "Kids Comfortable Sunglasses",
    brand: "Gini & Jony",
    price: 649,
    image: "https://images.unsplash.com/photo-1503342250614-ca440786f637"
  },
  {
    id: 20,
    name: "Kids Daily Wear Sunglasses",
    brand: "FirstCry",
    price: 549,
    image: "https://images.unsplash.com/photo-1500336624523-d727130c3328"
  }
];


useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "kids-sunglass");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allSunglassk = [
    ...kidsSunglassesData,
    ...firebaseData
  ];
    return(
        <>
        <center>
  <h2 className="moblie-title">Kids Sunglasses</h2>
</center>

<div className="mobile-grid">
  {kidsSunglassesData.map((item) => (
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
export default SunglassK