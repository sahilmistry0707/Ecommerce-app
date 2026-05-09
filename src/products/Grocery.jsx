import React, { useEffect } from "react";
import "../css/Grocery.css";
import { useCart } from "../context/CartContext";
import {db} from "../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";

function Grocery(){
    const { addToCart } = useCart();
    const [firebaseData,setFirebaseData]=React.useState([])
  const grocery = [
  { id: 1, name: "Aashirvaad Atta 10kg", brand: "Aashirvaad", price: 529, image: "https://rukminim2.flixcart.com/image/612/612/ks4yz680/flour/v/w/k/shudh-chakki-atta-whole-wheat-flour-aashirvaad-original-imag5rszzwgbbx8h.jpeg?q=70" },
  { id: 2, name: "India Gate Rice 5kg", brand: "India Gate", price: 749, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/rice/k/g/t/-original-imahddh8rsp4gp7j.jpeg?q=70" },
  { id: 3, name: "Fortune Sunflower Oil 5L", brand: "Fortune", price: 699, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/edible-oil/j/h/z/5-sunflower-jar-1-sunflower-oil-fortune-original-imagvp7wq4m36wwh.jpeg?q=7" },
  { id: 4, name: "Tata Salt 1kg", brand: "Tata", price: 28, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/salt/s/p/b/-original-imah6zvy6p9uwhne.jpeg?q=70" },
  { id: 5, name: "Maggi Noodles Pack", brand: "Maggi", price: 168, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/noodle/v/t/p/-original-imahhyf99kbbezeu.jpeg?q=70" },
  { id: 6, name: "Surf Excel 2kg", brand: "Surf Excel", price: 399, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/washing-powder/d/k/f/-original-imah9tuga2rmac7p.jpeg?q=70" },
  { id: 7, name: "Harpic Cleaner 1L", brand: "Harpic", price: 199, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/toilet-cleaner/n/h/k/original-1-power-plus-original-liquid-toilet-cleaner-1-harpic-original-imahdwrqzrucgghc.jpeg?q=70" },
  { id: 8, name: "Colgate Toothpaste", brand: "Colgate", price: 118, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/toothpaste/m/m/k/-original-imahdhypnvsj4sch.jpeg?q=70" },
  { id: 9, name: "Amul Butter 500g", brand: "Amul", price: 295, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jam-spread/q/q/m/500-peanut-buttter-creamy-in-bucket-jar-1-nut-butter-nutberry-original-imahgvdt7szyateu.jpeg?q=70" },
  { id: 10, name: "Amul Milk 1L", brand: "Amul", price: 66, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/milk-powder/j/4/f/1000-milk-spray-powder-1-kg-tin-pack-of-1-1-amul-original-imahcn8zyynxyxhx.jpeg?q=70" },

  { id: 11, name: "Kissan Ketchup", brand: "Kissan", price: 130, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sauce-ketchup/i/o/h/-original-imaghgbzjx7tcvnc.jpeg?q=70" },
  { id: 12, name: "Nescafe Coffee", brand: "Nescafe", price: 620, image: "https://rukminim2.flixcart.com/image/612/612/kuu4x3k0/chocolate/r/l/u/200-imported-ferrero-rocher16-1-ferrero-rocher-original-imag7uztg8mxdecs.jpeg?q=70" },
  { id: 13, name: "Tata Tea 1kg", brand: "Tata Tea", price: 565, image: "https://rukminim2.flixcart.com/image/612/612/kkimfm80/tea/1/u/h/premium-leaf-pouch-regular-tea-powder-tata-original-imafzuf2gjrmccbg.jpeg?q=70" },
  { id: 14, name: "Parle-G Biscuits", brand: "Parle", price: 340, image: "https://rukminim2.flixcart.com/image/612/612/khkvukw0/cookie-biscuit/j/9/v/800-g-original-gluco-biscuits-parle-original-imafxk72gm4bjvgd.jpeg?q=70" },
  { id: 15, name: "Good Day Cookies", brand: "Britannia", price: 230, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cookie-biscuit/4/9/a/-original-imah2hdyxnzxhzna.jpeg?q=70" },
  { id: 16, name: "Madhur Sugar 5kg", brand: "Madhur", price: 275, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sugar/h/h/e/500-mishri-sugar-500g-pack-pouch-1-sugar-diamond-goshudh-crystal-original-imagx8shz5nxgxby.jpeg?q=70" },
  { id: 17, name: "Daawat Rice 5kg", brand: "Daawat", price: 799, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/rice/m/g/t/-original-imahhsfvngyn2cdf.jpeg?q=70" },
  { id: 18, name: "Everest Garam Masala", brand: "Everest", price: 95, image: "https://rukminim2.flixcart.com/image/612/612/km0x5zk0/spice-masala/j/7/a/garam-masala-box-everest-powder-original-imagfydnhyr89f8z.jpeg?q=70" },
  { id: 19, name: "Catch Chilli Powder", brand: "Catch", price: 110, image: "https://rukminim2.flixcart.com/image/612/612/kgv5x8w0/spice-masala/u/t/w/200-red-chilli-powder-pouch-catch-powder-original-imafxyf4wq3xzmbc.jpeg?q=70" },
  { id: 20, name: "Saffola Oil 5L", brand: "Saffola", price: 799, image:"https://rukminim2.flixcart.com/image/612/612/xif0q/edible-oil/m/a/d/-original-imahg44p5gztnfmf.jpeg?q=70" },

  { id: 21, name: "Dettol Handwash", brand: "Dettol", price: 170, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/hand-wash-sanitizer/g/6/2/1350-0-original-liquid-soap-refill-pouch-1-dettol-original-imahckzhjfcfhbhu.jpeg?q=70" },
  { id: 22, name: "Vim Dishwash", brand: "Vim", price: 365, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dish-cleaning-gel/t/p/m/lemon-liquid-detergent-gel-bottle-1-vim-original-imahg4c9hzshwhqa.jpeg?q=70" },
  { id: 23, name: "Lays Chips", brand: "Lays", price: 200, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/chips/o/u/8/-original-imagkwamgxbhmbpq.jpeg?q=70"},
  { id: 24, name: "Kellogg's Cornflakes", brand: "Kellogg's", price: 395, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cereal-flake/b/i/7/-original-imahgxgq8tcawzfm.jpeg?q=70" },
  { id: 25, name: "Dove Soap Pack", brand: "Dove", price: 198, image: "DOVE Cream Beauty Bathing Bar For 24 Hour Nourished Skin with Nutrient Serum" },
  { id: 26, name: "Lux Soap Pack", brand: "Lux", price: 180, image:"https://rukminim2.flixcart.com/image/612/612/l0h1g280/soap/d/c/t/-original-imagc9dqzjzn9vfm.jpeg?q=70" },
  { id: 27, name: "Pepsi 2.25L", brand: "Pepsi", price: 99, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/aerated-drink/y/9/i/-original-imahbxd6yv963cyh.jpeg?q=70" },
  { id: 28, name: "Coca Cola 2.25L", brand: "Coca Cola", price: 99, image: "https://rukminim2.flixcart.com/image/612/612/j65cnm80/aerated-drink/g/y/f/250-na-plastic-bottle-coke-original-imaewzkfnu2q7zmr.jpeg?q=70" },
  { id: 29, name: "Bru Coffee", brand: "Bru", price: 520, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/coffee/z/f/o/200-instant-coffee-instant-coffee-1-pouch-bru-original-imagrcbpyyb43x4v.jpeg?q=70" },
  { id: 30, name: "Patanjali Honey", brand: "Patanjali", price: 390, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/honey/9/q/f/1-honey-no-sugar-added-unprocessed-and-organic-honey-patanjali-original-imahgs76fxfasw39.jpeg?q=70" }
];  

useEffect(()=>{
  const unsubscribe = onSnapshot(collection(db,"products"),(snapshot)=>{
    const data = snapshot.docs.map(doc=>({
      id:doc.id,
      ...doc.data()
    }))

    const filtered = data.filter(item => item.category === "grocery");
     setFirebaseData(filtered)
  })

  return () =>unsubscribe()
},[])

const allgrocery = [
  ...grocery,
  ...firebaseData
]
    return(
        <>
   <center><h2 className="moblie-title">Grocery</h2></center>

<div className="mobile-grid">
  {allgrocery.map((item) => (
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
export default Grocery