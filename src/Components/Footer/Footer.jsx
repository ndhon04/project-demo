import "./Footer.scss";
import {
  BsDiscord,
  BsFacebook,
  BsTelephoneFill,
  BsYoutube,
} from "react-icons/bs";
import { IoLocationSharp } from "react-icons/io5";
import { BiLogoGmail, BiSolidRightArrow } from "react-icons/bi";
import { FaTiktok } from "react-icons/fa6";
import { AiOutlineInstagram } from "react-icons/ai";
import { Col, Container, Row } from "reactstrap";

export default function Footer() {
  return (
    <div className="footer">
      <div className="top-footer">
        <Container>
          <Row>
            <Col mg="6" lg="4" sm="12">
              <div className="aboutUs">
                <h1>About us</h1>
                <div className="aboutUs-child">
                  <BiSolidRightArrow />
                  <span>Toy models</span>
                </div>
                <div className="aboutUs-child">
                  <BiSolidRightArrow />
                  <span> Introducing Lamborghini car brands</span>
                </div>
                <div className="aboutUs-child">
                  <BiSolidRightArrow />
                  <span>Accessories</span>
                </div>
                <div className="aboutUs-child">
                  <BiSolidRightArrow />
                  <span>Creator of the Lamborghini car line</span>
                </div>
              </div>
            </Col>
            <Col mg="6" lg="4" sm="12">
              <div className="contact">
                <h1>Contact</h1>
                <div className="contact-child">
                  <IoLocationSharp />
                  <span>
                    Truong Dai hoc Nguyen Tat Thanh - Co so quan 12, Quoc lo 1A,
                    An Phu Đong, Quan 12, Thanh pho Ho Chi Minh
                  </span>
                </div>
                <div className="contact-child">
                  <BsTelephoneFill />
                  <span> Hotline :0344948349</span>
                </div>
                <div className="contact-child">
                  <BiLogoGmail />
                  <span>Gmail : gameplayer20111@gmail.com</span>
                </div>
              </div>
            </Col>
            <Col mg="6" lg="4" sm="12">
              <div className="society">
                <div className="icon-society">
                  <BsFacebook />
                  <FaTiktok />
                  <BsYoutube />
                  <AiOutlineInstagram />
                  <BsDiscord />
                </div>
                <div className="register">
                  <input type="text" placeholder="Enter your email" />
                  <button>Register
                    <span></span>
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="bot-footer">
        <span>The First - By Dinh Hoan</span>
      </div>
    </div>
  );
}
