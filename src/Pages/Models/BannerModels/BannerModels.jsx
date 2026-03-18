import "./BannerModels.scss"
import img from "../../../../public/assets/images/urus/ezgif.com-webp-to-png (5).png"

export default function BannerModels(){
         return <div className="banner-models">
               <div className="background-models">
                    <img src={img} alt=" Model Background" />
               </div>
               <div className="title-models">
                   <h4>Models</h4>
                   <h1>urus</h1>
               </div>
         </div>
}