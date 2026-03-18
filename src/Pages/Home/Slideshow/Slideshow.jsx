import "./Slideshow.scss"
import { PiHexagonThin } from "react-icons/pi";
import { SlArrowRight } from "react-icons/sl";
import { Slide } from "react-slideshow-image";


export default function Slideshow(){
    return  <div className="slider-show">
    <Slide autoplay={false}>
      <div className="each-slide-effect">
        <div className="car-revuel">
          <div className="box-content-car">
            <h1 >Revuel to</h1>
            <h2>beyond the concrete</h2>
            <div className="btn-locator">
              <a href="/">
                <PiHexagonThin className="btn-icon1" />
                <SlArrowRight className="btn-icon2" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="each-slide-effect">
        <div className="car-urus">
          <div className="box-content-car">
            <h1>Urus</h1>
            <h2>beyond the concrete</h2>
            <div className="btn-locator">
              <a href="/">
                <PiHexagonThin className="btn-icon1" />
                <SlArrowRight className="btn-icon2" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="each-slide-effect">
        <div className="car-huracan">
          <div className="box-content-car">
            <h1>Huracán</h1>
            <h2>beyond the concrete</h2>
            <div className="btn-locator">
              <a href="/">
                <PiHexagonThin className="btn-icon1" />
                <SlArrowRight className="btn-icon2" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  </div>
}