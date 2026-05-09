import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";


function JeansW(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const womenJeansData = [
  {
    id: 1,
    name: "Women Skinny Fit Jeans",
    brand: "Levis",
    price: 2299,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 2,
    name: "Women High Rise Jeans",
    brand: "ONLY",
    price: 2499,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 3,
    name: "Women Slim Fit Jeans",
    brand: "Roadster",
    price: 1999,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37"
  },
  {
    id: 4,
    name: "Women Straight Fit Jeans",
    brand: "Wrangler",
    price: 2199,
    image: "https://images.unsplash.com/photo-1583004231608-2b45a1b08a01"
  },
  {
    id: 5,
    name: "Women Wide Leg Jeans",
    brand: "Zara",
    price: 2799,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2"
  },
  {
    id: 6,
    name: "Women Boyfriend Jeans",
    brand: "H&M",
    price: 2599,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab"
  },
  {
    id: 7,
    name: "Women Ripped Jeans",
    brand: "Forever 21",
    price: 2399,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 8,
    name: "Women Bootcut Jeans",
    brand: "Levis",
    price: 2699,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  },
  {
    id: 9,
    name: "Women Black Denim Jeans",
    brand: "ONLY",
    price: 2899,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157"
  },
  {
    id: 10,
    name: "Women Blue Denim Jeans",
    brand: "Roadster",
    price: 2199,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },

  {
    id: 11,
    name: "Women Light Wash Jeans",
    brand: "H&M",
    price: 1999,
    image: "https://images.unsplash.com/photo-1520975698519-59bfcfc42a8b"
  },
  {
    id: 12,
    name: "Women Dark Wash Jeans",
    brand: "Zara",
    price: 2799,
    image: "https://images.unsplash.com/photo-1589465885857-44edb59bbff2"
  },
  {
    id: 13,
    name: "Women Stretchable Jeans",
    brand: "Levis",
    price: 2599,
    image: "https://images.unsplash.com/photo-1519744346363-dc6a7a1f0f0f"
  },
  {
    id: 14,
    name: "Women Ankle Length Jeans",
    brand: "ONLY",
    price: 2399,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 15,
    name: "Women Casual Wear Jeans",
    brand: "Roadster",
    price: 1899,
    image: "https://images.unsplash.com/photo-1556905055-f3f4bbaf6b2b"
  },
  {
    id: 16,
    name: "Women Regular Fit Jeans",
    brand: "Wrangler",
    price: 2099,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3"
  },
  {
    id: 17,
    name: "Women Premium Denim Jeans",
    brand: "Calvin Klein",
    price: 3999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 18,
    name: "Women Mom Fit Jeans",
    brand: "Levis",
    price: 2899,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1"
  },
  {
    id: 19,
    name: "Women Trendy Jeans",
    brand: "Vero Moda",
    price: 2599,
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f40141"
  },
  {
    id: 20,
    name: "Women Classic Jeans",
    brand: "Marks & Spencer",
    price: 3199,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  }
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "women-jeans");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allJeansw = [
    ...womenJeansData,
    ...firebaseData
  ];



    return(
        <>
        <center>
  <h2 className="moblie-title">Women Jeans</h2>
</center>

<div className="mobile-grid">
  {allJeansw.map((item) => (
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
export default JeansW;