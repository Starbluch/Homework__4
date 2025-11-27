import PropTypes from "prop-types";

export function UserCard({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Вік: {user.age}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

UserCard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    email: PropTypes.string.isRequired
  }).isRequired
};
