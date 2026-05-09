import React, { useEffect, useState } from "react";
import { db } from "../confing/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, } from "firebase/firestore";

import "../css/Products.css";

function Products() {
  const [product, setProduct] = useState({
    productName: "",
    productId: "",
    price: "",
    image: "",
    createdAt: "",
    category: "",
  });

  const [productList, setProductList] = useState([]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value, });
  };

  const handleSubmit = async () => {

    if (
      !product.productName ||
      !product.productId ||
      !product.price ||
      !product.image ||
      !product.createdAt ||
      !product.category
    ) {
      alert("Please Fill All Fields");
      return;
    }


    if (product.price <= 0) {
      alert("Price must be greater than 0");
      return;
    }

    try {
      await addDoc(collection(db, "products"), product);

      alert("Product Added Successfully");

      setProduct({
        productName: "",
        productId: "",
        price: "",
        image: "",
        createdAt: "",
        category: "",
      });

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    const data = await getDocs(collection(db, "products"));

    const list = data.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));

    setProductList(list);
  };

  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));

    alert("Card Successfully Deleted");

    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <h1>Add Product</h1>
      <div className="form-box">

        <input type="text" placeholder="Product Name" name="productName" value={product.productName} onChange={handleChange} required />

        <input type="number" placeholder="Product ID" name="productId" value={product.productId} onChange={handleChange} required />

        <input type="number" placeholder="Price" name="price" value={product.price} onChange={handleChange} required />

        <input type="text" placeholder="Image URL" name="image" value={product.image} onChange={handleChange} required />

        <input type="datetime-local" name="createdAt" value={product.createdAt} onChange={handleChange} required />

        <select name="category" value={product.category} onChange={handleChange} requiredf>
          <option value="">Select Category</option>
          <option value="mobile">Mobile</option>
          <option value="tv">TV</option>
          <option value="toys">Toys</option>
          <option value="electronics">Electronics</option>
          <option value="grocery">Grocery</option>
          <option value="furniture">Furniture</option>
          <option value="fashion">Fashion</option>
        </select>

        <button onClick={handleSubmit}>
          Add Product
        </button>
      </div>

      <div className="product-grid">

        {productList.map((item) => (
          <div className="product-card" key={item.id}>

            <img src={item.image} alt="product" />

            <h3>{item.productName}</h3>

            <p>ID: {item.productId}</p>

            <p>₹{item.price}</p>

            <span className="category-tag">
              {item.category}
            </span>

            <p className="date">
              {item.createdAt}
            </p>

            <button
              className="delete-btn"
              onClick={() => deleteProduct(item.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>
    </>
  );
}

export default Products;