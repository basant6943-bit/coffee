import { NavLink } from "react-router";


export default function FoodSidebar() {
  return (
    <aside className="min-h-screen bg-[#442203] p-5">
        <ul className="flex flex-col gap-5">
          <li>
            <NavLink to="CrispyChicken" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"} >Crispy Chicken</NavLink>
          </li>
          <li>
            <NavLink to="Calzone" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Calzone</NavLink>
          </li>
          <li>
            <NavLink to="Fries" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>French Fries</NavLink>
          </li>
          <li>
            <NavLink to="Nuggets" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Nuggets & Strips</NavLink>
          </li>
          <li>
            <NavLink to="" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Chicken Wrap</NavLink>
          </li>
          <li>
            <NavLink to="Pasta" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Pasta</NavLink>
          </li>
        </ul>
    </aside>
  )
}
