import { createContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import {toast } from 'react-toastify';

export const Context = createContext();

AppContext.propTypes = {
  children: PropTypes.node,
};

export default function AppContext({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [itemCount, setItemCount] = useState(0);
  const [cartGrandTotal, setCartGrandTotal] = useState(0);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    let count = 0;
    cartItems.map((item) => {
      count += item.attributes.quantity;
      return count;
    });
    setItemCount(count);

    let total = 0;
    cartItems.map((item) => {
      total += item.attributes.Price * item.attributes.quantity;
      return total;
    });
    setCartGrandTotal(total);
  }, [cartItems]);

  const desc = () => {
    setItemCount((prevState) => {
      if (prevState === 1) {
        return 1;
      }
      return prevState - 1;
    });
  };

  const asc = () => {
    setItemCount((prevState) => {
      return prevState + 1;
    });
  };

  const handleAddProducts = (product, quantity) => {
    let items = [...cartItems];
    let index = items.findIndex((item) => item.id === product.id);
    if (index > -1) {
      items[index].attributes.quantity += quantity;
    } else {
      product.attributes.quantity = quantity;
      items = [...items, product];
    }
    setCartItems(items);

    toast(`You added ${product.attributes.Name} to your cart`); 
  };

  const handleUpdateProducts = (type, product) => {
    let items = [...cartItems];
    let index = items.findIndex((item) => item.id === product.id);

    if (type === "inc") {
      items[index].attributes.quantity += 1;
    } else {
      if (items[index].attributes.quantity <= 1) {
        items[index].attributes.quantity = 2;
      }
      items[index].attributes.quantity -= 1;
    }
    setCartItems(items);

    console.log(items[index].attributes.quantity)
  };

  const handleRemoveProducts = (product) => {
    let items = [...cartItems];
    items = items.filter((item) => item.id !== product.id);
    setCartItems(items);
    toast(`You remove ${product.attributes.Name} from your cart `); 
  };
  return (
    <Context.Provider
      value={{
        asc,desc,
        itemCount,
        setItemCount,
        cartGrandTotal,
        setCartGrandTotal,
        cartItems,
        setCartItems,
        handleAddProducts,
        handleRemoveProducts,
        handleUpdateProducts,
      }}
    >
      {children}
    </Context.Provider>
  );
}
