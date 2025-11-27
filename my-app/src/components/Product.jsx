import PropTypes from "prop-types";

function positivePrice(props, propName, componentName) {
  const value = props[propName];

  if (typeof value !== "number")
    return new Error(`${propName} має бути числом`);

  if (value <= 0)
    return new Error(`${propName} має бути > 0`);

  return null;
}

export function Product({ product }) {
  return (
    <div>
      <strong>{product.title}</strong> — {product.price} грн
    </div>
  );
}

Product.propTypes = {
  product: PropTypes.shape({
    title: PropTypes.string.isRequired,
    price: positivePrice
  }).isRequired
};
