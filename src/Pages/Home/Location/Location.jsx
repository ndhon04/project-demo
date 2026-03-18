import "./Location.scss"
import { PiHexagonThin } from "react-icons/pi";
import { SlArrowRight } from "react-icons/sl";
import backgroundLocator from "../../../../public/assets/images/backgroundLocator.jpg"
import { Link } from "react-router-dom";

export default function Location(){
    return  <div className="locator">
    <div className="background-locator">
      <img alt="background-locator" src={backgroundLocator}></img>
    </div>
    <div className="content-locator">
      <h2 data-aos="fade-right">dealer locator</h2>
      <h1 data-aos="fade-right">find your country dealer</h1>
      <div className="btn-locator" data-aos="fade-right">
        <Link to="/">
          <PiHexagonThin className="btn-icon1" />
          <SlArrowRight className="btn-icon2" />
        </Link>
      </div>
    </div>
  </div>
}