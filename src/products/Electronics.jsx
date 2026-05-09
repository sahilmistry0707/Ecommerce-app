import React,{useEffect} from "react";
import { useCart } from "../context/CartContext";
import {db} from "../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";


function Electronics(){
    const { addToCart } = useCart();
    const [firebaseData,setFirebaseData]=React.useState([])
    const electronic = [
  { id: 1, name: "Bluetooth Speaker", brand: "JBL", price: 5999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/speaker/9/m/d/-original-imahfcysjpfdwzcg.jpeg?q=70" },
  { id: 2, name: "Soundbar", brand: "Sony", price: 14999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/speaker/t/0/n/-original-imah4bzezrvt7bzp.jpeg?q=70" },
  { id: 3, name: "Wireless Headphones", brand: "Boat", price: 2999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/o/4/w/wireless-premium-deep-bass-sports-headphone-foldable-hifi-stereo-original-imahdpsqy5fhdc2z.jpeg?q=70" },
  { id: 4, name: "True Wireless Earbuds", brand: "Noise", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/a/d/v/-original-imaheh3gczfdzhxg.jpeg?q=70" },
  { id: 5, name: "Smart Watch", brand: "Fire-Boltt", price: 3999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/smartwatch/0/w/s/-original-imahghmjfzghhshu.jpeg?q=70" },

  { id: 6, name: "Laptop 15.6 inch", brand: "HP", price: 58999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/c/2/s/-original-imahg5fx5hvbfbyz.jpeg?q=70" },
  { id: 7, name: "Gaming Laptop", brand: "ASUS", price: 85999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/l/v/s/16-am0277tx-gaming-laptop-hp-original-imahf598m34rd2zj.jpeg?q=70" },
  { id: 8, name: "Wireless Mouse", brand: "Logitech", price: 1299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/mouse/5/p/f/-original-imahf6y3td7rpqpb.jpeg?q=70" },
  { id: 9, name: "Mechanical Keyboard", brand: "Redragon", price: 4499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/keyboard/gaming-keyboard/t/4/m/mk800-pro-mechanical-ant-esports-original-imahgygtfstdcezz.jpeg?q=70" },
  { id: 10, name: "External Hard Drive 1TB", brand: "Seagate", price: 4499, image: "https://rukminim2.flixcart.com/image/312/312/krntoy80/external-hard-drive/ssd/o/u/u/one-touch-with-up-to-1030-mb-s-for-windows-mac-with-android-app-original-imag5dsgdrqgxyah.jpeg?q=70" },

  { id: 11, name: "USB Pen Drive 64GB", brand: "SanDisk", price: 899, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shopsy-pendrive/h/1/5/1-v22ow-hp-64-original-imah8shcb7rkrfzx.jpeg?q=70" },
  { id: 12, name: "WiFi Router", brand: "TP-Link", price: 2499, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/router/b/w/g/dir-825-dlink-original-imagkcchgzwwzqac.jpeg?q=70" },
  { id: 13, name: "Printer All-in-One", brand: "Canon", price: 9999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/printer/s/8/d/-original-imafkykednshkhx5.jpeg?q=70" },
  { id: 14, name: "DSLR Camera", brand: "Nikon", price: 45999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/h/m/d/eosr6-mark-ii-24-2-r6-mark-ii-canon-original-imagkk2rgrmjqqmx.jpeg?q=70" },
  { id: 15, name: "Mirrorless Camera", brand: "Sony", price: 64999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/j/u/p/-original-imahbymfhgutf4dn.jpeg?q=70" },

  { id: 16, name: "Power Bank 20000mAh", brand: "Mi", price: 1999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/power-bank/h/g/1/-original-imahhayukxzztcfg.jpeg?q=70" },
  { id: 17, name: "Fast Charging Adapter", brand: "Samsung", price: 1299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/battery-charger/x/k/t/565-kotsun-original-imahh3j8hsp6mfqm.jpeg?q=70" },
  { id: 18, name: "Smart Home Security Camera", brand: "Mi", price: 3499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/home-security-camera/3/3/s/8-wi-fi-full-ultra-hd-cctv-wireless-bulb-shape-camera-1080p-v380-original-imagq5ha4qfyuhws.jpeg?q=70" },
  { id: 19, name: "Air Conditioner 1.5 Ton", brand: "Voltas", price: 37999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/air-conditioner-new/d/7/f/-original-imahdr4apzpuydyq.jpeg?q=70" },
  { id: 20, name: "Refrigerator 260L", brand: "Whirlpool", price: 28999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/refrigerator-new/q/w/0/-original-imahbf9sddpqv2ww.jpeg?q=70" },

  { id: 21, name: "Microwave Oven", brand: "IFB", price: 15999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/microwave-new/l/w/i/-original-imah8yu8efyjtyhg.jpeg?q=70" },
  { id: 22, name: "Induction Cooktop", brand: "Prestige", price: 2999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/induction-cook-top/1/x/c/-original-imaheyg2e7b4pmjf.jpeg?q=70" },
  { id: 23, name: "Electric Kettle", brand: "Philips", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/electric-kettle/n/6/q/nkt-2750-nkt-2750-nova-original-imahf2kyxvx2ft6b.jpeg?q=70" },
  { id: 24, name: "Ceiling Fan", brand: "Havells", price: 3499, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/fan/s/w/y/-original-imahc49ggprmjxvc.jpeg?q=70" },
  { id: 25, name: "Vacuum Cleaner", brand: "Eureka Forbes", price: 8999, image: "https://rukminim2.flixcart.com/image/312/312/xif0q/vacuum-cleaner/d/p/o/flawless-clean-12v-high-power-wet-dry-dual-use-super-suction-and-original-imahfptz2fruknyj.jpeg?q=70" },

  { id: 26, name: "UPS Inverter", brand: "Luminous", price: 15999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/inverter/o/m/2/-original-imahew7xh4hftkez.jpeg?q=70" },
  { id: 27, name: "Smart Door Bell", brand: "Ring", price: 9999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/electric-door-bell/z/v/5/premium-dog-potty-training-bell-wireless-doorbell-system-with-55-original-imah3pw6vzhjs5sv.jpeg?q=70" },
  { id: 28, name: "Bluetooth Keyboard", brand: "Logitech", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/keyboard/laptop-keyboard/m/c/1/bubble-dock-wireless-bluetooth-2-4-ghz-tablet-smartphone-holder-original-imahfqxn8awhpk2z.jpeg?q=70" },
  { id: 29, name: "Webcam HD", brand: "Logitech", price: 3999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/webcam/pc-webcam/q/a/p/hd-webcam-c270-logitech-original-imahczfkkkgggvgj.jpeg?q=70" },
  { id: 30, name: "Smart Plug", brand: "Wipro", price: 1999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/smart-switch/7/o/g/10a-wifi-smart-plug-work-with-alexa-google-home-assistant-original-imahdgyaj46pqyhe.jpeg?q=70" }
];

useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      
      const filtered = data.filter(item => item.category === "electronics");

      setFirebaseData(filtered);
    });

    return () => unsubscribe();
  }, []);

const allelectronics=[
  ...electronic,
  ...firebaseData
]

    return(
        <>
        <center>
  <h2 className="moblie-title">Electronics</h2>
</center>

<div className="mobile-grid">
  {allelectronics.map((item) => (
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
export default Electronics;