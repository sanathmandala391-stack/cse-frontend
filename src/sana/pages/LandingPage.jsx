 import React from "react";
import TopBar from "../components/TopBar";
import Welcome from "../components/Welcome";
import Buttons from "../components/Buttons";
import Footer from "../components/Footer";


 function LandingPage(){
    return(
        <>
        <TopBar/>
        <div className="landingSection">
    <Welcome/>
    <Buttons/>
    <Footer/>
        </div>

        </>
    )
 }
 export default LandingPage;