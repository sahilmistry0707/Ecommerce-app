import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";

function NightdressK(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const kidsNightDressData = [
  {
    id: 1,
    name: "Kids Cotton Night Dress",
    brand: "FirstCry",
    price: 799,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157"
  },
  {
    id: 2,
    name: "Kids Printed Night Suit",
    brand: "Babyhug",
    price: 999,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 3,
    name: "Kids Cartoon Night Dress",
    brand: "Disney",
    price: 1199,
    image: "https://images.unsplash.com/photo-1622290291166-73b8e8bb0b12"
  },
  {
    id: 4,
    name: "Kids Full Sleeve Night Suit",
    brand: "H&M Kids",
    price: 1499,
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136"
  },
  {
    id: 5,
    name: "Kids Half Sleeve Night Dress",
    brand: "ZARA Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348"
  },
  {
    id: 6,
    name: "Kids Pajama Night Suit",
    brand: "Marks & Spencer Kids",
    price: 1699,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 7,
    name: "Kids Soft Cotton Nighty",
    brand: "Mothercare",
    price: 1099,
    image: "https://images.unsplash.com/photo-1622290291038-4c98c8c4e3f4"
  },
  {
    id: 8,
    name: "Kids Summer Night Dress",
    brand: "Pantaloons Kids",
    price: 899,
    image: "https://images.unsplash.com/photo-1597935391607-6e89b97f8fd8"
  },
  {
    id: 9,
    name: "Kids Winter Night Suit",
    brand: "UCB Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
  },
  {
    id: 10,
    name: "Kids Comfortable Night Wear",
    brand: "Max Kids",
    price: 699,
    image: "https://images.unsplash.com/photo-1583512603806-077998240c7a"
  },

  {
    id: 11,
    name: "Kids Premium Night Dress",
    brand: "Tommy Hilfiger Kids",
    price: 2499,
    image: "https://images.unsplash.com/photo-1522770179533-24471fcdba45"
  },
  {
    id: 12,
    name: "Kids Trendy Night Suit",
    brand: "Zivame Kids",
    price: 1399,
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53"
  },
  {
    id: 13,
    name: "Kids Relax Fit Night Dress",
    brand: "Allen Solly Junior",
    price: 999,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348"
  },
  {
    id: 14,
    name: "Kids Printed Cotton Night Suit",
    brand: "Soch Kids",
    price: 1199,
    image: "https://images.unsplash.com/photo-1602810319428-019690571b5b"
  },
  {
    id: 15,
    name: "Kids Designer Night Wear",
    brand: "Gini & Jony",
    price: 1599,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba"
  },
  {
    id: 16,
    name: "Kids Party Night Dress",
    brand: "Forever New Kids",
    price: 1899,
    image: "https://images.unsplash.com/photo-1503457574465-7f3c6f7e4a90"
  },
  {
    id: 17,
    name: "Kids Soft Fabric Night Dress",
    brand: "Anouk Kids",
    price: 1099,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 18,
    name: "Kids Cute Cartoon Night Suit",
    brand: "Hopscotch",
    price: 899,
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  },
  {
    id: 19,
    name: "Kids Daily Wear Night Dress",
    brand: "Roadster Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c"
  },
  {
    id: 20,
    name: "Kids Stylish Night Dress",
    brand: "ZARA Kids",
    price: 1699,
    image: "https://images.unsplash.com/photo-1602810319428-019690571b5b"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "kids-nightdress");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allNightdressk = [
    ...kidsNightDressData,
    ...firebaseData
  ];

    return(
        <>
        <center>
  <h2 className="moblie-title">Kids Night Dress</h2>
</center>

<div className="mobile-grid">
  {allNightdressk.map((item) => (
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
export default NightdressK