import React,{useEffect}from "react";
import { useCart } from "../../context/CartContext";
import { db } from "../../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";


function Jeans(){
  const { addToCart } = useCart();
  const [firebaseData,setFirebaseData]=React.useState([])
  const menJeansData = [
  {
    id: 1,
    name: "Men Slim Fit Jeans",
    brand: "Levi's",
    price: 2199,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 2,
    name: "Men Regular Fit Jeans",
    brand: "Wrangler",
    price: 1999,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 3,
    name: "Men Skinny Jeans",
    brand: "Pepe Jeans",
    price: 2299,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 4,
    name: "Men Tapered Fit Jeans",
    brand: "Spykar",
    price: 1899,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },
  {
    id: 5,
    name: "Men Stretchable Jeans",
    brand: "U.S. Polo",
    price: 2499,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 6,
    name: "Men Mid Rise Jeans",
    brand: "Roadster",
    price: 1699,
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb"
  },
  {
    id: 7,
    name: "Men Low Rise Jeans",
    brand: "Highlander",
    price: 1599,
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
  },
  {
    id: 8,
    name: "Men Blue Denim Jeans",
    brand: "Jack & Jones",
    price: 2799,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 9,
    name: "Men Black Denim Jeans",
    brand: "Calvin Klein",
    price: 3999,
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598"
  },
  {
    id: 10,
    name: "Men Washed Jeans",
    brand: "Lee",
    price: 2599,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37"
  },

  {
    id: 11,
    name: "Men Distressed Jeans",
    brand: "Flying Machine",
    price: 1999,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },
  {
    id: 12,
    name: "Men Faded Jeans",
    brand: "Roadster",
    price: 1799,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2"
  },
  {
    id: 13,
    name: "Men Ripped Jeans",
    brand: "Killer",
    price: 2299,
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0"
  },
  {
    id: 14,
    name: "Men Dark Wash Jeans",
    brand: "Levi's",
    price: 2899,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab"
  },
  {
    id: 15,
    name: "Men Light Wash Jeans",
    brand: "Spykar",
    price: 2099,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657"
  },
  {
    id: 16,
    name: "Men Relaxed Fit Jeans",
    brand: "Denizen",
    price: 1899,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68"
  },
  {
    id: 17,
    name: "Men Classic Fit Jeans",
    brand: "Peter England",
    price: 1999,
    image: "https://images.unsplash.com/photo-1516822003754-cca485356ecb"
  },
  {
    id: 18,
    name: "Men Bootcut Jeans",
    brand: "Lee Cooper",
    price: 2499,
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f"
  },
  {
    id: 19,
    name: "Men Straight Fit Jeans",
    brand: "Mufti",
    price: 2199,
    image: "https://images.unsplash.com/photo-1583001809873-a128495da465"
  },
  {
    id: 20,
    name: "Men Premium Denim Jeans",
    brand: "Tommy Hilfiger",
    price: 4999,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  }
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "men-jeans");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);

  const alljeans = [
    ...menJeansData,
    ...firebaseData
  ];
    return(
        <>
        <center>
  <h2 className="moblie-title">Men Jeans</h2>
</center>

<div className="mobile-grid">
  {alljeans.map((item) => (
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
export default Jeans;