import PropTypes from "prop-types";

export function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((t, i) => <li key={i}>{t}</li>)}
    </ul>
  );
}

TodoList.propTypes = {
  todos: PropTypes.arrayOf(PropTypes.string).isRequired
};
