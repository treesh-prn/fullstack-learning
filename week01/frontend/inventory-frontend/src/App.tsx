import { useEffect, useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5265/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        return response.json();
      })
      .then((data: Product[]) => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setIsLoading(false);
      });
  }, []);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Inventory Products</h1>
        <p>Products loaded from ASP.NET Core Web API</p>
      </header>

      {isLoading && <p>Loading products...</p>}

      {errorMessage && <p>{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <section className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              stock={product.stock}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default App;