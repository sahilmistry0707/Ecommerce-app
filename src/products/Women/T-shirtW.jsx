import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";



function TshirtW(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const womenTopTshirtData = [
  {
    id: 1,
    name: "Women Cotton T-Shirt",
    brand: "H&M",
    price: 899,
    image: "https://images.unsplash.com/photo-1520975698519-59cda67fda30"
  },
  {
    id: 2,
    name: "Women Printed T-Shirt",
    brand: "Zara",
    price: 1299,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3"
  },
  {
    id: 3,
    name: "Women Solid Top",
    brand: "ONLY",
    price: 1199,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"
  },
  {
    id: 4,
    name: "Women Crop Top",
    brand: "Forever 21",
    price: 999,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 5,
    name: "Women Full Sleeve Top",
    brand: "Roadster",
    price: 1399,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 6,
    name: "Women Casual T-Shirt",
    brand: "HRX",
    price: 1099,
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01"
  },
  {
    id: 7,
    name: "Women Striped Top",
    brand: "Vero Moda",
    price: 1599,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 8,
    name: "Women Oversized T-Shirt",
    brand: "H&M",
    price: 1499,
    image: "https://images.unsplash.com/photo-1524255684952-d7185b509571"
  },
  {
    id: 9,
    name: "Women Party Wear Top",
    brand: "AND",
    price: 1999,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 10,
    name: "Women Sleeveless Top",
    brand: "Zara",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503341733017-1901578f9f1e"
  },

  {
    id: 11,
    name: "Women Round Neck T-Shirt",
    brand: "Levis",
    price: 1099,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3"
  },
  {
    id: 12,
    name: "Women V-Neck Top",
    brand: "ONLY",
    price: 1399,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 13,
    name: "Women Casual Wear Top",
    brand: "Roadster",
    price: 1199,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 14,
    name: "Women Printed Crop Top",
    brand: "Forever 21",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01"
  },
  {
    id: 15,
    name: "Women Regular Fit T-Shirt",
    brand: "H&M",
    price: 999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 16,
    name: "Women Stylish Top",
    brand: "Vero Moda",
    price: 1799,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 17,
    name: "Women Soft Fabric Top",
    brand: "Zudio",
    price: 799,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 18,
    name: "Women Longline T-Shirt",
    brand: "Max",
    price: 1099,
    image: "https://images.unsplash.com/photo-1524255684952-d7185b509571"
  },
  {
    id: 19,
    name: "Women Trendy Top",
    brand: "Pantaloons",
    price: 1499,
    image: "https://images.unsplash.com/photo-1503341733017-1901578f9f1e"
  },
  {
    id: 20,
    name: "Women Premium Top",
    brand: "Marks & Spencer",
    price: 2299,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "women-top");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const TopsW = [
    ...womenTopTshirtData,
    ...firebaseData
  ];



    return(
        <>
        <center>
  <h2 className="moblie-title">Women Top & T-Shirt</h2>
</center>

<div className="mobile-grid">
  {TopsW.map((item) => (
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
export default TshirtW