type ProductCardProps = {
    name: string;
    category: string;
    price: number;
    stock: number;
};

function ProductCard({ name, category, price, stock }: ProductCardProps) {
    let status = "In Stock";
    if (stock === 0) {
        status = "Out of Stock";
    }
    else if (stock <= 5) {
        status = "Low Stock";
    }

    return(
        <div className="product-card">
            <h2>{name}</h2>
            <p>Category: {category}</p>
            <p>Price: ₱{price.toFixed(2)}</p>
            <p>Stock: {stock} units</p>
            <strong>Status: {status}</strong>
        </div>
    );
}

export default ProductCard;