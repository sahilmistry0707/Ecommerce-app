import React, { useEffect } from "react";
import moblie from "../assets/moblie.jpg";
import chair from "../assets/chair.jpg";
import Beds from "../assets/Beds.jpg";
import "../css/Home.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
 

function Home(){
  const navigate = useNavigate()
  const { addToCart } = useCart();

    const categories = [
    { id: 1, name: "TVs&Appliances",path:"/Tv",image:"https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e90944802d996756.jpg?q=100"},
    { id: 2, name: "Mobiles",path:"/Moblies", image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100" },
    { id: 3, name: "Fashion",path:"/Fashion",image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ff559cb9d803d424.png?q=100" },
    { id: 4, name: "Electronics",path:"/Electronics", image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/af646c36d74c4be9.png?q=100" },
    { id: 5, name: "Furniture", path:"/Furniture",image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/1788f177649e6991.png?q=100" },
    { id: 6, name: "Grocery", path:"/Grocery", image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e730a834ad950bae.png?q=100" },
    { id: 7, name: "Toys", path:"/Toys",image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/b3020c99672953b9.png?q=100" },

  ];
  const products = [
  {
    id: 101,
    name: "12 Pieces Stainless Steel Cutlery Set",
    image: "https://m.media-amazon.com/images/I/61WOqq7ydZL._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 574,
    mrp: 1199,
    off: 52
  },
  {
    id: 102,
    name: "SHINETOY ENTERTAIN Kids Multifunctional Learning Toy",
    image: "https://m.media-amazon.com/images/I/61XvbaE+T1L._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 501,
    mrp: 1499,
    off: 67
  },
  {
    id: 103,
    name: "Little's Rainbow Stacking Cubes Activity Toy",
    image: "https://m.media-amazon.com/images/I/71dr5iVUoZL._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 154,
    mrp: 175,
    off: 12
  },
  {
    id: 104,
    name: "True Elements Whole Oatmeal 1kg",
    image: "https://m.media-amazon.com/images/I/71M1RAlZFjL._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 513,
    mrp: 695,
    off: 26
  },
  {
    id: 105,
    name: "Foodstrong Oats & Millets Double Choco Pancake Mix",
    image:"https://m.media-amazon.com/images/I/71nqAJd7RiL._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 130,
    mrp: 250,
    off: 48
  },
  {
    id: 106,
    name: "SITRA Foldable Storage Organizer",
    image: "https://m.media-amazon.com/images/I/71aiymEu+gL._SX160_QL100_AC_SCLZZZZZZZ_.jpg",
    price: 849,
    mrp: 1499,
    off: 43
  },
  {
    id: 107,
    name: "Milton Thermosteel Water Bottle 1L",
    image:"https://m.media-amazon.com/images/I/61u9eMxFd0L._AC_UL320_.jpg",
    price: 699,
    mrp: 1199,
    off: 41
  },
  {
    id: 108,
    name: "Prestige Electric Kettle 1.5L",
    image: "https://m.media-amazon.com/images/I/71vHpGnWEdL._AC_UY218_.jpg",
    price: 899,
    mrp: 1699,
    off: 47
  },
  {
    id: 109,
    name: "Philips Dry Iron 1000W",
    image: "https://m.media-amazon.com/images/I/41u5CT1Kb8L._AC_UY218_.jpg",
    price: 1099,
    mrp: 1999,
    off: 45
  },
  {
    id: 110,
    name: "Noise Smartwatch with Heart Rate Monitor",
    image: "https://m.media-amazon.com/images/I/519dQHKD6YL._AC_UL320_.jpg",
    price: 1799,
    mrp: 3999,
    off: 55
  }
];


  return(
    <>
        <div className="home">
  {categories.map((cat) => (
    <div
      className="cat"
      key={cat.id}
      onClick={() => {
  if (cat.name === "TVs&Appliances"){
    navigate("/Tv")
  } else if(cat.name === "Mobiles"){
    navigate("/Moblies")
  }else if(cat.name === "Grocery"){
    navigate("/Grocery")
  }else if(cat.name === "Toys"){
    navigate("/Toys")
  }else if(cat.name == "Furniture"){
    navigate("/Furniture")
  }else if(cat.name == "Electronics"){
    navigate("/Electronics")
  }else if(cat.name == "Fashion"){
    navigate("/Fashion")
  }
    
}
}

      style={{ cursor: "pointer" }}
    >
      <img src={cat.image} alt={cat.name} />
      <span>{cat.name}</span>
    </div>
  ))}
</div>
    <br/>
    <div id="carouselExampleInterval" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active" data-bs-interval="10000">
      <img src={moblie} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src={chair} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={Beds} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
   <br/>
 
   <div className="product-slider">
  <button className="nav-btn left">‹</button>

  <div className="product-track">
    {products.map((item) => (
      <div className="product-card" key={item.id}>
        
        <img src={item.image} alt={item.title} />

        <p className="title">{item.name}</p>

        <div className="offer">
          <span className="off">{item.off}% off</span>
          <span className="deal">Limited time deal</span>
          
        </div>

        <div className="price">
          ₹{item.price}
          <span>₹{item.mrp}</span>
          <button
          onClick={(()=>{
            addToCart(item)
          })}
          >Add to cart </button>
        </div>
      </div>
    ))}
  </div>

  <button className="nav-btn right">›</button>
</div>

    </>
  )
}

export default Home;