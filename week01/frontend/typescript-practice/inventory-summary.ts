interface InventoryProduct {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const inventoryProducts: InventoryProduct[] = [
  { id: 1, name: "Keyboard", price: 1200, stock: 10 },
  { id: 2, name: "Mouse", price: 800, stock: 15 },
  { id: 3, name: "Monitor", price: 15000, stock: 5 },
];

function calculateTotalInventoryValue(product: InventoryProduct): number {
    return product.price * product.stock;
}

let totalInventoryValue = 0;

inventoryProducts.forEach(product => {
    const value = calculateTotalInventoryValue(product);
    totalInventoryValue += value;
    console.log(`${product.name}: Total Value = ₱${value}`);
});

console.log(`Total Inventory Value: ₱${totalInventoryValue}`);