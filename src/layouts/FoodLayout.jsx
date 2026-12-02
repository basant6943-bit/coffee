import { Outlet } from "react-router";
import FoodSidebar from "../components/FoodSidebar";




export default function FoodLayout() {
  return (
    <div className="flex">
     
     <FoodSidebar/>
     
     <div className="grow bg-[#6b3404] flex justify-center items-center ">'
     <Outlet/>
    </div>
    </div>
  )
}
