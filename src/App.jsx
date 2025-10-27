 import React from "react";
 import './App.css'
import { Routes,Route } from "react-router-dom";
import LandingPage from "./sana/pages/LandingPage";
import Hod from "./sana/pages/Hod";
import Misson from "./sana/pages/Misson";
import Vision from "./sana/pages/Vision";
import Contact from "./sana/pages/Contact";
import Timetable from "./sana/pages/Timetable";
import Notes from "./sana/pages/Notes";
import Notice from "./sana/pages/Notice";
import Complaint from "./sana/pages/Complaint";
 function App(){
  return(

    <>
 <Routes>
  <Route path="/" element={<LandingPage/>}></Route>
<Route path="/hod" element={<Hod/>}></Route>
<Route path="/mission" element={<Misson/>}></Route>
<Route path="/vision" element={<Vision/>}></Route>
<Route path="/contactus" element={<Contact/>}></Route>
<Route path="/timetables" element={<Timetable/>}></Route>
<Route path="/notes" element={<Notes/>}></Route>
<Route path="/notices" element={<Notice/>}></Route>
<Route path="/complaints" element={<Complaint/>}></Route>

 </Routes>
    </>
  )
 }
 export default App;