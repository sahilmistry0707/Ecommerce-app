import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";


function JeansK(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
const kidsJeansData = [
  {
    id: 1,
    name: "Kids Blue Denim Jeans",
    brand: "UCB Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 2,
    name: "Kids Slim Fit Jeans",
    brand: "Pepe Jeans Kids",
    price: 1499,
    image: "https://images.unsplash.com/photo-1583002085676-90b36a0d0f65"
  },
  {
    id: 3,
    name: "Kids Regular Fit Jeans",
    brand: "Levi’s Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a2b21"
  },
  {
    id: 4,
    name: "Kids Stretchable Jeans",
    brand: "Gap Kids",
    price: 1599,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 5,
    name: "Kids Jogger Style Jeans",
    brand: "H&M Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1618354692245-77a55c8e3d43"
  },
  {
    id: 6,
    name: "Kids Ripped Jeans",
    brand: "ZARA Kids",
    price: 1699,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273"
  },
  {
    id: 7,
    name: "Kids Elastic Waist Jeans",
    brand: "FirstCry",
    price: 999,
    image: "https://images.unsplash.com/photo-1585487000160-6f07c6c49c19"
  },
  {
    id: 8,
    name: "Kids Dark Wash Jeans",
    brand: "Allen Solly Junior",
    price: 1499,
    image: "https://images.unsplash.com/photo-1593032465171-8a8a0bdb6c7f"
  },
  {
    id: 9,
    name: "Kids Light Blue Jeans",
    brand: "Max Kids",
    price: 1099,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3f9"
  },
  {
    id: 10,
    name: "Kids Casual Denim Jeans",
    brand: "Pantaloons Kids",
    price: 1199,
    image: "https://images.unsplash.com/photo-1604176354204-9268737828e4"
  },

  {
    id: 11,
    name: "Kids Skinny Fit Jeans",
    brand: "Levi’s Kids",
    price: 1899,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 12,
    name: "Kids Straight Fit Jeans",
    brand: "Roadster Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1593032457866-8f05b65b6c70"
  },
  {
    id: 13,
    name: "Kids Washed Denim Jeans",
    brand: "Gini & Jony",
    price: 1299,
    image: "https://images.unsplash.com/photo-1596755389373-efef3f8fa45a"
  },
  {
    id: 14,
    name: "Kids Cargo Style Jeans",
    brand: "Spykar Kids",
    price: 1599,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 15,
    name: "Kids Premium Denim Jeans",
    brand: "Tommy Hilfiger Kids",
    price: 2499,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 16,
    name: "Kids Soft Fabric Jeans",
    brand: "Mothercare",
    price: 1199,
    image: "https://images.unsplash.com/photo-1593032464458-65b89b6b7d88"
  },
  {
    id: 17,
    name: "Kids Trendy Jeans",
    brand: "Tokyo Talkies Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1596755389390-9f65d9d6b8e5"
  },
  {
    id: 18,
    name: "Kids Classic Blue Jeans",
    brand: "Biba Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1602293589936-3c4f2d56a5e2"
  },
  {
    id: 19,
    name: "Kids Comfortable Jeans",
    brand: "Hopscotch",
    price: 1099,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 20,
    name: "Kids Designer Jeans",
    brand: "ZARA Kids",
    price: 2199,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  }
];


 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "kids-jeans");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allJeansk = [
    ...kidsJeansData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Kids Jeans</h2>
</center>

<div className="mobile-grid">
  {allJeansk.map((item) => (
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
export default JeansK;