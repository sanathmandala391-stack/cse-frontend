 import React from "react";
import { Link } from "react-router-dom";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";

 function Hod(){
    return(
      <>
       <TopBar/>  
        <div className="hod">

            <h1>COMPUTER SCIENCE AND ENGINEERING</h1>
            <br>
            </br>
            <div className="image">
                <img src="/"></img>
            </div>
            <h3>Head Of Computer Science and Engineering</h3>
            <p>Mr.M.Balaji joined the Department of Technical of Education in 2001 as a Lecturer at <strong> GPW,Medak.</strong> He Completed his Post-Graduation (M.Tech) in <strong>Computer Science and Engineering</strong> from <strong>JNTU,Hyderabad</strong> in 2015 and his Graduation (B.E. in CSE) from <strong>Walchand Institute of Technology, </strong> in 1995.He was promoted as <strong> Senior Lecturer </strong> in 2014 and posted at <strong> SDDGWTTI,Ameerpet </strong>, and later promoted as <strong> Head of CSE </strong> 2018,posted at <strong> GPT,Gadwal </strong>. His areas of intrest include <strong> Data Structures and Networks </strong>. His can be reached at <strong> @gmail.com</strong></p>
          <Link to="/"> <button>Go Home</button></Link>
        </div>
        <Footer/>
        </>
    )
 }

 export default Hod;