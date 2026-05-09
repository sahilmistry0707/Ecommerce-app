import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";

function Sunglass(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const menSunglassesData = [
  {
    id: 1,
    name: "Men Aviator Sunglasses",
    brand: "Ray-Ban",
    price: 3499,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 2,
    name: "Men Square Sunglasses",
    brand: "Fastrack",
    price: 1599,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 3,
    name: "Men Round Sunglasses",
    brand: "Vincent Chase",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 4,
    name: "Men Wayfarer Sunglasses",
    brand: "Polaroid",
    price: 2499,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 5,
    name: "Men UV Protected Sunglasses",
    brand: "IDEAL",
    price: 999,
    image: "https://images.unsplash.com/photo-1556306535-38febf6782e7"
  },
  {
    id: 6,
    name: "Men Gradient Sunglasses",
    brand: "Fossil",
    price: 3999,
    image: "https://images.unsplash.com/photo-1516822003754-cca485356ecb"
  },
  {
    id: 7,
    name: "Men Polarized Sunglasses",
    brand: "Oakley",
    price: 5999,
    image: "https://images.unsplash.com/photo-1600185365483-26d7c8d6aef1"
  },
  {
    id: 8,
    name: "Men Sports Sunglasses",
    brand: "Puma",
    price: 1999,
    image: "https://images.unsplash.com/photo-1603575448364-4c1b38c2d0cc"
  },
  {
    id: 9,
    name: "Men Mirror Lens Sunglasses",
    brand: "Carrera",
    price: 4499,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  {
    id: 10,
    name: "Men Matte Finish Sunglasses",
    brand: "Tommy Hilfiger",
    price: 3799,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601"
  },

  {
    id: 11,
    name: "Men Oversized Sunglasses",
    brand: "Ray-Ban",
    price: 4599,
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543"
  },
  {
    id: 12,
    name: "Men Classic Black Sunglasses",
    brand: "Fastrack",
    price: 1799,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 13,
    name: "Men Gold Frame Sunglasses",
    brand: "Vincent Chase",
    price: 2199,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 14,
    name: "Men Brown Lens Sunglasses",
    brand: "Polaroid",
    price: 2699,
    image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453"
  },
  {
    id: 15,
    name: "Men Transparent Frame Sunglasses",
    brand: "IDEAL",
    price: 1399,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    id: 16,
    name: "Men Luxury Sunglasses",
    brand: "Gucci",
    price: 14999,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
  },
  {
    id: 17,
    name: "Men Matte Black Sunglasses",
    brand: "Oakley",
    price: 6999,
    image: "https://images.unsplash.com/photo-1520974735194-6c0f0f64c5b2"
  },
  {
    id: 18,
    name: "Men Silver Frame Sunglasses",
    brand: "Fossil",
    price: 4299,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 19,
    name: "Men Designer Sunglasses",
    brand: "Prada",
    price: 12999,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  },
  {
    id: 20,
    name: "Men Casual Daily Sunglasses",
    brand: "Roadster",
    price: 1199,
    image: "https://images.unsplash.com/photo-1520974735194-8c0a3a7f8a54"
  }
];


useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "men-sunglass");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allsuglass= [
    ...menSunglassesData,
    ...firebaseData
  ];



    return(
        <>
        <center>
  <h2 className="moblie-title">Men Sunglasses</h2>
</center>

<div className="mobile-grid">
  {allsuglass.map((item) => (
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
export default Sunglass;