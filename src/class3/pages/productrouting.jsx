import { Route, Routes ,BrowserRouter } from "react-router-dom";
import { ProductListing } from "../third";
import HomePage from "./home";
import Contact from "./Contact";

export default function ProductRouting(){
return(
    <>
    <BrowserRouter>
        <Routes>
        <Route path="/" element={<HomePage/>}></Route>
        <Route path="/hotels" element={<ProductListing/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        </Routes>
       
    </BrowserRouter>
    </>
)
}