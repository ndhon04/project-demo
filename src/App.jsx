import { Outlet } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from "./Components/Footer/Footer"
import { ToastContainer } from "react-toastify"

function App() {
  return (
    <div className="App">
      <Header />
       <Outlet></Outlet>
    <Footer />
    <ToastContainer />
    </div>
  )
}

export default App
