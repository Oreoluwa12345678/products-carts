import { useEffect, useState } from "react";
import "./Home.css";
import { MdDeleteOutline } from "react-icons/md";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");

  const initialProd = [
    {
      id: 1,
      name: "Iphone 13",
      image:
        "https://images.pexels.com/photos/31318368/pexels-photo-31318368.jpeg",
      price: 700000,
      stock: 20,
    },
    {
      id: 2,
      name: "Iphone 15",
      image:
        "https://images.pexels.com/photos/11764726/pexels-photo-11764726.jpeg",
      price: 1200000,
      stock: 60,
    },
    {
      id: 3,
      name: "Iphone 15",
      image:
        "https://images.pexels.com/photos/11764726/pexels-photo-11764726.jpeg",
      price: 1200000,
      stock: 60,
    },
    {
      id: 4,
      name: "Iphone 15",
      image:
        "https://images.pexels.com/photos/11764726/pexels-photo-11764726.jpeg",
      price: 1200000,
      stock: 60,
    },
  ];

  const [product, setProduct] = useState(() => {
    const savedProd = localStorage.getItem("product");
    return savedProd ? JSON.parse(savedProd) : initialProd;
  });
  console.log("prod: ", product);
  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(product));
  }, [product]);

  const obj = {
    name,
    price,
    stock,
    image,
  };
  const submitForm = (e) => {
    e.preventDefault();
    setName("");
    setPrice("");
    setStock("");
    // product.push({ ...obj, id: product.length + 1 });
    setProduct((prev) => [...prev, { ...obj, id: prev.length + 1 }]);
    console.log(obj);
  };

  // const storedProducts = JSON.parse(localStorage.getItem("product"));
  // console.log(storedProducts);

  const deleteItem = (id) => {
    let filtered = product.filter((listItem) => listItem.id !== id);
    setProduct(filtered);
  };

  return (
    <div className="home">
      <form className="product" onSubmit={submitForm}>
        <div>
          <label>Product Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div>
          <label>Product Image</label>
          <input
            type="file"
            onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
          />
        </div>
        <div>
          <label>Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
      <hr />
      <div className="card-grid">
        {product.map((item) => (
          <div className="card" key={item.id}>
            <MdDeleteOutline
              className="delete"
              size={"30px"}
              onClick={() => deleteItem(item.id)}
            />
            <img src={item.image} alt="" />
            <p> Name: {item.name}</p>
            <p> Price: ${item.price}</p>
            <p> Stock: {item.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
