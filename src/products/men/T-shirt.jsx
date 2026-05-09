import React,{useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";




function Tshirt(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])  
  const menTshirtData = [
  {
    id: 1,
    name: "Men Solid Cotton T-Shirt",
    brand: "Roadster",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 2,
    name: "Men Printed T-Shirt",
    brand: "Puma",
    price: 999,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 3,
    name: "Men Round Neck T-Shirt",
    brand: "HRX",
    price: 899,
    image: "https://images.unsplash.com/photo-1520975954732-35dd22299614"
  },
  {
    id: 4,
    name: "Men Graphic T-Shirt",
    brand: "Levis",
    price: 1199,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 5,
    name: "Men Slim Fit T-Shirt",
    brand: "U.S. Polo",
    price: 1499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  },
  {
    id: 6,
    name: "Men Polo T-Shirt",
    brand: "Van Heusen",
    price: 1599,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },
  {
    id: 7,
    name: "Men Striped T-Shirt",
    brand: "Jack & Jones",
    price: 1399,
    image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e"
  },
  {
    id: 8,
    name: "Men Oversized T-Shirt",
    brand: "H&M",
    price: 1299,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 9,
    name: "Men Sports T-Shirt",
    brand: "Adidas",
    price: 1799,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c"
  },
  {
    id: 10,
    name: "Men Casual T-Shirt",
    brand: "Wrogn",
    price: 1099,
    image: "https://images.unsplash.com/photo-1516822003754-cca485356ecb"
  },

  {
    id: 11,
    name: "Men Cotton Blend T-Shirt",
    brand: "Allen Solly",
    price: 999,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"
  },
  {
    id: 12,
    name: "Men Full Sleeve T-Shirt",
    brand: "Roadster",
    price: 1299,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },
  {
    id: 13,
    name: "Men Henley Neck T-Shirt",
    brand: "Spykar",
    price: 1399,
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb"
  },
  {
    id: 14,
    name: "Men V-Neck T-Shirt",
    brand: "Calvin Klein",
    price: 1999,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 15,
    name: "Men Training T-Shirt",
    brand: "Reebok",
    price: 1699,
    image: "https://images.unsplash.com/photo-1526401485004-2fda9f6b4f28"
  },
  {
    id: 16,
    name: "Men Printed Sports T-Shirt",
    brand: "Puma",
    price: 1499,
    image: "https://images.unsplash.com/photo-1607345365823-1f7d1d9fdd3a"
  },
  {
    id: 17,
    name: "Men Relaxed Fit T-Shirt",
    brand: "HIGHLANDER",
    price: 899,
    image: "https://images.unsplash.com/photo-1618354691214-8fca07e8cfd9"
  },
  {
    id: 18,
    name: "Men Colorblock T-Shirt",
    brand: "Nike",
    price: 1899,
    image: "https://images.unsplash.com/photo-1593032465171-bf4c3a06d3b5"
  },
  {
    id: 19,
    name: "Men Dry Fit T-Shirt",
    brand: "HRX",
    price: 1599,
    image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d"
  },
  {
    id: 20,
    name: "Men Classic Fit T-Shirt",
    brand: "Tommy Hilfiger",
    price: 2299,
    image: "https://images.unsplash.com/photo-1607345367004-04c2d59a4c99"
  }
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "men-tshirt");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allTshirt = [
    ...menTshirtData,
    ...firebaseData
  ];


    return(
        <>
        <center>
  <h2 className="moblie-title">Men T-Shirts</h2>
</center>

<div className="mobile-grid">
  {allTshirt.map((item) => (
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
export default Tshirt;