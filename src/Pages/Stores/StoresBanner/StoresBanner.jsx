import "./Stores.scss";
import { SlArrowDown } from "react-icons/sl";
import { PiHexagonThin } from "react-icons/pi";
// import BannerBackground from "../../../../public/assets/images/BackgroundStoresBanner.jpg";

export default function StoresBanner() {
  const handleScrollY=()=>{
    window.scrollTo(0,650)
  }
  return (
    <div className="stores">
      <div className="stores-banner">
        {/* <img alt="Stores background" src={BannerBackground}></img> */}
        <div className="banner-title">
          <h4 className="animate__animated animate__backInDown">Lamborghini</h4>
          <h1 className="animate__animated animate__fadeInLeft">Stores</h1>
          <div className="animate__animated animate__zoomIn btn-dropDown" onClick={()=>handleScrollY()}>
            <PiHexagonThin className="btn-icon1" />
            <SlArrowDown className="btn-icon2" />
          </div>
        </div>
      </div>
    </div>
  );
}
