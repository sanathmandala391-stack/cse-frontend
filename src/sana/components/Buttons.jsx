import React from "react";
import { Link } from "react-router-dom";

function Buttons(){
    return(
        <>
        <div className="buttons">
 <Link to="/timetables" className="link"><button> <i className="fa-solid fa-calendar-days"></i>View Timetables</button></Link>
  <Link to="/notes" className="link"><button> <i className="fa-solid fa-note-sticky"></i>View Notes</button></Link>
  <Link to="/notices" className="link"><button> <i className="fa-solid fa-bullhorn"></i>View Notices</button></Link>
  <Link to="/complaints" className="link"><button><i className="fa-solid fa-closed-captioning"></i>View Complaints</button></Link>

        </div>
        </>
    )
}
export default Buttons;