import "./ProductDetail.scss";
import { useParams } from "react-router-dom";
import { USDollar } from "../../../../../utils/convert";
import useFetch from "../../../../../Hooks/useFetch";
import  { Context } from "../../../../../utils/AppContext";
import { useContext, useState } from "react";
// import swal from "sweetalert";



export default function ProductDetail() {
  const { id } = useParams();
  const [quantity] = useState(1)
  const { handleAddProducts } = useContext(Context);
  const productInformation = useFetch(
    `/api/products?populate=*&[filters][id]=${id}`
  );
  const data = productInformation?.[0]?.attributes;

  // const alertAdd=()=>swal({
  //   title: "Added success",
  //   text:  `You added ${data.Name} to your cart`,
  //   icon: "success",
  //   timer:2000,
  //   buttons:false,
  // });
  return (
    <div className="ProductDetail">
      <div className="product-img">
        <img
          src={import.meta.env.VITE_URL + data?.Image?.data.attributes?.url}
        ></img>
      </div>
      <div className="product-detail-right">
        <h4>{data?.Name}</h4>
        <p>{USDollar.format(data?.Price)}</p>
        <div className="product-color">
          <span>Color</span>
          <div className="color"></div>
        </div>
        <div className="cart-btn">
          <button
            className="cart-btn-child1"
            onClick={() => {handleAddProducts(productInformation?.[0], quantity)
  }
            }
          >
            Add to cart
            <span></span>
          </button>
          <button className="cart-btn-child2">
            Add to wishlist
            <span></span>
          </button>
        </div>
        <p>
          <strong>Description : </strong>
          {data?.Description}
        </p>
      </div>
    </div>
  );
}
