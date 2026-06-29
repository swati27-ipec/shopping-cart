import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function ProductDetails() {

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  async function fetchProduct() {
    const response = await fetch(
      `https://dummyjson.com/products/${id}`
    );

    const data = await response.json();

    setProduct(data);
  }

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          display: "flex",
          gap: "30px",
          padding: "30px",
          alignItems: "center",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          width="350"
        />

        <div>
          <h1>{product.title}</h1>

          <h3 style={{ color: "green" }}>
            ₹{product.price}
          </h3>

          <p>
            <strong>Brand:</strong> {product.brand}
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <p>
            <strong>Rating:</strong> ⭐ {product.rating}
          </p>

          <p>
            <strong>Discount:</strong> {product.discountPercentage}%
          </p>

          <p>{product.description}</p>

          <button
            style={{
               marginTop: "20px",
               padding: "10px 20px",
               cursor: "pointer",
             }}
            onClick={() => {
               addToCart(product);
               navigate("/cart");
             }}
          >
             Add To Cart
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;