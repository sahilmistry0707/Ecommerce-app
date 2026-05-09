import React,{useEffect} from "react";
import { useCart } from "../context/CartContext";
import {db} from "../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";


function Toys(){
const { addToCart } = useCart();
const [firebaseData,setFirebaseData]=React.useState([])
    const toys = [
  { id: 1, name: "Remote Control Car", brand: "Toyzone", price: 899, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/remote-control-toy/d/n/e/rock-car-spring-wheels-1-20-scale-remote-control-3-caddle-toes-original-imahcxgbns9gvzzt.jpeg?q=70" },
  { id: 2, name: "Soft Teddy Bear", brand: "Hamleys", price: 699, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/stuffed-toy/s/v/e/red-teddy-bear-6-feet-tall-lovable-cute-big-for-birthday-gifts-original-imahczqmhmvaqdfb.jpeg?q=70" },
  { id: 3, name: "Building Blocks Set", brand: "Lego", price: 1499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/block-construction/x/f/o/256-pcs-building-blocks-toy-set-for-kids-creative-intellectual-original-imagh2q3vzvmzxfg.jpeg?q=70" },
  { id: 4, name: "Barbie Doll", brand: "Barbie", price: 1299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/doll-doll-house/u/q/h/-original-imahfsyvzbrvjnhu.jpeg?q=70" },
  { id: 5, name: "Puzzle Game (100 pcs)", brand: "Funskool", price: 399, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/board-game/6/8/n/3-120-pcs-wooden-domino-classic-board-games-set-for-kids-younger-original-imagzyfyuacnx2ye.jpeg?q=70" },

  { id: 6, name: "Toy Train Set", brand: "PlayGo", price: 999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/remote-control-toy/c/7/r/headlight-toy-train-set-13-pieces-battery-operated-toy-set-for-original-imahgxxxhhv6h39u.jpeg?q=70" },
  { id: 7, name: "Kids Doctor Set", brand: "Toyshine", price: 499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/role-play-toy/r/3/y/d1-loving-toys-doctor-kit-toys-for-kids-pretend-doctor-play-set-original-imahhf6rq6zrkm2v.jpeg?q=70" },
  { id: 8, name: "Cricket Bat & Ball", brand: "Cosco", price: 349, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kit/n/c/f/plastic-complete-cricket-set-for-4-to-8-years-kids-size-small-1-original-imahhmf3j5mxhqqe.jpeg?q=70" },
  { id: 9, name: "Musical Keyboard Toy", brand: "Toymate", price: 799, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/musical-toy/q/k/e/49-key-piano-keyboard-with-recording-and-mic-with-musical-guitar-original-imagqmxuemfvdkcp.jpeg?q=70" },
  { id: 10, name: "Toy Gun with Darts", brand: "Nerf", price: 1099, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/toy-weapon/w/m/d/ak47-toy-gun-with-laser-light-500-bullets-24-inch-long-shooting-original-imah7tqpnevzshbc.jpeg?q=70" },

  { id: 11, name: "Hot Wheels Car", brand: "Hot Wheels", price: 199, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/vehicle-pull-along/a/l/8/pcase-bmw635csi-die-cast-toy-car-2025-hot-wheels-1-original-imahgh9t3cwdt8uk.jpeg?q=70" },
  { id: 12, name: "Kids Laptop Toy", brand: "Funskool", price: 999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/learning-toy/s/q/6/kids-laptop-computer-toy-electronic-alphabet-number-learning-original-imahb85pxfxukebh.jpeg?q=70" },
  { id: 13, name: "Toy Helicopter", brand: "Toyzone", price: 1299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/remote-control-toy/d/v/g/flying-remote-control-rc-induction-type-2-in-1-indoor-outdoor-original-imagnzr2dhfbkzfg.jpeg?q=70" },
  { id: 14, name: "Dancing Robot Toy", brand: "Toyshine", price: 1199, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/musical-toy/i/f/e/dj-robot-pig-toy-for-kids-musical-robot-with-led-lights-crawling-original-imahgrvdutpr9ddj.jpeg?q=70" },
  { id: 15, name: "Soft Animal Set", brand: "Hamleys", price: 899, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/toy-puppet/i/r/j/animal-finger-puppets-set-of10-flywind-original-imahjyz34muwcgqk.jpeg?q=70" },

  { id: 16, name: "Kids Kitchen Set", brand: "PlayGo", price: 1499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/role-play-toy/4/o/q/26-pcs-kitchen-play-set-non-toxic-plastic-unbreakable-toys-for-original-imahgpw4yuz4eexw.jpeg?q=70" },
  { id: 17, name: "Toy Camera", brand: "Toymate", price: 599, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/role-play-toy/t/p/6/toes-kids-digital-camera-web-camera-for-computer-child-video-original-imah2tzegzhs7ew7.jpeg?q=70" },
  { id: 18, name: "Spinning Top Set", brand: "Funskool", price: 249, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/spin-press-launch-toy/n/g/k/bb-108-l-drago-destroy-f-s-metal-series-bey-set-with-left-original-imaha622ht4dwrnv.jpeg?q=70" },
  { id: 19, name: "Toy Truck", brand: "Toyzone", price: 699, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/vehicle-pull-along/f/r/m/construction-tipper-truck-toy-pull-back-action-vehicle-toy-for-original-imahhssdzfwahtez.jpeg?q=70" },
  { id: 20, name: "Kids Board Game", brand: "Hasbro", price: 1299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/board-game/h/6/y/3-without-magnetic-toys-travel-chess-set-with-folding-board-for-original-imahhqjg3qnytpft.jpeg?q=70" },

  { id: 21, name: "Toy Dinosaur", brand: "Toyshine", price: 499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/action-figure/l/c/8/3-dinosaur-toys-for-kids-big-size-tyrannosaurus-rex-toy-isotope-original-imah4qpyzfgwv47s.jpeg?q=70" },
  { id: 22, name: "Remote Control Bike", brand: "Toyzone", price: 999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/remote-control-toy/u/q/k/remote-control-sports-bike-high-speed-r1-style-rc-motorcycle-toy-original-imahgppzmgs2ttq4.jpeg?q=70" },
  { id: 23, name: "Toy Airplane", brand: "PlayGo", price: 799, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/vehicle-pull-along/p/o/w/airplane-toy-for-kids-non-toxic-propeller-airplane-model-play-original-imah2efqkucsyd4q.jpeg?q=70" },
  { id: 24, name: "Educational Flash Cards", brand: "Funskool", price: 299, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/learning-toy/i/e/8/all-in-one-flash-cards-for-kids-non-tearable-flashcards-water-original-imahf6z3rr4wbcbt.jpeg?q=70" },
  { id: 25, name: "Toy Bowling Set", brand: "Toymate", price: 599, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/toy-sport/g/g/g/3-plastic-bowling-game-set-with-6-pin-and-2-ball-multicolor-box-original-imah7eaye9jzefbp.jpeg?q=70" },

  { id: 26, name: "Baby Rattle Set", brand: "MeeMee", price: 399, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/baby-rattle/h/p/j/orapple-jingle-joy-rattle-for-baby-injury-free-edges-and-easy-original-imah9kwrdduhbc7e.jpeg?q=70" },
  { id: 27, name: "Toy Drum", brand: "Toyshine", price: 449, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shopsy-musical-toy/y/1/x/flash-drum-with-sticks-electronic-non-toxic-drum-with-lights-for-original-imahya6wyqujsdjf.jpeg?q=70" },
  { id: 28, name: "Toy Tool Set", brand: "PlayGo", price: 699, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/role-play-toy/e/x/z/fashion-beauty-set-for-girls-with-suitcase-color-pink-age-3-original-imahgmh9ewrjjer8.jpeg?q=70" },
  { id: 29, name: "Magic Trick Set", brand: "Funskool", price: 549, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/board-game/h/x/f/6-the-classical-magic-show-81-magic-tricks-party-fun-games-for-original-imah5hz8qgs3hmgq.jpeg?q=70" },
  { id: 30, name: "Toy Basketball Set", brand: "Toymate", price: 799, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/outdoor-toy/p/x/r/5-shinchen-basket-ball-kit-for-kids-playing-indoor-and-outdoor-original-imahftzbzt5avghf.jpeg?q=70" }
];

useEffect(()=>{
  const unsubscribe = onSnapshot(collection(db,"products"),(snapshot)=>{
    const data = snapshot.docs.map(doc=>({
      id:doc.id,
      ...doc.data()
    }))

    const filtered = data.filter(item=>item.category === "toys");

    setFirebaseData(filtered)
  })

  return () => unsubscribe();
},[]);


const allToys = [
  ...toys,
  ...firebaseData
]
    return(
        <>
            <center>
  <h2 className="moblie-title">Toys</h2>
</center>

<div className="mobile-grid">
  {allToys.map((item) => (
    <div className="mobile-card" key={item.id}>
      <img src={item.image} alt={item.name} />
      <h4>{item.name || item.productName}</h4>
      <p>{item.brand}</p>
      <h5>₹{item.price}</h5>
      <button onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  ))}
</div>
        </>
    )
}
export default Toys