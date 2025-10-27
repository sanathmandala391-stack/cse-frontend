 import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import { API_URL } from "../api";
import Footer from "../components/Footer";
import { ColorRing } from "react-loader-spinner";

 function Complaint(){
const[complaint,setComplaint]=useState([]);
const[loading,setLoading]=useState(true);

const complaintHandler=async()=>{
    try{
  const response=await fetch(`${API_URL}/api/getcomplaint`);
  const data=await response.json();
  console.log("Fetching..Data")
  setComplaint(data);
  setLoading(false);
    }
    catch(err){
        alert("Complaints are Failed to Fetch");
   console.error(err);
   setLoading(true);
    }
};
useEffect(()=>{
complaintHandler();
},[])
    return(
        <>
        <TopBar/>
        <br></br>
        <br></br>
        <div className="header">
            <h2>Complaints</h2>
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
        <div className="complaint">
            {complaint.map((item)=>{
               return(
                <div key={item._id}>
                    <div className="complaint-card">
                                  <p>{item.message}</p>
                                  <div className="set">
                                           <strong>From:{item.name}</strong><br></br>
                    <strong>PIN-Number:{item.pinNumber}</strong>
                                  </div>
             
                    </div>
          

                    </div>
               ) 
            })}
        </div>
        <Footer/>
        </>
    )
 }
 export default Complaint;