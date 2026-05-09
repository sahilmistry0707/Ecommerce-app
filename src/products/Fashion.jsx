import React,{useEffect} from "react";
import { useNavigate } from "react-router-dom";
import "../css/Fashion.css";
import { useCart } from "../context/CartContext";
import {db} from "../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";

function Fashion() {
    const { addToCart } = useCart();
    const navigate = useNavigate();
  const [mainCat, setMainCat] = React.useState("Men");
  const [firebaseData,setFirebaseData]=React.useState([])
  
const fashionProducts = [

  {
    id: 1,
    category: "Men",
    type: "T-shirt",
    name: "Men Cotton T-Shirt",
    brand: "Roadster",
    price: 699,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 2,
    category: "Men",
    type: "Jeans",
    name: "Men Slim Fit Jeans",
    brand: "Levi's",
    price: 1899,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 3,
    category: "Men",
    type: "Sunglass",
    name: "Men Sunglasses",
    brand: "Ray-Ban",
    price: 2499,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 4,
    category: "Men",
    type: "Footwear",
    name: "Men Sneakers",
    brand: "Nike",
    price: 3499,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    id: 5,
    category: "Men",
    type: "Nightdress",
    name: "Men Night Suit",
    brand: "HRX",
    price: 1299,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },


  {
    id: 6,
    category: "Women",
    type: "Top",
    name: "Women Stylish Top",
    brand: "ZARA",
    price: 1499,
    image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7"
  },
  {
    id: 7,
    category: "Women",
    type: "T-shirt",
    name: "Women Casual T-Shirt",
    brand: "H&M",
    price: 799,
    image: "https://images.unsplash.com/photo-1520975954732-35dd22299614"
  },
  {
    id: 8,
    category: "Women",
    type: "Jeans",
    name: "Women Blue Jeans",
    brand: "Levi's",
    price: 1999,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 9,
    category: "Women",
    type: "Footwear",
    name: "Women Sandals",
    brand: "Bata",
    price: 1599,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 10,
    category: "Women",
    type: "Nightdress",
    name: "Women Night Dress",
    brand: "Clovia",
    price: 1399,
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
  },


  {
    id: 11,
    category: "Kids",
    type: "T-shirt",
    name: "Kids Printed T-Shirt",
    brand: "Hopscotch",
    price: 499,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
  },
  {
    id: 12,
    category: "Kids",
    type: "Jeans",
    name: "Kids Denim Jeans",
    brand: "UCB Kids",
    price: 1199,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3f9"
  },
  {
    id: 13,
    category: "Kids",
    type: "Sunglass",
    name: "Kids Sunglasses",
    brand: "Kidszone",
    price: 699,
    image: "https://images.unsplash.com/photo-1520974735194-6c0c91b91d8e"
  },
  {
    id: 14,
    category: "Kids",
    type: "Footwear",
    name: "Kids Sports Shoes",
    brand: "Puma Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 15,
    category: "Kids",
    type: "Nightdress",
    name: "Kids Night Wear",
    brand: "FirstCry",
    price: 899,
    image: "https://images.unsplash.com/photo-1604176354204-9268737828e4"
  },


  {
    id: 16,
    category: "Men",
    type: "T-shirt",
    name: "Men Oversized Tee",
    brand: "H&M",
    price: 999,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 17,
    category: "Women",
    type: "Top",
    name: "Women Floral Top",
    brand: "Forever 21",
    price: 1299,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
  },
  {
    id: 18,
    category: "Kids",
    type: "Footwear",
    name: "Kids Casual Shoes",
    brand: "Bata Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782"
  },
  {
    id: 19,
    category: "Men",
    type: "Footwear",
    name: "Men Formal Shoes",
    brand: "Clarks",
    price: 2999,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
  },
  {
    id: 20,
    category: "Women",
    type: "Jeans",
    name: "Women Skinny Jeans",
    brand: "ZARA",
    price: 1799,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273"
  }
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "fashion");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allfashion = [
    ...fashionProducts,
    ...firebaseData
  ];
  const subCategories = {
    Men: ["T-shirt", "Jeans", "Sunglass", "Footwear", "Nightdress"],
    Women: ["Top", "Jeans", "Sunglass", "Footwear", "Nightdress"],
    Kids: ["T-shirt", "Jeans", "Sunglass", "Footwear", "Nightdress"],
  };

  const handleSubCategoryClick = (sub) => {
    if (mainCat === "Men" && sub === "T-shirt") {
      navigate("/Tshirt");
    }else if (mainCat === "Men" && sub === "Jeans") {
      navigate("/Jeans");
    } else if(mainCat === "Men" && sub === "Sunglass") {
      navigate("/Sunglass");
    }else if (mainCat === "Men" && sub === "Footwear") {
      navigate("/Footwear");
    } else if(mainCat === "Men" && sub === "Nightdress") {
      navigate("/Nightdress");
    }
    if (mainCat === "Women" && sub === "Top") {
      navigate("/TshirtW");
    }else if (mainCat === "Women" && sub === "Jeans") {
      navigate("/JeansW");
    } else if(mainCat === "Women" && sub === "Sunglass") {
      navigate("/Sunglassw");
    }else if (mainCat === "Women" && sub === "Footwear") {
      navigate("/FootwearW");
    } else if(mainCat === "Women" && sub === "Nightdress") {
      navigate("/NightdressW");
    }
    if (mainCat === "Kids" && sub === "T-shirt") {
      navigate("/TshirtK");
    }
    else if (mainCat === "Kids" && sub === "Jeans") {
      navigate("/JeansK");
    } else if(mainCat === "Kids" && sub === "Sunglass") {
      navigate("/SunglassK");
    }else if (mainCat === "Kids" && sub === "Footwear") {
      navigate("/FootwearK");
    } else if(mainCat === "Kids" && sub === "Nightdress") {
      navigate("/NightdressK");
    }
  };

  return (
    <>
    <div className="fashion-container">      
      <div className="fashion-tabs">
        {["Men", "Women", "Kids"].map((item) => (
          <button
            key={item}
            className={mainCat === item ? "active" : ""}
            onClick={() => setMainCat(item)}
          >
            {item}
          </button>
        ))}
      </div>

      
      <div className="subcategory-tabs">
        {subCategories[mainCat].map((item) => (
          <button key={item} onClick={()=>{
            handleSubCategoryClick(item)
          }}>
            {item}
          </button>
        ))}
      </div>
    </div><br/>
   
      <div className="fashion-grid">
        {allfashion.map((item) => (
          <div className="fashion-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name||item.productName}</h4>
            <p>₹{item.price}</p>
            <button
            onClick={(()=>{
                addToCart(item)
            })}
            >Add to Cart</button>
          </div>
        ))}
      </div>
  
    </>
  
  );
}

export default Fashion
