import { useReducer, useEffect } from "react";
import { cartReducer, initialState } from "../reducers/cartReducer";
import { calcTotal } from "../reducers/calcTotal";

export function Cart() {
  const [state, dispatch] = useReducer(
    cartReducer,
    null,
    () => {
      const saved = localStorage.getItem("CART_STATE");
      return saved ? JSON.parse(saved) : initialState;
    }
  );

  useEffect(() => {
    localStorage.setItem("CART_STATE", JSON.stringify(state));
  }, [state]);

  const total = calcTotal(state.cart);

  return (
    <div>
      <h2>Кошик</h2>

      {state.cart.map(item => (
        <div key={item.id}>
          <strong>{item.title}</strong> — {item.price} грн × {item.quantity}

          <button onClick={() => dispatch({ type: "INC", id: item.id })}>
            +
          </button>

          <button
            onClick={() => dispatch({ type: "DEC", id: item.id })}
            disabled={item.quantity === 1}
          >
            –
          </button>
        </div>
      ))}

      <p>Сума: {total} грн</p>

      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
        Очистити кошик
      </button>
    </div>
  );
}
