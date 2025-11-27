import { Cart } from "./components/Cart";
import { ProductCard } from "./components/ProductCard";

export default function App() {
  const sampleProducts = [
    { id: 1, title: "Молоко", price: 30, quantity: 1 },
    { id: 2, title: "Хліб", price: 25, quantity: 1 },
  ];

  return (
    <div>
      <h1>Магазин</h1>

      {sampleProducts.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          onAdd={() =>
            console.log("Додай логіку dispatch у Cart.jsx якщо хочеш")
          }
        />
      ))}

      <Cart />
    </div>
  );
}
