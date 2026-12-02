import { Outlet } from "react-router";
import DrinksSidebar from "../components/drinksSidebar";

export default function DrinksLayout() {
  return (
    <div className="flex">
      <DrinksSidebar/>
      <div className="grow bg-[#6b3404]  flex justify-center items-center">
    <Outlet/>
      </div>
      
    </div>
  )
}
