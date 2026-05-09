import React,{useEffect}from "react";
import { useCart } from "../context/CartContext";
import {db} from "../confing/firebase";
import { collection,onSnapshot } from "firebase/firestore";



function Furniture(){
     const { addToCart } = useCart();
     const [firebaseData,setFirebaseData]=React.useState([])
    const furniture = [
  { id: 1, name: "Wooden Sofa Set", brand: "HomeTown", price: 25999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sofa-set/n/o/l/0-0-68-58-grey-cotton-3-1-1-0-0-177-8-71-12-25-15-0-0-mmnn037-68-original-imahf9dyyj5nfvc6.jpeg?q=70" },
  { id: 2, name: "3 Seater Fabric Sofa", brand: "Urban Ladder", price: 22999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sofa-sectional/6/r/i/symmetrical-72-39-grey-175-26-polycotton-no-45-alice-westido-76-original-imah8ucvzh7ytrna.jpeg?q=70" },
  { id: 3, name: "Queen Size Bed", brand: "Wakefit", price: 18999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bed/o/y/s/-original-imahgn9rdnjpzr8y.jpeg?q=70" },
  { id: 4, name: "King Size Bed", brand: "Pepperfry", price: 24999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bed/q/y/7/-original-imahgn9rxtebqdv9.jpeg?q=70" },
  { id: 5, name: "Wooden Dining Table", brand: "Godrej", price: 17999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dining-set/g/s/z/145-beige-72-5-0-rosewood-sheesham-25-rectangle-43-18-86-36-25-original-imahdkcjdwjbfday.jpeg?q=70" },

  { id: 6, name: "Office Chair", brand: "Green Soul", price: 7999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/office-study-chair/4/u/3/-original-imah57845nk3ehjq.jpeg?q=70" },
  { id: 7, name: "Gaming Chair", brand: "Green Soul", price: 12999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/gaming-chair/f/f/b/monster-ult-t-green-soul-original-imahg88aznyvnj7t.jpeg?q=70" },
  { id: 8, name: "Study Table", brand: "Urban Ladder", price: 8999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dining-table/u/o/j/61-4-seater-1-particle-board-smart-foldable-black-euroqon-74-original-imah4gybzpgdgcjz.jpeg?q=70" },
  { id: 9, name: "Computer Desk", brand: "IKEA", price: 6999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/office-study-table/t/u/9/45-particle-board-engineered-wood-st-evrn-h-furneaser-75-white-original-imahdvhrr4zbcext.jpeg?q=70" },
  { id: 10, name: "Bookshelf Rack", brand: "IKEA", price: 5999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/book-shelf/v/c/4/30-pp-51-0-45-bookshelf-4-layer-bookshelves-book-shelf-in-original-imahghhrhcndrq6x.jpeg?q=7" },

  { id: 11, name: "TV Unit Cabinet", brand: "Pepperfry", price: 11999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/tv-entertainment-unit/h/i/b/25-120-particle-board-18-ak-laura-wnt-wt-anikaa-112-43-walnut-original-imahdyfmwy8cv5h2.jpeg?q=70" },
  { id: 12, name: "Wardrobe (2 Door)", brand: "Godrej", price: 15999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/wardrobe-closet/i/c/w/-original-imahgmmznbjghs8j.jpeg?q=70" },
  { id: 13, name: "Wardrobe (3 Door)", brand: "Godrej", price: 20999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/wardrobe-closet/j/e/x/no-45-112-5-particle-board-92-5-sm-3d-wb-avant-ltw-beige-sivom-original-imagyxnyc57aq2y9.jpeg?q=70" },
  { id: 14, name: "Shoe Rack", brand: "HomeTown", price: 4999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shoe-rack/j/f/s/14-50-14-6-msr4dm-kruger-cream-maroon-147-original-imahghcakkvbzxzg.jpeg?q=70" },
  { id: 15, name: "Coffee Table", brand: "IKEA", price: 3999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/coffee-table/o/9/a/-original-imah9x3bteud3xjg.jpeg?q=70" },

  { id: 16, name: "Bedside Table", brand: "Wakefit", price: 3499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/side-table/w/i/p/30-rosewood-sheesham-43-18-ds-st-217-end-table-dev-signature-56-original-imahgf94zwnkzudr.jpeg?q=70" },
  { id: 17, name: "Recliner Chair", brand: "Urban Ladder", price: 19999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/recliner/b/y/p/-original-imahggeve3jjnaj5.jpeg?q=70" },
  { id: 18, name: "Rocking Chair", brand: "Pepperfry", price: 14999, image: "https://rukminim2.flixcart.com/image/612/612/kn97te80/rocking-chair/t/q/i/1-seater-mango-wood-scfur-944-brown-artesia-brown-original-imagfz6fuxjyzk4g.jpeg?q=70" },
  { id: 19, name: "Plastic Chair (Set of 2)", brand: "Nilkamal", price: 2999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/outdoor-chair/a/g/z/56-2-pvc-polyvinyl-chloride-54-3-plastic-sofa-chair-set-of-2-original-imahj5q6qhnwq2vw.jpeg?q=70" },
  { id: 20, name: "Bean Bag", brand: "HomeTown", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bean-bag/m/g/v/4xl-brown-cushion-bean-bag-giglick-original-imagref8ezxchtcd.jpeg?q=70" },

  { id: 21, name: "Wall Shelf", brand: "IKEA", price: 1999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/rack-shelf/k/j/c/living-room-bedroom-f12272023blk-wudlix-original-imagwh6bpkqytrga.jpeg?q=70" },
  { id: 22, name: "Dressing Table", brand: "Godrej", price: 13999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dressing-table/k/g/g/46-40-rosewood-sheesham-137-vf-121-hny-brown-woodefly-183-honey-original-imah6wunppq4crkr.jpeg?q=70" },
  { id: 23, name: "Chest of Drawers", brand: "Pepperfry", price: 10999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cabinet-drawer/9/x/f/41-particle-board-45-13-2-drawer-side-table-shreebalaji-sawcut-original-imah5e2f8shtfudf.jpeg?q=70" },
  { id: 24, name: "Foldable Table", brand: "Nilkamal", price: 2499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/office-study-table/u/f/a/60-5-plywood-engineered-wood-browntable-wow-craft-72-brown-original-imahh572fyffd3am.jpeg?q=70" },
  { id: 25, name: "Bar Stool", brand: "IKEA", price: 5999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bar-stool-chair/f/p/e/1-black-carbon-steel-38-7-black-barstool-neo-chair-black-56-original-imahccf5dhbwvcn2.jpeg?q=70" },

  { id: 26, name: "TV Stand", brand: "Urban Ladder", price: 9999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/tv-entertainment-unit/b/w/9/-original-imagtjkhtf4a6dgt.jpeg?q=70" },
  { id: 27, name: "Kids Study Chair", brand: "HomeTown", price: 3499, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kid-seating/r/5/s/32-blue-39-plywood-2-kid-s-beautiful-comfortable-foldable-table-original-imaheh2e2mzrqhvz.jpeg?q=70" },
  { id: 28, name: "Outdoor Chair", brand: "Nilkamal", price: 3999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/outdoor-chair/j/v/j/56-6-pp-polypropylene-38-2-45-salsa-green-furniture-yard-84-original-imahfcd5sew9pzdz.jpeg?q=70" },
  { id: 29, name: "Console Table", brand: "Pepperfry", price: 8999, image: "https://rukminim2.flixcart.com/image/612/612/xif0q/side-table/e/d/a/35-stainless-steel-100-33-kl-2205g-console-table-the-attic-80-original-imah2x7pxdf6zqbm.jpeg?q=70" },
  { id: 30, name: "Storage Bench", brand: "Wakefit", price: 7499, image: "https://rukminim2.flixcart.com/image/612/612/kura1e80/stool/b/o/4/13-13-1-0-5-foldable-stool-21-50-kashtabhanjan-enterprise-13-original-imag7swdv5zhbasu.jpeg?q=70" }
];

useEffect(()=>{
  const unsubscribe = onSnapshot(collection(db,"products"),(snapshot)=>{
    const data = snapshot.docs.map(doc=>({
      id:doc.id,
      ...doc.data()
    }))
    const filtered = data.filter(item=>item.category==="furniture");
    setFirebaseData(filtered)
  })
  return () => unsubscribe()
},[])

const all = [
  ...furniture,
  ...firebaseData
]
    return(
        <>
        <center>
  <h2 className="moblie-title">Furniture</h2>
</center>

<div className="mobile-grid">
  {all.map((item) => (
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
export default Furniture;