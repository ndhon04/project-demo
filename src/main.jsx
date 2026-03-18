import React from "react";
import "./main.scss";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import 'react-slideshow-image/dist/styles.css'
import "bootstrap/dist/css/bootstrap.css";
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home.jsx";
import Stores from "./Pages/Stores/Stores";
import CategoryProducts from "./Pages/Stores/CatogoryProducts/CategoryProducts";
import ProductDetail from "./Pages/Stores/CatogoryProducts/Products/ProductDetail/ProductDetail";
import ViewCart from "./Components/Cart/viewCart/ViewCart";
import AppContext from "./utils/AppContext";
import About from "./Pages/About/About";
import Models from "./Pages/Models/Models";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppContext>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />}></Route>
            <Route path="/home/" element={<Home />}></Route>
            <Route path="/stores/" element={<Stores />}></Route>
            <Route
              path="/categories/:id"
              element={<CategoryProducts />}
            ></Route>
            <Route
              path="/categories/products/:id"
              element={<ProductDetail />}
            ></Route>
            <Route path="/cart/" element={<ViewCart />}></Route>
            <Route path="/about/" element={<About />}></Route> 
            <Route path="/models/" element={<Models />}></Route>
          </Route>
          <Route  path="/*" element={<h1>Error page</h1>}></Route>
        </Routes>
      </AppContext>
    </BrowserRouter>
  </React.StrictMode>
);
