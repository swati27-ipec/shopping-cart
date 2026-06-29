import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

function ListingPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const response = await fetch(
      "https://dummyjson.com/products?limit=194"
    );

    const data = await response.json();

    setProducts(data.products);
  }

      return (
  <>
    <Navbar />

    <h1 style={{ textAlign: "center", marginTop: "20px" }}>
      Product Listing Page
    </h1>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
        marginTop: "20px",
      }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </>
);
}
export default ListingPage;