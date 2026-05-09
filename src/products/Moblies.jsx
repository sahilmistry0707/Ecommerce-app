import React,{useEffect} from "react";
import "../css/Moblies.css";
import { useCart } from "../context/CartContext";
import { db } from "../confing/firebase";
import { collection, onSnapshot } from "firebase/firestore";




function Moblies(){
    const { addToCart } = useCart();
     const [firebaseData, setFirebaseData] = React.useState([]);
const staticMobiles = [
  { id: 1, name: "iPhone 15", price: 79999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/k/l/l/-original-imagtc5fz9spysyk.jpeg?q=70" },
  { id: 2, name: "iPhone 14", price: 69999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/9/e/e/-original-imaghx9q5rvcdghy.jpeg?q=70" },
  { id: 3, name: "Samsung Galaxy S24", price: 74999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/i/b/d/-original-imahfz2tuqdczpfg.jpeg?q=70" },
  { id: 4, name: "Samsung Galaxy A15", price: 15999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/s/i/c/galaxy-a15-5g-sm-a156elbnins-samsung-original-imagwkgykezdha6z.jpeg?q=70" },
  { id: 5, name: "Redmi Note 13 Pro", price: 24999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/1/1/s/-original-imagwu89jy5ems28.jpeg?q=70" },
  { id: 6, name: "Redmi 12", price: 11999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/h/f/w/-original-imags37hy7uz2usv.jpeg?q=70" },
  { id: 7, name: "OnePlus 12", price: 64999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/v/s/q/12-cph2573-oneplus-original-imahf4hgzskrnmz2.jpeg?q=70" },
  { id: 8, name: "OnePlus Nord CE 3", price: 26999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/z/j/u/nord-ce3-5g-cph2569-oneplus-original-imah5excx6wje5uf.jpeg?q=70" },
  { id: 9, name: "Realme 12 Pro", price: 22999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/l/x/c/-original-imagx6rdpmhuq5ba.jpeg?q=70" },
  { id: 10, name: "Realme Narzo 60", price: 17999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/p/r/narzo-60-5g-rmx3750-realme-original-imah4m4gk3c43bx7.jpeg?q=70" },

  { id: 11, name: "Vivo V30", price: 33999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/l/m/m/-original-imagyzw9ghf32enc.jpeg?q=70" },
  { id: 12, name: "Vivo Y20", price: 13999, image: "https://rukminim2.flixcart.com/image/312/312/kex5ci80/mobile/h/j/z/vivo-y20-v2029-original-imafvhytjazhvumy.jpeg?q=70" },
  { id: 13, name: "Oppo Reno 11", price: 32999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/u/d/reno-11-5g-cph2599-oppo-original-imagwxdsh2zjfpdt.jpeg?q=70" },
  { id: 14, name: "Oppo A18", price: 12999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/u/x/x/-original-imaguy4ag7rbpshw.jpeg?q=70" },
  { id: 15, name: "Poco X6 Pro", price: 25999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/9/l/v/-original-imah4mdfseheaf3x.jpeg?q=70" },
  { id: 16, name: "Poco M6", price: 10999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/i/w/k/-original-imah3afnzmgfjnrf.jpeg?q=70" },
  { id: 17, name: "Infinix Zero 30", price: 18999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/p/2/k/chandrayaan-3-x6731-isro-original-imagsycut4rx7ztp.jpeg?q=70" },
  { id: 18, name: "Infinix Smart 8", price: 7999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/c/t/-original-imagxsc4ufzm64uz.jpeg?q=70" },
  { id: 19, name: "Tecno Spark 20", price: 8999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/y/e/z/spark-20-kj5-tecno-original-imah2fdyrhneu9d9.jpeg?q=70" },
  { id: 20, name: "Tecno Phantom V", price: 49999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/e/y/x/phantom-v-flip-5g-v-flip-tecno-original-imahyg39sagm4b7v.jpeg?q=70" },

  { id: 21, name: "Motorola Edge 40", price: 29999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/b/q/6/edge-40-pay40028in-motorola-original-imagpqzdnhrgvhj7.jpeg?q=70" },
  { id: 22, name: "Motorola G34", price: 12999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/c/k/9/g34-5g-pb1v0001in-motorola-original-imagwu4r4xze9jwz.jpeg?q=70" },
  { id: 23, name: "Nothing Phone 2", price: 44999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/i/s/b/-original-imagrdefh2xgenzz.jpeg?q=70" },
  { id: 24, name: "Nothing Phone 1", price: 29999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/k/e/i/-original-imah3ajbzmxyjswb.jpeg?q=70" },
  { id: 25, name: "iQOO Neo 7", price: 27999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/p/h/q/neo-7-5g-i2214-iqoo-original-imagnaqhfvgxvkba.jpeg?q=70" },
  { id: 26, name: "iQOO Z7", price: 18999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/h/a/i/z7-5g-i2207-iqoo-original-imagz5ysb4wnfehk.jpeg?q=70" },
  { id: 27, name: "Lava Agni 2", price: 21999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/2/o/j/agni-2-lxx504-lava-original-imahgpp3ywmyzmys.jpeg?q=70" },
  { id: 28, name: "Lava Blaze 2", price: 8999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/q/z/j/blaze-2-5g-blaze-2-5g-lava-original-imaguztgfdg5nhzr.jpeg?q=70" },
  { id: 29, name: "Micromax IN Note 2", price: 10999, image: "https://rukminim2.flixcart.com/image/312/312/ku04o7k0/mobile/r/p/j/in-note-2-e7446-micromax-original-imag787zp9hqgk7b.jpeg?q=70" },
  { id: 30, name: "Samsung Z Flip", price: 89999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/u/k/-original-imahfvuahyfxvdbk.jpeg?q=70" },
];

 useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "mobile");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);


  const allMobiles = [
    ...staticMobiles,
    ...firebaseData
  ];


    return(
        <>
            <center> <h2 className="moblie-title">Mobiles</h2></center>


      <div className="mobile-grid">
        {allMobiles.map((item) => (
          <div className="mobile-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name ||item.productName}</h4>
            <p>{item.brand}</p>
            <h5>₹{item.price}</h5>
            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      
        </>
    )
}


export default Moblies;
