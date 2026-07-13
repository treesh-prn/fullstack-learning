const products = [
  {
    name: "Keyboard",
    category: "Accessories",
    price: 850,
    stock: 12
  },
  {
    name: "Mouse",
    category: "Accessories",
    price: 450,
    stock: 3
  },
  {
    name: "Monitor",
    category: "Electronics",
    price: 6500,
    stock: 0
  },
  {
    name: "USB-C Cable",
    category: "Accessories",
    price: 250,
    stock: 20
  }
];

function getStockStatus(stock) {
  if (stock === 0) {
    return {
      label: "Out of Stock",
      className: "out-of-stock"
    };
  }

  if (stock <= 5) {
    return {
      label: "Low Stock",
      className: "low-stock"
    };
  }

  return {
    label: "In Stock",
    className: "in-stock"
  };
}

function displayProducts() {
  const productList = document.getElementById("productList");

  products.forEach(function (product) {
    const status = getStockStatus(product.stock);

    const productCard = document.createElement("div");
    productCard.className = "product-card";

    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Price:</strong> ₱${product.price}</p>
      <p><strong>Stock:</strong> ${product.stock}</p>
      <span class="status ${status.className}">${status.label}</span>
    `;

    productList.appendChild(productCard);
  });
}

displayProducts();