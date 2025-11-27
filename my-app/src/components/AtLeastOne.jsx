import PropTypes from "prop-types";

function nonEmptyArray(props, propName, componentName) {
  const value = props[propName];

  if (!Array.isArray(value))
    return new Error(`${propName} у ${componentName} має бути масивом`);

  if (value.length === 0)
    return new Error(`${propName} у ${componentName} не може бути порожнім`);

  return null;
}

export function AtLeastOne({ items }) {
  return <div>{items.join(", ")}</div>;
}

AtLeastOne.propTypes = {
  items: nonEmptyArray
};
