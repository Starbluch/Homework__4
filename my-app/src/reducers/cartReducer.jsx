export const initialState = {
  cart: [],
  tax: 0.2,      // 20%
  discount: 0,   // %
  shipping: 50   // грн
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {
        ...state,
        cart: [...state.cart, action.payload]
      };

    case "INC":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case "DEC":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: []
      };

    case "SET_TAX":
      return { ...state, tax: action.value };

    case "SET_DISCOUNT":
      return { ...state, discount: action.value };

    case "SET_SHIPPING":
      return { ...state, shipping: action.value };

    default:
      return state;
  }
}
