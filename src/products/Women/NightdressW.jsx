import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";



function NightdressW(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
const womenNightDressData = [
  {
    id: 1,
    name: "Women Cotton Night Dress",
    brand: "Clovia",
    price: 1199,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
  },
  {
    id: 2,
    name: "Women Printed Night Suit",
    brand: "Zivame",
    price: 1499,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 3,
    name: "Women Satin Night Dress",
    brand: "H&M",
    price: 1999,
    image: "https://images.unsplash.com/photo-1602810310073-3c46e1b8f3fd"
  },
  {
    id: 4,
    name: "Women Floral Nighty",
    brand: "PrettySecrets",
    price: 999,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },
  {
    id: 5,
    name: "Women Long Night Gown",
    brand: "Libas",
    price: 1299,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    id: 6,
    name: "Women Short Night Dress",
    brand: "Urbanic",
    price: 1099,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ecb03c"
  },
  {
    id: 7,
    name: "Women Pajama Night Suit",
    brand: "Marks & Spencer",
    price: 2499,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1"
  },
  {
    id: 8,
    name: "Women Lace Night Dress",
    brand: "Amante",
    price: 2299,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab"
  },
  {
    id: 9,
    name: "Women Silk Night Wear",
    brand: "Enamor",
    price: 2799,
    image: "https://images.unsplash.com/photo-1618354691555-99c5e4a7a91b"
  },
  {
    id: 10,
    name: "Women Comfortable Nighty",
    brand: "Biba",
    price: 1399,
    image: "https://images.unsplash.com/photo-1600180758895-1f80a5d8b8b7"
  },

  {
    id: 11,
    name: "Women Sleepwear Set",
    brand: "Jockey",
    price: 1899,
    image: "https://images.unsplash.com/photo-1618354691503-2b08c9e6e8de"
  },
  {
    id: 12,
    name: "Women Printed Cotton Nighty",
    brand: "Soch",
    price: 1199,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
  },
  {
    id: 13,
    name: "Women Casual Night Dress",
    brand: "Pantaloons",
    price: 999,
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f40141"
  },
  {
    id: 14,
    name: "Women Designer Night Gown",
    brand: "W",
    price: 2999,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2"
  },
  {
    id: 15,
    name: "Women Full Length Nighty",
    brand: "Aurelia",
    price: 1599,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f"
  },
  {
    id: 16,
    name: "Women Party Night Dress",
    brand: "Forever New",
    price: 3499,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 17,
    name: "Women Soft Rayon Night Dress",
    brand: "Anouk",
    price: 1299,
    image: "https://images.unsplash.com/photo-1602810310903-4fa43d0d4f25"
  },
  {
    id: 18,
    name: "Women Trendy Night Suit",
    brand: "Only",
    price: 2199,
    image: "https://images.unsplash.com/photo-1602293589945-bfdce8b0a06f"
  },
  {
    id: 19,
    name: "Women Relaxed Fit Night Wear",
    brand: "Tokyo Talkies",
    price: 1099,
    image: "https://images.unsplash.com/photo-1582719478185-5d8b6c7c16d6"
  },
  {
    id: 20,
    name: "Women Premium Night Dress",
    brand: "ZARA",
    price: 3999,
    image: "https://images.unsplash.com/photo-1600180759092-0eec6f1d9b26"
  }
];
 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "women-nightdress");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allNigthdresssW = [
    ...womenNightDressData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Women Night Dress</h2>
</center>

<div className="mobile-grid">
  {allNigthdresssW.map((item) => (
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
export default NightdressW