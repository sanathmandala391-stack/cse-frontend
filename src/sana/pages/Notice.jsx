import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import { API_URL } from "../api";
import Footer from "../components/Footer";
import { ColorRing } from "react-loader-spinner";

function Notice(){
    const[notice,setNotice]=useState([]);
    const[loading,setLoading]=useState(true);

    const noticeHandler=async()=>{
        try{
        const response=await fetch(`${API_URL}/api/getnotice`);

        const data=await response.json();
        console.log("Fetching..Data");
        setNotice(data);
        setLoading(false);
        }
        catch(err){
     alert("Notices are not Fetched");
     console.log(err);
     setLoading(true);
        }
    };
    useEffect(()=>{
 noticeHandler();
    },[])
    return(
        <>
        <TopBar/>
                       <br></br>
        <br></br>
        <div className="header2">
            <h2>Notices</h2>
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
        <div className="notices">
            {notice.map((item)=>{
                return(
                <div key={item._id}>
                    <div className="notice-card">
                    <h3>{item.title}</h3>

                    <p>{item.message}</p>
                    </div>
        

                    </div> 
                )
            })}
        </div>
        <Footer/>
        </>
    )
}
export default Notice;