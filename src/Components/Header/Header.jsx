import "./Header.scss";
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavbarText,
} from "reactstrap";
import logo from "../../../public/assets/images/logo-lamborghini.png";
import { TfiSearch } from "react-icons/tfi";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { IoPersonOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { Context } from "../../utils/AppContext";

import Search from "../Search/Search";
import CartItems from "../Cart/CartItems";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { itemCount } = useContext(Context);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="header">
      <Navbar expand="md">
        <NavbarBrand>
          <img
            alt="logo-header"
            className="animate__animated animate__flipInY animate__infinite "
            src={logo}
            width={50}
            style={{ zIndex: "100", position: "relative" }}
          ></img>
        </NavbarBrand>
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="me-auto" navbar>
            <NavItem>
              <Link to="/home" className="bf">
                Home
              </Link>
            </NavItem>
            <NavItem className="models">
              <Link to="/models" className="bf">
                Models
              </Link>
              <nav className="select-models">
        <Link style={{ marginTop: "2rem" }}>Revuelto</Link>
        <Link>Huracán</Link>
        <Link>Pre-owned</Link>
        <Link>limited series</Link>
        <Link>concept</Link>
        <Link>Urus</Link>
      </nav>
            </NavItem>
            <NavItem>
              <Link to="/stores" className="bf">
                stores
              </Link>
            </NavItem>
            <NavItem>
              <Link to="/about" className="bf">
                about
              </Link>
            </NavItem>
          </Nav>
          <NavbarText>
            <Link onClick={() => setShowSearch(true)}>
              <TfiSearch />
            </Link>
          </NavbarText>
          <NavbarText>
            <Link to="/cart">
              <IoPersonOutline />
            </Link>
          </NavbarText>
          <NavbarText>
            <Link
              onClick={() => {
                setShowCart(true);
              }}
            >
              <PiShoppingCartSimpleLight />
              <span className="num">{itemCount}</span>
            </Link>
          </NavbarText>
        </Collapse>
      </Navbar>
     
      {showCart && <CartItems setShowCart={setShowCart} />}
      {showSearch && <Search setShowSearch={setShowSearch} />}
    </div>
  );
}
