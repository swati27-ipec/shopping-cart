import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
   const navigate = useNavigate(); 
   
  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        width="180"
        height="180"
      />

      <h3>{product.title}</h3>

      <p><strong>Brand:</strong> {product.brand}</p>

      <p style={{ color: "green", fontWeight: "bold" }}>
  ₹{product.price}
</p> 

      <p><strong>Rating:</strong> ⭐ {product.rating}</p>

      <p><strong>Discount:</strong> {product.discountPercentage}%</p>

      <button onClick={() => navigate(`/product/${product.id}`)}>
  View Details
</button>
    </div>
  );
}

export default ProductCard;