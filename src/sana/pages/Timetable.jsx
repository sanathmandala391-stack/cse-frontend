 import React, { useEffect, useState } from "react";
import { API_URL } from "../api";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import {ColorRing} from 'react-loader-spinner'
 function Timetable(){
const [timetable,setTimetable]=useState([]);
const[loading,setLoading]=useState(true);
 const timetableHandler=async()=>{
try{
const response= await fetch(`${API_URL}/api/gettimetable`);

const data=await response.json();
console.log("Fetching..data")
setTimetable(data);
setLoading(false);
}
catch(err){
    alert("Timetables are not Fetched");
console.error(err)
setLoading(true);
}
 };
 useEffect(()=>{
timetableHandler();
 },[])
 
    return(
        <>
        <TopBar/>
        <br></br>

                <br></br>
        <br></br>
        <div className="header1">
            <h2>Timetables</h2>
        </div>
                <div className="loaderSection">

          {loading&& <>
          Your Timetables are Loading..

          <ColorRing
  visible={true}
  height="80"
  width="80"
  colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
/>
          
          </>}
        </div>
<div className="timetables">
  {timetable.map((item) => {
    return(
    <div key={item._id}>
     <div className="timetable-card">
                             <img 
  src={`${API_URL}/uploads/${item.image}`} 
 
/>
 <p>Timetable of {item.semester}</p>
     </div>

    </div>
    )
 })}
</div>
        <Footer/>
        </>
    )
 }

 export default Timetable;
