"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const products = [
    { id: 1, name: "Keyboard", category: "Accessories", price: 1200, stock: 10, isActive: true },
    { id: 2, name: "Mouse", category: "Accessories", price: 800, stock: 15, isActive: true },
    { id: 3, name: "Monitor", category: "Electronics", price: 15000, stock: 5, isActive: true },
];
function getStockStatus(product) {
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
//# sourceMappingURL=product.js.map