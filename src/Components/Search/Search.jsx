import "./Search.scss";
import { IoMdClose } from "react-icons/io";
import PropTypes from "prop-types";
import { useState } from "react";
import useFetch from "../../Hooks/useFetch";
import { useNavigate } from "react-router-dom";

Search.propTypes = {
  setShowSearch: PropTypes.func.isRequired,
};
Search.defaultProps = {
  setShowSearch: () => {},
};

export default function Search({ setShowSearch }) {
  const [search, setSearch] = useState('');
  const navigate=useNavigate()

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  let data = useFetch(
    `/api/products?populate=*&filters[Name][$contains]=${search}`
  );

  if (search.length <= 0) {
    data = null;
  }

  return (
    <div className="search">
      <div className="btn-cl">
        <h4 onClick={() => setShowSearch(false)}>Close search</h4>
        <IoMdClose onClick={() => setShowSearch(false)} />
      </div>
      <h2>Lamborghini</h2>
      <h1>Search in the website</h1>
      <input
        type="text"
        placeholder="Search for products"
        onChange={handleSearch}
        value={search}
      />
      <div className="list-search-products">
        {data?.map((item) => {
          return (
            <div className="search-products" key={item.id} onClick={()=>{
              navigate(`/categories/products/${item.id}`);
              setShowSearch(false)
            }}>
              <div className="img-search-product">
                <img
                  src={
                    import.meta.env.VITE_URL +
                    item.attributes?.Image?.data?.attributes?.url
                  }
                  alt="Image Product"
                />
              </div>
              <div className="content-search-product">
                <h5>{item.attributes.Name}</h5>
                <p>{item.attributes.Description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
