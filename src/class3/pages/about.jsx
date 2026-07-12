import { Outlet, useNavigate } from "react-router-dom";

export default function AboutPage(){
    // usenNavigate used for switing the path for single page application form
    let navigate = useNavigate();

    return(
        <>
        <h1>About Page</h1>
        <div>
            <button onClick={()=>{navigate("wa")}}>Web and Mobile Application</button>
            <button onClick={()=>{navigate("dm")}}>Digital Marketing</button>
            <button onClick={()=>{navigate("de")}}>Devops Engg</button>
        </div>
        {/* it it used to display child element */}
        <Outlet/> 
        </>
    )
}