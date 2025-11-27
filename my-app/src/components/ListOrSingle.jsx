import PropTypes from "prop-types";

export function ListOrSingle({ data }) {
  return (
    <div>
      {Array.isArray(data)
        ? data.map((d, i) => <p key={i}>{d}</p>)
        : <p>{data.value}</p>
      }
    </div>
  );
}

ListOrSingle.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.shape({ value: PropTypes.string.isRequired })
  ]).isRequired
};
