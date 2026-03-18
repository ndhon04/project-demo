import "./NewList.scss";
import imageNewList from "../../../../public/assets/images/imageNewList.png";
import { Link } from "react-router-dom";
import img1 from "../../../../public/assets/images/imgNewlist1.png";
import img2 from "../../../../public/assets/images/imgNewlist2.png";

export default function NewList() {
  return (
    <div className="newList">
      <div className="contain">
        <div className="title-newList">
          <h4>news </h4>
          <h1>lamborghini world</h1>
        </div>
        <div className="img-newList">
          <Link href="/">
            <img alt="image-newList" src={imageNewList}></img>
          </Link>
        </div>
      </div>
      <div className="time">
        <h4>
          <time>20 SEPTEMBER 2023</time>
        </h4>
        <Link>Revuelto</Link>
      </div>
      <div className="more-inf">
        <h3>Anton Corbijn shoots the Lamborghini Revuelto</h3>
        <Link>Read more</Link>
      </div>
      <div className="content-inf">
        <p>
          He’s worked with the greatest names in music and the arts – now Anton
          Corbijn turns the Lamborghini Revuelto into a rock star.{" "}
        </p>
      </div>
      <div className="event-day">
        <div className="box-event-day">
          <div className="event-img">
            <img src={img1} alt=" Image Event1" />
          </div>
          <div className="event-day-right">
            <div className="day">
              <span>
                <time>19 SEPTEMBER 2023</time>
              </span>
            </div>
            <div className="event-name">
              <h2>Anton Corbijn shoots the Lamborghini Revuelto</h2>
            </div>
            <div className="btn-more">
              <Link>Read more</Link>
            </div>
          </div>
        </div>
        <div className="box-event-day">
          <div className="event-img">
            <img src={img2} alt=" Image Event1" />
          </div>
          <div className="event-day-right">
            <div className="day">
              <span>
                <time>18 SEPTEMBER 2023</time>
              </span>
            </div>
            <div className="event-name">
              <h2>Lamborghini 60th Anniversary at Salon Privé</h2>
            </div>
            <div className="btn-more">
              <Link>Read more</Link>
            </div>
          </div>
        </div>
          <div className="see">
             <button>See all</button>
          </div>
      </div>
    </div>
  );
}
