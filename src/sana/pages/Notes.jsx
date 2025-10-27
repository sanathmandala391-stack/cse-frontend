 import React, {useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import { API_URL } from "../api";
import Footer from "../components/Footer";
import { ColorRing } from "react-loader-spinner";

 function Notes(){
    const[notes,setNotes]=useState([]);
    const[loading,setLoading]=useState(true);
    const notesHandler=async()=>{
        try{
const response=await fetch(`${API_URL}/api/getnotes`);

const data=await response.json();
console.log("Fetching..data");
setNotes(data);
setLoading(false);
        }
        catch(err){
            alert("Failed Tto fetch the Notes")
  console.error(err);
  setLoading(true);
        }
    };
    useEffect(()=>{
  notesHandler();
    },[])
    return(
        <>
        <TopBar/>
                             <br></br>
        <br></br>
        <div className="header3">
            <h2>Notes</h2>
        </div>
                        <div className="loaderSection">

          {loading&& <>
          Your Notes are Loading..

          <ColorRing
  visible={true}
  height="80"
  width="80"
  colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
/>
          
          </>}
        </div>
        <div className="notes">
  {notes.map((item)=>{
    return(
      <div key={item._id}>
          <div className="notes-card">
<p><strong>Subject:</strong>{item.subject}</p>
<p><strong>Semester:</strong>{item.semester}</p>
<a href={`${API_URL}/uploads/${item.file}`}><button>Download Notes</button></a>

          </div>
        
        </div>
    )
  })}

        </div>
        <Footer/>
        </>
    )
 }
 export default Notes;

 /*
import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import { API_URL } from "../api";
import Footer from "../components/Footer";

function Notes() {
  const [notes, setNotes] = useState([]);

  const notesHandler = async () => {
    try {
      const response = await fetch(`${API_URL}/api/getnotes`);
      const data = await response.json();
      console.log("Fetched notes:", data);
      setNotes(data);
    } catch (err) {
      alert("Failed to fetch the Notes");
      console.error(err);
    }
  };

  useEffect(() => {
    notesHandler();
  }, []);

  return (
    <>
      <TopBar />
      <div className="notes">
        {notes.map((item) => (
          <div key={item._id} className="note-card">
            <p><strong>Subject:</strong> {item.subject}</p>
            <p><strong>Semester:</strong> {item.semester}</p>

            {/* 👇 Link to view or download PDF */
            /*
            <a
              href={`${API_URL}/uploads/${item.file}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View / Download PDF
            </a>
            {/* OR: Embed PDF directly below */
            {/* 
            <object
              data={`${API_URL}/uploads/${item.file}`}
              type="application/pdf"
              width="100%"
              height="500px"
            >
              <p>Your browser does not support PDF viewing.
                <a href={`${API_URL}/uploads/${item.file}`}>Download PDF</a>
              </p>
            </object> 
            */}
            /*
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default Notes;
*/