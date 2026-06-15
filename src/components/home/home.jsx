import React from "react";
import './home.css'
import About from "../aboutUs/about";
import Blogs from "../blogs/blogs";
import Services from "../services/services";
const Home = () => {
    return (
        <>
            <center className="main">
                <h1>Lorem ipsum dolor sit amet.</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt aliquid aperiam <br /> quasi impedit vel saepe architecto in sequi modi obcaecati!</p>
                <button className="btn">Learn More</button>
            </center>
<About/>
<Blogs/>
<Services/>



        </>
    )
}
export default Home;