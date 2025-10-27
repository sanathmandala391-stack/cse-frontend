 import React from "react";
 import {Link} from 'react-router-dom'

 function TopBar({}){

    return(

        <>
        <section className="topBarSection">
            <div className="companyTitle">
                <h2>CSE Department</h2> 
            </div>

            <div className="items">
               <Link to="/" className="link"> <li>Home</li></Link>
              <Link to="/mission" className="link"><li>Mission</li></Link>
            <Link to="/vision" className="link"><li>Vision</li></Link>
            <Link to='/hod' className="link"><li>HOD</li></Link>
                <Link to="/contactus" className="link"><li>Contact us</li></Link>
            </div>

        </section>
                    <marquee><p>Weclome to CSE 2025</p></marquee>
        </>
    )
 }

 export default TopBar;