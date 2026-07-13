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
  const products: Product[] = [
    {
      id: 1,
      name: "Keyboard",
      category: "Accessories",
      price: 850,
      stock: 12
    },
    {
      id: 2,
      name: "Mouse",
      category: "Accessories",
      price: 450,
      stock: 3
    },
    {
      id: 3,
      name: "Monitor",
      category: "Electronics",
      price: 6500,
      stock: 0
    }
  ];

  return (
    <main className="container">
      <header className="page-header">
        <h1>Inventory Products</h1>
        <p>React + TypeScript Product Cards</p>
      </header>

      <section className="product-grid">
        {products.map((product) =>(
          <ProductCard
            key={product.id}
            name={product.name}
            category={product.category}
            price={product.price}
            stock={product.stock}
          />
        ))}
      </section>
    </main>
  );
}

export default App;