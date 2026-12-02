import { NavLink } from "react-router";


export default function DrinksSidebar() {
  return (
    <aside className="min-h-screen bg-[#442203]   p-5">
        <ul className="flex flex-col gap-5">
            <li>
                <NavLink to="" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Mojito</NavLink>
            </li>
            <li>
                <NavLink to="MatchaLatte" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Matcha Latte</NavLink>
            </li>
            <li>
                <NavLink to="IcedCaramel" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Iced Caramel</NavLink>
            </li>
            <li>
                <NavLink to="IcedHibiscus" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Iced Hibiscus</NavLink>
            </li>
            <li>
                <NavLink to="SpanishLatte" className={"block text-center bg-gray-50 p-4 rounded-2xl font-extrabold uppercase text-2x1 hover:text-3xl"}>Spanish Latte</NavLink>
            </li>
        </ul>
    </aside>
  )
}
