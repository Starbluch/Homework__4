export function calcTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
