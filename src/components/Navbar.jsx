import { Link, NavLink } from "react-router";


export default function Navbar() {
  return (
    <nav className=" navbar py-7 shadow-2xl bg-[#f4d1bdee]"> 
    <div className="container flex  justify-between items-center uppercase"> 

 <Link to={"/"} className="text-6xl font-extrabold hover:text-mauve-500  text-amber-950  " >coffee</Link>
   
   <ul className="flex gap-5">
    <li >
        <NavLink to={"/"} className="text-2xl font-bold hover:text-mauve-500  text-amber-950 ">Home</NavLink>
    </li>
    <li>
        <NavLink to={"/Food"} className="text-2xl font-bold hover:text-mauve-500  text-amber-950 " >Food</NavLink>
    </li>
    <li>
        <NavLink to={"/Drinks"} className="text-2xl font-bold hover:text-mauve-500  text-amber-950 ">Drinks</NavLink>
    </li>
   </ul>
 
    </div>
    </nav>
  )
}
