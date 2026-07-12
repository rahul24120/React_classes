import { Link } from "react-router-dom";
export default function Navbar(){
    return(
        <>
        <header style={{display:"flex",justifyContent:"space-between" , alignItems:"center"}
        }>
            <h1>Logo</h1>
            <div style={{display:"flex" , gap:"30px"}}>
                {/* a tag is not used for single page application  */}
                {/* <a href="/">Home</a>
                <a href="/about">About</a> */}
                {/* for spa */}
                <Link to="/">Home</Link>
                <Link to="/about">about</Link>
            </div>
        </header>
        </>
    )
}