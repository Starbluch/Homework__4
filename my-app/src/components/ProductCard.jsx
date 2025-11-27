export function ProductCard({ product, onAdd }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <strong>{product.title}</strong> — {product.price} грн
      <button onClick={() => onAdd(product)}>Додати</button>
    </div>
  );
}
