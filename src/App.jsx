import { Route, Routes} from "react-router";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import Chicken from "./pages/Chicken";
import FoodLayout from "./layouts/FoodLayout";
import Calzone from "./pages/Calzone";
import Fries from "./pages/Fries";
import CrispyChicken from "./pages/CrispyChicken";
import Pasta from "./pages/Pasta";
import Nuggets from "./pages/Nuggets";
import DrinksLayout from "./layouts/DrinksLayout";
import Mojito from "./pages/Mojito";
import MatchaLatte from "./pages/MatchaLatte";
import IcedCaramel from "./pages/IcedCaramel";
import IcedHibiscus from "./pages/IcedHibiscus";
import SpanishLatte from "./pages/SpanishLatte";
import { NotFound } from "./pages/NotFound";
import Navbar from "./components/Navbar";





export default function App() {
  return (
    <div>
          <Navbar/>
    <Routes>
      <Route path="/" element={<MainLayout/>}>
        <Route index element={<Home/>}/>
        <Route path="food" element={<FoodLayout/>}>
        <Route index element={<Chicken/>}/>
        <Route path="Calzone" element={<Calzone/>}/>
        <Route path="Fries" element={<Fries/>}/>
        <Route path="CrispyChicken" element={<CrispyChicken/>}/>
        <Route path="Pasta" element={<Pasta/>}/>
        <Route path="Nuggets" element={<Nuggets/>}/>
        </Route>
        <Route path="Drinks" element={<DrinksLayout/>}>
        <Route index element={<Mojito/>} />
        <Route path="MatchaLatte" element={<MatchaLatte/>} />
        <Route path="IcedCaramel" element={<IcedCaramel/>} />
        <Route path="IcedHibiscus" element={<IcedHibiscus/>} />
        <Route path="SpanishLatte" element={<SpanishLatte/>} />
        </Route>
      </Route>
       <Route path="*" element={<NotFound/>}/>
    </Routes>
     </div>
  );
}
