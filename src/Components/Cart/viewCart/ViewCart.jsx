import "./ViewCart.scss";
import { IoIosRemoveCircle, IoMdAddCircle } from "react-icons/io";
import { AiOutlineDelete } from "react-icons/ai";
import { ImStarEmpty } from "react-icons/im";
import { USDollar } from "../../../utils/convert";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../../../utils/AppContext";



export default function ViewCart() {
  const { cartGrandTotal, cartItems ,handleRemoveProducts,handleUpdateProducts} = useContext(Context);
  console.log(cartItems.data)
  return (
    <div className="view-cart">
      <h1>Cart</h1>
      <div className="cart-body">
        <div className="item-product">
         {
          cartItems.map((item)=>{
            return  <div className="list-item-products" style={{height:"24vh"}} key={item.id}>
              <div className="in-item">
            <div className="img-product">
              <img src={import.meta.env.VITE_URL + item.attributes?.Image?.data?.attributes?.url} alt="Item Product" width={50} />
            </div>
            <div className="product-name">
              <h6>{item.attributes.Name}</h6>
            </div>
            <div className="quantity">
              <IoIosRemoveCircle onClick={()=>handleUpdateProducts('desc',item)} />
              <p>{item.attributes.quantity}</p>
              <IoMdAddCircle  onClick={()=>handleUpdateProducts('inc',item)} />
            </div>
            <div className="wishlist-delete">
              <ImStarEmpty />
              <AiOutlineDelete className="delete" onClick={()=>{handleRemoveProducts(item)}} />
            </div>
          </div>
          <div className="money">
            <span>Price {USDollar.format(item.attributes.Price)}</span>
            <span>Subtotal {USDollar.format(item.attributes.Price *item.attributes.quantity)}</span>
          </div>

            </div>
          })
         }
          
        </div>
        <div className="summary">
          <h3>Summary</h3>
          <div className="subtotal">
            <span>Subtotal</span>
            <span>{USDollar.format(cartGrandTotal)}</span>
          </div>
          <div className="shipping">
            <span>Shipping( incl. tax )</span>
            <span>Not calculated yet</span>
          </div>
          <div className="tax">
            <span>Tax</span> <span>{USDollar.format(0)}</span>
          </div>
          <div className="order-total">
            <h5>Oder total</h5>
            <span>{USDollar.format(cartGrandTotal)}</span>
          </div>
          <div className="bay">
            <Link>
              Proceed to checkout
              <span></span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
