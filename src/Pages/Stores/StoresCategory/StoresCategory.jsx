import { Link} from "react-router-dom";
import "./StoresCategory.scss";
import PropTypes from "prop-types";

StoresCategory.propTypes = {
    categories: PropTypes.array,
};

StoresCategory.defaultProps = {
  setShowSearch: [],
};

export default function StoresCategory({ categories }) {
  return (
    <div className="stores-category">
      <div className="category-left">
        <div className="collection">
          <h2>Toy model and accessories collection</h2>
          <p>
            The iconic characteristics of super sports cars are reflected in
            this super collection of toy and touring models, marked by a casual
            style and modern taste.
          </p>
        </div>
        <div className="categories">
          <ul>
              {categories?.map((Value) => {
                return (
                <li key={Value.id}><Link to={`/categories/${Value.id}`}>{Value.attributes.Name}</Link></li>);
              })}
          </ul>
        </div>
      </div>
      <div className="category-right">
        <img src={"../../../../public/assets/images/BackgroundCategoryRight.png"} alt="BackgroundRight" />
      </div>
    </div>
  );
}
