import "./CartItems.scss";
import { TfiClose } from "react-icons/tfi";
import PropTypes from "prop-types";
import { AiOutlineDelete } from "react-icons/ai";
import { IoIosRemoveCircle, IoMdAddCircle } from "react-icons/io";
import { USDollar } from "../../utils/convert.js";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../../utils/AppContext";
import { insertDataToApi } from "../../utils/Api";
// import { loadStripe } from "@stripe/stripe-js";

CartItems.propTypes = {
  setShowCart: PropTypes.func.isRequired,
};
CartItems.defaultProps = {
  setShowCart: () => {},
};

export default function CartItems({ setShowCart }) {
  const {
    cartGrandTotal,
    cartItems,
    handleRemoveProducts,
    handleUpdateProducts,
  } = useContext(Context);

  // const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

  const handlePayment = async () => {
    try {
      const res = await insertDataToApi(`/api/orders`, {
        products: cartItems
      });
      console.log(res)
      // const stripe = await stripePromise; 
      // await stripe.redirectToCheckout({
      //   sessionId: res?.stripeSession?.id,
      // });
    } catch (err) {
      console.error();
    }
  };

  return (
    <div className="container-cart">
      <div className="box-cart" onClick={() => setShowCart(false)}></div>
      <div className="cart-items">
        <TfiClose onClick={() => setShowCart(false)} />
        <h4> Cart items</h4>
        {cartItems.length <= 0 && (
          <div className="noti">
            <p>You have no items in your shopping cart.</p>
          </div>
        )}
        <div className="container-item">
          {cartItems?.map((item) => {
            return (
              <div className="box-item" key={item.id}>
                <img
                  src={
                    import.meta.env.VITE_URL +
                    item.attributes?.Image?.data?.attributes?.url
                  }
                  alt="Image Item"
                />
                <div className="product-content">
                  <h6>{item.attributes.Name}</h6>
                  <span>
                    {USDollar.format(
                      item.attributes.Price * item.attributes.quantity
                    )}
                  </span>
                  <div className="add-reduce-delete">
                    <div className="add-reduce">
                      <IoIosRemoveCircle
                        onClick={() => handleUpdateProducts("desc", item)}
                      />
                      <p>{item.attributes.quantity}</p>
                      <IoMdAddCircle
                        onClick={() => handleUpdateProducts("inc", item)}
                      />
                    </div>
                    <AiOutlineDelete
                      className="delete"
                      onClick={() => handleRemoveProducts(item)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="box-btn-cart">
          <span>Grand Total {USDollar.format(cartGrandTotal)}</span>
          <Link className="checkout" onClick={handlePayment}>
            proceed to checkout
            <span className="after-checkout"></span>
          </Link>
          <Link
            to="/cart"
            className="btn-view-cart"
            onClick={() => setShowCart(false)}
          >
            view cart
          </Link>
        </div>
      </div>
    </div>
  );
}
1;
