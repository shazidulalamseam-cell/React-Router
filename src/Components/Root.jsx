import { Outlet } from "react-router"
import Footers from "./footer"
import Navbar from "./navbar"


const Root = () => {
  return (
    <div>
    <Navbar/>
    <Outlet/>
    <Footers/>
    </div>
  )
}

export default Root