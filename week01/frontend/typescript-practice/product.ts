interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  isActive: boolean;
}

const products: Product[] = [
  { id: 1, name: "Keyboard", category: "Accessories", price: 1200, stock: 10, isActive: true },
  { id: 2, name: "Mouse", category: "Accessories", price: 800, stock: 15, isActive: true },
  { id: 3, name: "Monitor", category: "Electronics", price: 15000, stock: 5, isActive: true },
];

function getStockStatus(product: Product): string {
    if (product.stock === 0) {
        return "Out of stock";
    }
    if (product.stock <= 5) {
        return "Low stock";
    }
    return "In stock";
}

products.forEach(product => {
    console.log(`${product.name}: ${getStockStatus(product)}`);
});