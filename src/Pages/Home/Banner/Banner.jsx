import "./Banner.scss"
import { PiHexagonThin } from "react-icons/pi"
import { MdKeyboardDoubleArrowDown } from "react-icons/md"


export default function Banner(){
  const handleScroll=()=>{
    window.scrollTo(0,650)
  }
    return  <div className="banner">
    <video loop autoPlay muted>
      <source
        src={"../../../public/assets/videos/videoBanner.mp4"}
        type="video/mp4"
      />
    </video>
    <div className="content-header">
      <h2>designed by new desires</h2>
      <h1>lamborghini lazador</h1>
      <div className="btn-dropDown" onClick={()=>handleScroll()}>
        <PiHexagonThin className="btn-icon1" />
        <MdKeyboardDoubleArrowDown className="btn-icon2" />
      </div>
    </div>
  </div>
}