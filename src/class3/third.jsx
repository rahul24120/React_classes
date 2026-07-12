import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/about";
import HomePage from "./pages/home";
import PageNotFound from "./pages/Notfound";
import Navbar from "./Navbar";
import WebApplication from "./children/WA";
import DigitalMarketing from "./children/DM";
import DevopsEngg from "./children/DE";
import UserDetail from "./pages/userdetails";
import { useEffect ,useState } from "react";



export default function Rauting(){
    return(
        <>
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/about" element={<AboutPage/>}>

                     <Route path='wa' element = {<WebApplication/>} />
                     <Route path='dm' element ={<DigitalMarketing/>}/>
                     <Route path='de' element ={<DevopsEngg/>}/>
                
                </Route>

                <Route path="/users/:id" element={<UserDetail/>}/>
                <Route path="*" element={<PageNotFound/>}/>

            </Routes>
        
        </BrowserRouter>
        </>
    )
}
// working on hotl api fetching
export function ProductListing(){
    let PAGE_SIZE = 33;
     let[current ,setcurrent] = useState(0); // for paging

     let[Total , setTotal] = useState(0);
    let url = `https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${current*PAGE_SIZE}`

   

    let[hotel , sethotels] = useState([])

    async function dataFetch(){
        let res = await fetch(url);
        let hoteldata = await res.json();
        // console.log(hoteldata);
        setTotal(hoteldata.count);
        sethotels(hoteldata.data);
    }

    useEffect(()=>{
        dataFetch();
    },[current]) // on dependency 

    console.log(hotel)
    let noofpages = Math.ceil(Total/PAGE_SIZE);
    console.log(noofpages)


    let start = current*PAGE_SIZE;// 0 33
    let end = start+PAGE_SIZE; // 33 


    return(
        <>
        
        <div style={{display:"flex" , flexDirection:"column" ,gap:"30px" }}>
            {
                hotel.map((el)=>(
                    <Hotels name={el.name} thumbnail = {el.thumbnail} price={el.price} 
                    rating ={el.rating} location = {el.location} des = {el.description}/>
                ))
            }



            {/* paging */}
            <div>  

                <button 
                   disabled ={current == 0}
                   onClick={()=>{setcurrent(current-1)}}
                 >
                    Prev
                </button>

                {
                    Array(noofpages).keys().map((el)=>(
                        <button onClick={()=>{setcurrent(el)}}
                        style={{
                        background: current === el ? "blue" : "",
                        color: current === el ? "white" : ""
                    }}
                        >{el+1}</button>
                        
                    ))
        
                }
                <button 
                   disabled ={current == noofpages-1}
                   onClick={()=>{setcurrent(current+1)}}
                 >
                    Next
                </button>
            </div>


            
        </div>
        </>
    )
}


export function Hotels({name , location , thumbnail , price , rating ,des}){
    return(
        <>
        <div style ={{display:"flex",border:"2px solid white",}}>
            <div>
                <img width="300px" height ="250px" src = {thumbnail}  alt="" />
            </div>
            <div style={{display:"flex", flexDirection:"column" , textAlign:"left" , gap:"20px"  , padding:"10px 15px"}}>
                <h2>{name}</h2>
                <p>{des.slice(0,200)}</p>
                <div style={{display:"flex" ,justifyContent:"space-between"}}>
                    <p>Location:{location}</p>
                    <p>Rating:{rating}</p>
                </div>
                <div style={{display:"flex" ,justifyContent:"space-between"}}>
                    <p>Price:{price}</p>
                    <button>Move to wishlist</button>
                </div>
            </div>
        </div>
        </>
    )
}