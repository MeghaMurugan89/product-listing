export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} width="100%" />
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Rating: ⭐ {product.rating}</p>
    </div>
  );
}
