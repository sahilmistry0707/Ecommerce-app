import React,{useEffect} from "react";
import {db} from '../confing/firebase';
import { collection,onSnapshot } from "firebase/firestore";
import "../css/Tv.css";
import { useCart } from "../context/CartContext";




function Tv(){
    const { addToCart } = useCart();
    const [firebaseData,setFirebaseData]=React.useState([])
    const tvAppliances = [
  { id: 1, name: "Samsung 55\" Smart LED TV", price: 55999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/t/b/u/-original-imahj83mqasj2vzn.jpeg?q=70" },
  { id: 2, name: "LG 43\" Full HD TV", price: 32999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/u/w/r/43fhdcdqee1b-marq-by-flipkart-original-imah6fcchcfxpgzx.jpeg?q=70" },
  { id: 3, name: "Sony Bravia 65\" 4K TV", price: 89999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/8/0/i/-original-imahcsfh7hq3pgj2.jpeg?q=70" },
  { id: 4, name: "Mi 50\" Android TV", price: 41999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/q/9/4/-original-imahc6k3dvdqcban.jpeg?q=70" },
  { id: 5, name: "OnePlus 55\" QLED TV", price: 62999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/l/o/i/-original-imahdztawzu8ups9.jpeg?q=7" },

  { id: 6, name: "Samsung Double Door Refrigerator", price: 38999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/refrigerator-new/1/z/g/-original-imahfwf2jreqm5xn.jpeg?q=70" },
  { id: 7, name: "LG Inverter Refrigerator", price: 35999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/refrigerator-new/o/v/j/-original-imagx6h68dyxz4mq.jpeg?q=70" },
  { id: 8, name: "Whirlpool Frost Free Fridge", price: 30999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/refrigerator-new/s/g/o/-original-imahgmmskmny7syy.jpeg?q=70"},

  { id: 9, name: "IFB Front Load Washing Machine", price: 27999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/washing-machine-new/n/e/t/-original-imahffsfhyhegzd9.jpeg?q=70" },
  { id: 10, name: "LG Top Load Washing Machine", price: 24999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/washing-machine-new/v/u/8/-original-imah86zxxxkjvyp5.jpeg?q=70" },
  { id: 11, name: "Samsung Semi Automatic Washer", price: 18999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/washing-machine-new/m/8/o/-original-imahf8ebeeazcamm.jpeg?q=70" },

  { id: 12, name: "Voltas 1.5 Ton Split AC", price: 42999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/air-conditioner-new/7/k/z/-original-imahgtzqaznxha69.jpeg?q=70" },
  { id: 13, name: "LG Dual Inverter AC", price: 45999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/air-conditioner-new/d/7/f/-original-imahdr4apzpuydyq.jpeg?q=70" },
  { id: 14, name: "Samsung Window AC", price: 29999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/air-conditioner-new/j/h/i/-original-imahhx4ubt2tqfzq.jpeg?q=70" },

  { id: 15, name: "Bajaj Microwave Oven", price: 8999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/microwave-new/z/r/6/-original-imah8yu89zggxajw.jpeg?q=70" },
  { id: 16, name: "IFB Convection Microwave", price: 12499, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/microwave-new/s/x/b/-original-imahd82ez72afreh.jpeg?q=70" },

  { id: 17, name: "Philips Mixer Grinder", price: 3499, image: "https://rukminim2.flixcart.com/image/312/312/kt0enww0/mixer-grinder-juicer/5/y/f/tp800mx4-usha-original-imag6fw8jh6jvfqn.jpeg?q=70" },
  { id: 18, name: "Prestige Induction Cooktop", price: 2799, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/induction-cook-top/j/d/6/-original-imagy3z5pwadvvhu.jpeg?q=70" },
  { id: 19, name: "Electric Rice Cooker", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/electric-cooker/g/2/r/-original-imahdh9jx39eg2hk.jpeg?q=70" },

  { id: 20, name: "Kent RO Water Purifier", price: 15999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/water-purifier/z/d/1/marvel-111166b-kent-original-imahhumh8uhgh7px.jpeg?q=70" },
  { id: 21, name: "Havells Water Heater (Geyser)", price: 8999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/water-geyser/0/n/d/-original-imahfg7fdgqjvgzp.jpeg?q=70" },

  { id: 22, name: "Philips Air Fryer", price: 9999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/air-fryer/7/j/r/-original-imahfthsm5brsjgf.jpeg?q=70" },
  { id: 23, name: "Bosch Dishwasher", price: 48999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dishwasher-new/u/u/v/-original-imahfd2ur4nmx3mq.jpeg?q=70" },

  { id: 24, name: "LG Home Theatre System", price: 19999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/speaker/soundbar/c/u/m/s77ty-lg-original-imahft4hdt6jrv6p.jpeg?q=70" },
  { id: 25, name: "Sony Soundbar", price: 15999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/speaker/v/n/o/-original-imah2ypyfuzwvhhz.jpeg?q=70" },

  { id: 26, name: "Ceiling Fan (Remote)", price: 3499, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/fan/r/m/z/-original-imahhdf4pc2zgf2u.jpeg?q=70" },
  { id: 27, name: "Room Heater", price: 2999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/room-heater/t/m/o/-original-imah6zhwch2hszzj.jpeg?q=70" },
  { id: 28, name: "Vacuum Cleaner", price: 6999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/vacuum-cleaner/i/s/v/air-duster-3-in-1-wireless-with-blower-rechargeable-home-pet-original-imahg5qhfaapwyhw.jpeg?q=70" },
  { id: 29, name: "Electric Iron", price: 1499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/iron/h/l/w/acgei-cromyon-crompton-original-imah4u26gzvhgrvg.jpeg?q=70" },
  { id: 30, name: "Smart Air Purifier", price: 12999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/air-purifier/p/n/h/-original-imahgcrfqe3mmfqu.jpeg?q=70" },
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "tv");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);

const allTv = [
  ...tvAppliances,
  ...firebaseData
];
    return(
        <>
          <center><h2 className="Tv-titile">TVs & Appliances</h2></center>

      <div className="mobile-grid">
        {allTv.map((item) => (
          <div className="mobile-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name||item.productName}</h4>
            <p>₹{item.price}</p>
            <button
            onClick={(()=>{
              addToCart()
            })}
            >Add to Cart</button>
          </div>
        ))}
      </div>
        </>
    )
}
export default Tv;