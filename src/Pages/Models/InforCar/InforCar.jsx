import "./InforCar.scss";
import img from "../../../../public/assets/images/urus/ezgif.com-webp-to-png (4).png";

export default function InforCar() {
  return (
    <div className="infor-car">
      <div className="car-intro">
        <div className="car-intro-left">
        <img src={img} alt="Car Logo" />
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde autem
          corporis dolor ex nesciunt, provident commodi non pariatur nihil hic
          nulla minus tempore exercitationem cumque sed perferendis ea? Fuga,
          consequuntur!
        </p>
        </div>
        <div className="car-intro-right">
            <img src="../../../../public/assets/images/urus/ezgif.com-webp-to-png.png" alt="Car Intro" />
        </div>
      </div>
    </div>
  );
}
