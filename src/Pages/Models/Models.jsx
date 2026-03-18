import BannerModels from "./BannerModels/BannerModels"
import InforCar from "./InforCar/InforCar"
import "./Models.scss"

export default function Models(){
    return <div className="Models">
           <BannerModels />
           <InforCar />
    </div>
}